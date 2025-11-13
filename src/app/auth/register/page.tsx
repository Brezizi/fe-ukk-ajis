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
import { Briefcase } from "lucide-react";
import { toast } from "sonner";
import { userAPI } from "@/lib/api";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"society" | "hrd">("society");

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

  const handleSocietyRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (societyForm.password !== societyForm.confirmPassword) {
      toast.error("Password tidak cocok!");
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

    if (hrdForm.password !== hrdForm.confirmPassword) {
      toast.error("Password tidak cocok!");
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
                        onChange={(e) =>
                          setSocietyForm({
                            ...societyForm,
                            email: e.target.value,
                          })
                        }
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="society-phone">Nomor Telepon</Label>
                      <Input
                        id="society-phone"
                        placeholder="081234567890"
                        value={societyForm.phone}
                        onChange={(e) =>
                          setSocietyForm({
                            ...societyForm,
                            phone: e.target.value,
                          })
                        }
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="society-password">Password</Label>
                      <Input
                        id="society-password"
                        type="password"
                        placeholder="••••••••"
                        value={societyForm.password}
                        onChange={(e) =>
                          setSocietyForm({
                            ...societyForm,
                            password: e.target.value,
                          })
                        }
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="society-confirm-password">
                        Konfirmasi Password
                      </Label>
                      <Input
                        id="society-confirm-password"
                        type="password"
                        placeholder="••••••••"
                        value={societyForm.confirmPassword}
                        onChange={(e) =>
                          setSocietyForm({
                            ...societyForm,
                            confirmPassword: e.target.value,
                          })
                        }
                        required
                        disabled={isLoading}
                      />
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
                        onChange={(e) =>
                          setHrdForm({ ...hrdForm, email: e.target.value })
                        }
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="hrd-phone">Nomor Telepon</Label>
                      <Input
                        id="hrd-phone"
                        placeholder="081234567890"
                        value={hrdForm.phone}
                        onChange={(e) =>
                          setHrdForm({ ...hrdForm, phone: e.target.value })
                        }
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="hrd-password">Password</Label>
                      <Input
                        id="hrd-password"
                        type="password"
                        placeholder="••••••••"
                        value={hrdForm.password}
                        onChange={(e) =>
                          setHrdForm({ ...hrdForm, password: e.target.value })
                        }
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="hrd-confirm-password">
                        Konfirmasi Password
                      </Label>
                      <Input
                        id="hrd-confirm-password"
                        type="password"
                        placeholder="••••••••"
                        value={hrdForm.confirmPassword}
                        onChange={(e) =>
                          setHrdForm({
                            ...hrdForm,
                            confirmPassword: e.target.value,
                          })
                        }
                        required
                        disabled={isLoading}
                      />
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
