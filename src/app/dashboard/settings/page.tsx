"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Globe,
  Camera,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Save,
  Eye,
  EyeOff,
  Trash2,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { usersApi } from "@/lib/api/users";
import { useAuthStore } from "@/lib/stores/auth-store";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { User as UserType } from "@/lib/types";
import toast from "react-hot-toast";

type Tab = "profile" | "notifications" | "security" | "payment" | "preferences";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Profil", icon: User },
  { id: "notifications", label: "Notifikasi", icon: Bell },
  { id: "security", label: "Keamanan", icon: Shield },
  { id: "payment", label: "Pembayaran", icon: CreditCard },
  { id: "preferences", label: "Preferensi", icon: Globe },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Pengaturan</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Kelola profil, notifikasi, dan keamanan akun kamu
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <nav className="md:w-52 shrink-0">
          <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "bg-brand/10 text-brand"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="flex-1 min-w-0">
          {activeTab === "profile" && <ProfileSettings />}
          {activeTab === "notifications" && <NotificationSettings />}
          {activeTab === "security" && <SecuritySettings />}
          {activeTab === "payment" && <PaymentSettings />}
          {activeTab === "preferences" && <PreferenceSettings />}
        </div>
      </div>
    </div>
  );
}

/* ── Profile Settings (wired to API) ── */
function ProfileSettings() {
  const { user, setUser } = useAuthStore();
  const [form, setForm] = useState({
    name: "",
    username: "",
    bio: "",
    phone: "",
    city: "",
    address: "",
    postal_code: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    usersApi
      .getMe()
      .then((u) => {
        setForm({
          name: u.name || "",
          username: u.username || "",
          bio: u.bio || "",
          phone: u.phone || "",
          city: u.city || "",
          address: u.address || "",
          postal_code: u.postal_code || "",
        });
      })
      .catch(() => {
        // fallback to auth store user
        if (user) {
          setForm({
            name: user.name || "",
            username: user.username || "",
            bio: user.bio || "",
            phone: user.phone || "",
            city: user.city || "",
            address: user.address || "",
            postal_code: user.postal_code || "",
          });
        }
      })
      .finally(() => setLoading(false));
  }, [user]);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await usersApi.updateMe(form);
      setUser(updated);
      toast.success("Profil berhasil disimpan!");
    } catch {
      toast.error("Gagal menyimpan profil");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="w-6 h-6 animate-spin text-brand" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SettingsCard title="Foto Profil" description="Foto ini akan ditampilkan di profil publik kamu">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-brand/10 flex items-center justify-center text-2xl font-bold text-brand">
              {form.name?.[0] || "?"}
            </div>
            <button type="button" className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center shadow-md hover:bg-brand-dark transition-colors">
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Upload foto baru</p>
            <p className="text-xs text-muted-foreground mt-0.5">JPG, PNG maks. 2MB</p>
          </div>
        </div>
      </SettingsCard>

      <SettingsCard title="Informasi Pribadi" description="Data diri yang digunakan untuk profil kamu">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fullname">Nama Lengkap</Label>
            <Input id="fullname" value={form.name} onChange={(e) => handleChange("name", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" value={form.username} onChange={(e) => handleChange("username", e.target.value)} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" value={form.bio} onChange={(e) => handleChange("bio", e.target.value)} rows={3} />
          </div>
        </div>
      </SettingsCard>

      <SettingsCard title="Kontak" description="Info kontak untuk komunikasi dan verifikasi">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="email" value={user?.email || ""} disabled className="pl-9 opacity-60" />
            </div>
            {user?.is_verified && (
              <div className="flex items-center gap-1 text-xs text-success">
                <CheckCircle2 className="w-3 h-3" />
                Terverifikasi
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">No. Telepon</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="phone" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} className="pl-9" />
            </div>
          </div>
        </div>
      </SettingsCard>

      <SettingsCard title="Alamat" description="Alamat utama untuk pengiriman barang">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="address">Alamat Lengkap</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Textarea id="address" value={form.address} onChange={(e) => handleChange("address", e.target.value)} rows={2} className="pl-9" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">Kota</Label>
            <Input id="city" value={form.city} onChange={(e) => handleChange("city", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="postal">Kode Pos</Label>
            <Input id="postal" value={form.postal_code} onChange={(e) => handleChange("postal_code", e.target.value)} />
          </div>
        </div>
      </SettingsCard>

      <div className="flex justify-end">
        <Button className="bg-brand hover:bg-brand-dark text-white gap-2" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Simpan Perubahan
        </Button>
      </div>
    </div>
  );
}

/* ── Notification Settings ── */
function NotificationSettings() {
  return (
    <div className="space-y-6">
      <SettingsCard title="Notifikasi Push" description="Notifikasi yang muncul di perangkat kamu">
        <div className="space-y-4">
          <SettingsToggle label="Pesan baru" description="Notifikasi saat ada pesan masuk dari traveler atau requester" defaultChecked={true} />
          <Separator />
          <SettingsToggle label="Update pesanan" description="Status perubahan pesanan (diproses, dikirim, sampai)" defaultChecked={true} />
          <Separator />
          <SettingsToggle label="Permintaan nitip baru" description="Ada permintaan nitip baru untuk trip kamu" defaultChecked={true} />
          <Separator />
          <SettingsToggle label="Promo & diskon" description="Penawaran spesial dan diskon service fee" defaultChecked={false} />
        </div>
      </SettingsCard>

      <SettingsCard title="Notifikasi Email" description="Email yang dikirim ke inbox kamu">
        <div className="space-y-4">
          <SettingsToggle label="Ringkasan mingguan" description="Rangkuman aktivitas akun setiap minggu" defaultChecked={true} />
          <Separator />
          <SettingsToggle label="Penarikan wallet" description="Konfirmasi saat ada penarikan saldo dari wallet" defaultChecked={true} />
          <Separator />
          <SettingsToggle label="Tips & tutorial" description="Tips jadi traveler/requester yang lebih baik" defaultChecked={false} />
          <Separator />
          <SettingsToggle label="Newsletter" description="Update terbaru dari Nitipin" defaultChecked={false} />
        </div>
      </SettingsCard>
    </div>
  );
}

/* ── Security Settings ── */
function SecuritySettings() {
  const router = useRouter();
  const { logout } = useAuthStore();

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  const handleUpdatePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Semua kolom password wajib diisi");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Konfirmasi password tidak cocok");
      return;
    }

    if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(newPassword)) {
      toast.error("Password baru minimal 8 karakter, 1 huruf besar, dan 1 angka");
      return;
    }

    setUpdatingPassword(true);
    try {
      await usersApi.changePassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password berhasil diperbarui");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Gagal memperbarui password"));
    } finally {
      setUpdatingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Yakin ingin menghapus akun? Tindakan ini permanen.")) {
      return;
    }

    setDeletingAccount(true);
    try {
      await usersApi.deleteMe(deletePassword || undefined);
      await logout();
      toast.success("Akun berhasil dihapus");
      router.replace("/");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Gagal menghapus akun"));
    } finally {
      setDeletingAccount(false);
    }
  };

  return (
    <div className="space-y-6">
      <SettingsCard title="Ubah Password" description="Pastikan password kamu kuat dan unik">
        <div className="grid gap-4 max-w-sm">
          <div className="space-y-2">
            <Label htmlFor="old-password">Password Lama</Label>
            <div className="relative">
              <Input
                id="old-password"
                type={showOld ? "text" : "password"}
                placeholder="Masukkan password lama"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <button type="button" onClick={() => setShowOld(!showOld)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showOld ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password">Password Baru</Label>
            <div className="relative">
              <Input
                id="new-password"
                type={showNew ? "text" : "password"}
                placeholder="Minimal 8 karakter"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-password">Konfirmasi Password</Label>
            <Input
              id="confirm-password"
              type="password"
              placeholder="Ulangi password baru"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          <Button
            className="bg-brand hover:bg-brand-dark text-white w-fit gap-2"
            onClick={() => {
              void handleUpdatePassword();
            }}
            disabled={updatingPassword}
          >
            {updatingPassword ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            {updatingPassword ? "Menyimpan..." : "Update Password"}
          </Button>
        </div>
      </SettingsCard>

      <SettingsCard title="Hapus Akun" description="Aksi ini permanen dan tidak bisa dibatalkan" variant="danger">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-foreground">
                Semua data termasuk riwayat pesanan, wallet, dan ulasan akan dihapus.
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Untuk akun email/password, isi password sebagai konfirmasi.
              </p>
            </div>
          </div>
          <div className="max-w-sm space-y-2">
            <Label htmlFor="delete-password">Password (opsional)</Label>
            <Input
              id="delete-password"
              type="password"
              placeholder="Masukkan password jika diminta"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
            />
          </div>
          <Button
            variant="destructive"
            size="sm"
            className="gap-1.5"
            disabled={deletingAccount}
            onClick={() => {
              void handleDeleteAccount();
            }}
          >
            <Trash2 className="w-3.5 h-3.5" />
            {deletingAccount ? "Menghapus..." : "Hapus Akun"}
          </Button>
        </div>
      </SettingsCard>
    </div>
  );
}

/* ── Payment Settings (UI-only) ── */
function PaymentSettings() {
  return (
    <div className="space-y-6">
      <SettingsCard title="Rekening Bank" description="Rekening untuk penarikan saldo wallet">
        <div className="rounded-xl border border-dashed border-border p-8 text-center">
          <CreditCard className="w-8 h-8 text-muted-foreground/40 mx-auto" />
          <p className="mt-2 text-sm text-muted-foreground">Fitur kelola rekening segera hadir</p>
        </div>
      </SettingsCard>
    </div>
  );
}

/* ── Preference Settings (UI-only) ── */
function PreferenceSettings() {
  return (
    <div className="space-y-6">
      <SettingsCard title="Bahasa & Wilayah" description="Sesuaikan bahasa dan format tampilan">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Bahasa</Label>
            <Select defaultValue="id">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="id">🇮🇩 Bahasa Indonesia</SelectItem>
                <SelectItem value="en">🇬🇧 English</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Mata Uang</Label>
            <Select defaultValue="idr">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="idr">🇮🇩 IDR (Rupiah)</SelectItem>
                <SelectItem value="usd">🇺🇸 USD (Dollar)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </SettingsCard>

      <SettingsCard title="Privasi" description="Kontrol siapa yang bisa melihat informasi kamu">
        <div className="space-y-4">
          <SettingsToggle label="Tampilkan profil publik" description="Profil kamu bisa dilihat oleh pengguna lain" defaultChecked={true} />
          <Separator />
          <SettingsToggle label="Tampilkan status online" description="Pengguna lain bisa melihat status online kamu" defaultChecked={true} />
        </div>
      </SettingsCard>
    </div>
  );
}

/* ── Shared Components ── */
function SettingsCard({ title, description, children, variant = "default" }: {
  title: string; description: string; children: React.ReactNode; variant?: "default" | "danger";
}) {
  return (
    <div className={`rounded-xl border p-5 ${variant === "danger" ? "border-destructive/30 bg-destructive/5" : "border-border bg-card"}`}>
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      {children}
    </div>
  );
}

function SettingsToggle({ label, description, defaultChecked }: {
  label: string; description: string; defaultChecked: boolean;
}) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={setChecked} />
    </div>
  );
}
