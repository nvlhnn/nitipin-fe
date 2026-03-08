interface GoogleCredentialResponse {
  credential?: string;
}

interface GooglePromptMomentNotification {
  isNotDisplayed(): boolean;
  isSkippedMoment(): boolean;
}

interface GoogleIdApi {
  initialize(config: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
  }): void;
  prompt(
    listener?: (notification: GooglePromptMomentNotification) => void,
  ): void;
}

interface GoogleAccountsApi {
  id: GoogleIdApi;
}

interface GoogleApi {
  accounts: GoogleAccountsApi;
}

declare global {
  interface Window {
    google?: GoogleApi;
  }
}

let googleScriptPromise: Promise<void> | null = null;

function loadGoogleScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Google Sign-In only works in browser"));
  }

  if (window.google?.accounts?.id) {
    return Promise.resolve();
  }

  if (googleScriptPromise) {
    return googleScriptPromise;
  }

  googleScriptPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]',
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Failed to load Google script")),
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google script"));
    document.head.appendChild(script);
  });

  return googleScriptPromise;
}

export async function getGoogleIdToken(): Promise<string> {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (!clientId) {
    throw new Error("Google sign-in is not configured");
  }

  await loadGoogleScript();

  const googleApi = window.google?.accounts?.id;
  if (!googleApi) {
    throw new Error("Google API is unavailable");
  }

  return new Promise<string>((resolve, reject) => {
    let settled = false;

    const settleOnce = (handler: () => void) => {
      if (settled) {
        return;
      }

      settled = true;
      handler();
    };

    const timeout = window.setTimeout(() => {
      settleOnce(() => reject(new Error("Google sign-in timeout")));
    }, 60000);

    googleApi.initialize({
      client_id: clientId,
      callback: (response) => {
        if (typeof response.credential === "string" && response.credential.length > 0) {
          settleOnce(() => {
            window.clearTimeout(timeout);
            resolve(response.credential);
          });
          return;
        }

        settleOnce(() => {
          window.clearTimeout(timeout);
          reject(new Error("Google did not return credential"));
        });
      },
    });

    googleApi.prompt((notification) => {
      if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        settleOnce(() => {
          window.clearTimeout(timeout);
          reject(new Error("Google prompt was not completed"));
        });
      }
    });
  });
}
