"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Users as UsersIcon,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Shield,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Sample data — will be replaced with API data
const sampleUsers = [
  {
    id: "1",
    name: "Naufal Hadi",
    email: "naufal@email.com",
    phone: "+62 812 3456 789",
    city: "Jakarta",
    role: "provider",
    verified: true,
    status: "active",
    joined: "2026-02-20",
    trips: 3,
    orders: 12,
  },
  {
    id: "2",
    name: "Sari Mulyani",
    email: "sari@email.com",
    phone: "+62 813 7654 321",
    city: "Bandung",
    role: "requester",
    verified: false,
    status: "active",
    joined: "2026-02-22",
    trips: 0,
    orders: 5,
  },
  {
    id: "3",
    name: "Budi Prasetyo",
    email: "budi@email.com",
    phone: "+62 857 9012 345",
    city: "Surabaya",
    role: "provider",
    verified: true,
    status: "active",
    joined: "2026-02-25",
    trips: 1,
    orders: 4,
  },
  {
    id: "4",
    name: "Rina Susanti",
    email: "rina@email.com",
    phone: "+62 821 5678 901",
    city: "Yogyakarta",
    role: "requester",
    verified: false,
    status: "suspended",
    joined: "2026-02-18",
    trips: 0,
    orders: 0,
  },
];

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredUsers = sampleUsers.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "all" || u.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Manage Users
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Verifikasi, suspend, atau kelola akun pengguna
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari nama atau email..."
            className="pl-10 h-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40 h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left font-medium text-muted-foreground px-5 py-3">
                  User
                </th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden md:table-cell">
                  Kota
                </th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden lg:table-cell">
                  Role
                </th>
                <th className="text-center font-medium text-muted-foreground px-5 py-3">
                  Verified
                </th>
                <th className="text-center font-medium text-muted-foreground px-5 py-3">
                  Status
                </th>
                <th className="text-right font-medium text-muted-foreground px-5 py-3">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, i) => (
                <tr
                  key={user.id}
                  className={`border-b border-border/50 hover:bg-muted/20 transition-colors ${
                    i === filteredUsers.length - 1 ? "border-b-0" : ""
                  }`}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand/10 flex items-center justify-center text-sm font-semibold text-brand shrink-0">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {user.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground hidden md:table-cell">
                    {user.city}
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <Badge
                      variant="secondary"
                      className={`text-[10px] border-0 ${
                        user.role === "provider"
                          ? "bg-brand/10 text-brand"
                          : "bg-brand-accent/10 text-brand-accent"
                      }`}
                    >
                      {user.role === "provider" ? "Provider" : "Requester"}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 text-center">
                    {user.verified ? (
                      <CheckCircle className="w-4 h-4 text-success inline-block" />
                    ) : (
                      <XCircle className="w-4 h-4 text-muted-foreground/40 inline-block" />
                    )}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <Badge
                      variant="secondary"
                      className={`text-[10px] border-0 ${
                        user.status === "active"
                          ? "bg-success/10 text-success"
                          : "bg-danger/10 text-danger"
                      }`}
                    >
                      {user.status === "active" ? "Active" : "Suspended"}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        {!user.verified && (
                          <DropdownMenuItem>
                            <Shield className="w-4 h-4 mr-2 text-success" />
                            Verify User
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem>
                          <UsersIcon className="w-4 h-4 mr-2" />
                          Lihat Profil
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-danger">
                          <XCircle className="w-4 h-4 mr-2" />
                          {user.status === "active" ? "Suspend" : "Unsuspend"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
