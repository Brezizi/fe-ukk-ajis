"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { userAPI } from "@/lib/api";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"society" | "hrd">("society");
  const [showPassword, setShowPassword] = useState<"society" | "hrd" | null>(
    null,
  );
  const [showConfirm, setShowConfirm] = useState<"society" | "hrd" | null>(
    null,
  );

  // Society Form
  const [societyForm, setSocietyForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
    phone: "",
    gender: "",
    date_of_birth: "",
    image: null as File | null,
  });

  const [societyErrors, setSocietyErrors] = useState({
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // HRD Form
  const [hrdForm, setHrdForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
    phone: "",
    companyName: "",
    description: "",
    image: null as File | null,
  });

  const [hrdErrors, setHrdErrors] = useState({
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleSocietyRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi
    const newErrors = {
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^08\d{8,11}$/;

    if (!societyForm.email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!emailRegex.test(societyForm.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!societyForm.phone.trim()) {
      newErrors.phone = "Nomor telepon wajib diisi";
    } else if (!phoneRegex.test(societyForm.phone.replace(/\D/g, ""))) {
      newErrors.phone =
        "Nomor telepon harus diawali 08 dan terdiri dari 10-13 digit";
    }

    if (!societyForm.password.trim()) {
      newErrors.password = "Password wajib diisi";
    }

    if (societyForm.password !== societyForm.confirmPassword) {
      newErrors.confirmPassword = "Password tidak cocok!";
    }

    setSocietyErrors(newErrors);

    if (Object.values(newErrors).some((error) => error)) {
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", societyForm.name);
      formData.append("email", societyForm.email);
      formData.append("password", societyForm.password);
      formData.append("role", "Society");
      formData.append("address", societyForm.address);
      formData.append("phone", societyForm.phone);
      formData.append("gender", societyForm.gender);
      formData.append("date_of_birth", societyForm.date_of_birth);
      if (societyForm.image) {
        formData.append("image", societyForm.image);
      }

      const response = await userAPI.register(formData);

      if (response.success) {
        toast.success("Registrasi Berhasil!", {
          description: "Silakan login untuk melanjutkan.",
        });
        router.push("/auth");
      }
    } catch (error) {
      toast.error("Registrasi Gagal", {
        description:
          error instanceof Error ? error.message : "Terjadi kesalahan",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleHRDRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi
    const newErrors = {
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^08\d{8,11}$/;

    if (!hrdForm.email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!emailRegex.test(hrdForm.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!hrdForm.phone.trim()) {
      newErrors.phone = "Nomor telepon wajib diisi";
    } else if (!phoneRegex.test(hrdForm.phone.replace(/\D/g, ""))) {
      newErrors.phone =
        "Nomor telepon harus diawali 08 dan terdiri dari 10-13 digit";
    }

    if (!hrdForm.password.trim()) {
      newErrors.password = "Password wajib diisi";
    }

    if (hrdForm.password !== hrdForm.confirmPassword) {
      newErrors.confirmPassword = "Password tidak cocok!";
    }

    setHrdErrors(newErrors);

    if (Object.values(newErrors).some((error) => error)) {
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", hrdForm.name);
      formData.append("email", hrdForm.email);
      formData.append("password", hrdForm.password);
      formData.append("role", "HRD");
      formData.append("address", hrdForm.address);
      formData.append("phone", hrdForm.phone);
      formData.append("companyName", hrdForm.companyName);
      formData.append("description", hrdForm.description);
      if (hrdForm.image) {
        formData.append("image", hrdForm.image);
      }

      const response = await userAPI.register(formData);

      if (response.success) {
        toast.success("Registrasi Berhasil!", {
          description: "Silakan login untuk melanjutkan.",
        });
        router.push("/auth");
      }
    } catch (error) {
      toast.error("Registrasi Gagal", {
        description:
          error instanceof Error ? error.message : "Terjadi kesalahan",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col-reverse items-center justify-around bg-gradient-to-br p-4 xl:flex-row">
      <div className="my-8 w-full max-w-2xl">
        <div>
          <CardHeader>
            <CardTitle className="text-3xl xl:text-4xl">
              Selamat Datang di Brezizi
            </CardTitle>
            <CardDescription className="mb-8">
              Isi formulir di bawah untuk membuat akun baru
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              value={activeTab}
              onValueChange={(v) => setActiveTab(v as "society" | "hrd")}
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="society">Pencari Kerja</TabsTrigger>
                <TabsTrigger value="hrd">Perusahaan (HRD)</TabsTrigger>
              </TabsList>

              {/* Society Registration */}
              <TabsContent value="society">
                <form onSubmit={handleSocietyRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="society-name">Nama Lengkap</Label>
                    <Input
                      id="society-name"
                      placeholder="John Doe"
                      value={societyForm.name}
                      onChange={(e) =>
                        setSocietyForm({ ...societyForm, name: e.target.value })
                      }
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="society-email">Email</Label>
                      <Input
                        id="society-email"
                        type="email"
                        placeholder="john@example.com"
                        value={societyForm.email}
                        onChange={(e) => {
                          setSocietyForm({
                            ...societyForm,
                            email: e.target.value,
                          });
                          setSocietyErrors({ ...societyErrors, email: "" });
                        }}
                        required
                        disabled={isLoading}
                        className={societyErrors.email ? "border-red-500" : ""}
                      />
                      {societyErrors.email && (
                        <p className="text-sm text-red-500">
                          {societyErrors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="society-phone">Nomor Telepon</Label>
                      <Input
                        id="society-phone"
                        placeholder="081234567890"
                        value={societyForm.phone}
                        onChange={(e) => {
                          setSocietyForm({
                            ...societyForm,
                            phone: e.target.value,
                          });
                          setSocietyErrors({ ...societyErrors, phone: "" });
                        }}
                        required
                        disabled={isLoading}
                        className={societyErrors.phone ? "border-red-500" : ""}
                      />
                      {societyErrors.phone && (
                        <p className="text-sm text-red-500">
                          {societyErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="society-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="society-password"
                          type={
                            showPassword === "society" ? "text" : "password"
                          }
                          placeholder="••••••••"
                          value={societyForm.password}
                          onChange={(e) => {
                            setSocietyForm({
                              ...societyForm,
                              password: e.target.value,
                            });
                            setSocietyErrors({
                              ...societyErrors,
                              password: "",
                            });
                          }}
                          required
                          disabled={isLoading}
                          className={
                            societyErrors.password
                              ? "border-red-500 pr-10"
                              : "pr-10"
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword(
                              showPassword === "society" ? null : "society",
                            )
                          }
                          className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
                          disabled={isLoading}
                        >
                          {showPassword === "society" ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      {societyErrors.password && (
                        <p className="text-sm text-red-500">
                          {societyErrors.password}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="society-confirm-password">
                        Konfirmasi Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="society-confirm-password"
                          type={showConfirm === "society" ? "text" : "password"}
                          placeholder="••••••••"
                          value={societyForm.confirmPassword}
                          onChange={(e) => {
                            setSocietyForm({
                              ...societyForm,
                              confirmPassword: e.target.value,
                            });
                            setSocietyErrors({
                              ...societyErrors,
                              confirmPassword: "",
                            });
                          }}
                          required
                          disabled={isLoading}
                          className={
                            societyErrors.confirmPassword
                              ? "border-red-500 pr-10"
                              : "pr-10"
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirm(
                              showConfirm === "society" ? null : "society",
                            )
                          }
                          className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
                          disabled={isLoading}
                        >
                          {showConfirm === "society" ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      {societyErrors.confirmPassword && (
                        <p className="text-sm text-red-500">
                          {societyErrors.confirmPassword}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="society-address">Alamat</Label>
                    <Textarea
                      id="society-address"
                      placeholder="Alamat lengkap Anda"
                      value={societyForm.address}
                      onChange={(e) =>
                        setSocietyForm({
                          ...societyForm,
                          address: e.target.value,
                        })
                      }
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="society-gender">Jenis Kelamin</Label>
                      <Select
                        value={societyForm.gender}
                        onValueChange={(value) =>
                          setSocietyForm({ ...societyForm, gender: value })
                        }
                        disabled={isLoading}
                      >
                        <SelectTrigger id="society-gender">
                          <SelectValue placeholder="Pilih jenis kelamin" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Laki-laki</SelectItem>
                          <SelectItem value="female">Perempuan</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="society-dob">Tanggal Lahir</Label>
                      <Input
                        id="society-dob"
                        type="date"
                        value={societyForm.date_of_birth}
                        onChange={(e) =>
                          setSocietyForm({
                            ...societyForm,
                            date_of_birth: e.target.value,
                          })
                        }
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="society-image">
                      Foto Profil (Opsional)
                    </Label>
                    <Input
                      id="society-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setSocietyForm({
                          ...societyForm,
                          image: e.target.files?.[0] ?? null,
                        })
                      }
                      disabled={isLoading}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading
                      ? "Mendaftar..."
                      : "Daftar Sebagai Pencari Kerja"}
                  </Button>
                </form>
              </TabsContent>

              {/* HRD Registration */}
              <TabsContent value="hrd">
                <form onSubmit={handleHRDRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="hrd-name">Nama Lengkap (PIC)</Label>
                    <Input
                      id="hrd-name"
                      placeholder="Jane Doe"
                      value={hrdForm.name}
                      onChange={(e) =>
                        setHrdForm({ ...hrdForm, name: e.target.value })
                      }
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="hrd-email">Email</Label>
                      <Input
                        id="hrd-email"
                        type="email"
                        placeholder="hr@company.com"
                        value={hrdForm.email}
                        onChange={(e) => {
                          setHrdForm({ ...hrdForm, email: e.target.value });
                          setHrdErrors({ ...hrdErrors, email: "" });
                        }}
                        required
                        disabled={isLoading}
                        className={hrdErrors.email ? "border-red-500" : ""}
                      />
                      {hrdErrors.email && (
                        <p className="text-sm text-red-500">
                          {hrdErrors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="hrd-phone">Nomor Telepon</Label>
                      <Input
                        id="hrd-phone"
                        placeholder="081234567890"
                        value={hrdForm.phone}
                        onChange={(e) => {
                          setHrdForm({ ...hrdForm, phone: e.target.value });
                          setHrdErrors({ ...hrdErrors, phone: "" });
                        }}
                        required
                        disabled={isLoading}
                        className={hrdErrors.phone ? "border-red-500" : ""}
                      />
                      {hrdErrors.phone && (
                        <p className="text-sm text-red-500">
                          {hrdErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="hrd-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="hrd-password"
                          type={showPassword === "hrd" ? "text" : "password"}
                          placeholder="••••••••"
                          value={hrdForm.password}
                          onChange={(e) => {
                            setHrdForm({
                              ...hrdForm,
                              password: e.target.value,
                            });
                            setHrdErrors({ ...hrdErrors, password: "" });
                          }}
                          required
                          disabled={isLoading}
                          className={
                            hrdErrors.password
                              ? "border-red-500 pr-10"
                              : "pr-10"
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword(
                              showPassword === "hrd" ? null : "hrd",
                            )
                          }
                          className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
                          disabled={isLoading}
                        >
                          {showPassword === "hrd" ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      {hrdErrors.password && (
                        <p className="text-sm text-red-500">
                          {hrdErrors.password}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="hrd-confirm-password">
                        Konfirmasi Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="hrd-confirm-password"
                          type={showConfirm === "hrd" ? "text" : "password"}
                          placeholder="••••••••"
                          value={hrdForm.confirmPassword}
                          onChange={(e) => {
                            setHrdForm({
                              ...hrdForm,
                              confirmPassword: e.target.value,
                            });
                            setHrdErrors({ ...hrdErrors, confirmPassword: "" });
                          }}
                          required
                          disabled={isLoading}
                          className={
                            hrdErrors.confirmPassword
                              ? "border-red-500 pr-10"
                              : "pr-10"
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirm(showConfirm === "hrd" ? null : "hrd")
                          }
                          className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
                          disabled={isLoading}
                        >
                          {showConfirm === "hrd" ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      {hrdErrors.confirmPassword && (
                        <p className="text-sm text-red-500">
                          {hrdErrors.confirmPassword}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hrd-company">Nama Perusahaan</Label>
                    <Input
                      id="hrd-company"
                      placeholder="PT Example Indonesia"
                      value={hrdForm.companyName}
                      onChange={(e) =>
                        setHrdForm({ ...hrdForm, companyName: e.target.value })
                      }
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hrd-address">Alamat Perusahaan</Label>
                    <Textarea
                      id="hrd-address"
                      placeholder="Alamat lengkap perusahaan"
                      value={hrdForm.address}
                      onChange={(e) =>
                        setHrdForm({ ...hrdForm, address: e.target.value })
                      }
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hrd-description">
                      Deskripsi Perusahaan
                    </Label>
                    <Textarea
                      id="hrd-description"
                      placeholder="Ceritakan tentang perusahaan Anda..."
                      className="min-h-[100px]"
                      value={hrdForm.description}
                      onChange={(e) =>
                        setHrdForm({ ...hrdForm, description: e.target.value })
                      }
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hrd-image">
                      Logo Perusahaan (Opsional)
                    </Label>
                    <Input
                      id="hrd-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setHrdForm({
                          ...hrdForm,
                          image: e.target.files?.[0] ?? null,
                        })
                      }
                      disabled={isLoading}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Mendaftar..." : "Daftar Sebagai Perusahaan"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-4 text-start text-sm">
              <span className="text-muted-foreground">Sudah punya akun? </span>
              <Link
                href="/auth"
                className="text-primary font-medium hover:underline"
              >
                Masuk Sekarang
              </Link>
            </div>
          </CardContent>
        </div>
      </div>
      <Link href="/" className="flex items-center gap-2">
        <Image src={"/1.png"} alt="Asset #1" width={720} height={720} />
      </Link>
    </div>
  );
}
