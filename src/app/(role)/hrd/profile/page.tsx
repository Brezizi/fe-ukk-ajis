"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building2,
  FileText,
  Edit2,
  Save,
  X,
} from "lucide-react";
import {
  companyAPI,
  userAPI,
  type Company,
  type User as UserType,
} from "@/lib/api";
import { toast } from "sonner";

interface CompanyWithUser extends Company {
  user?: UserType;
}

export default function HRDProfilePage() {
  const { user, refreshUser } = useAuth();
  const [companyData, setCompanyData] = useState<CompanyWithUser | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyName: "",
    address: "",
    phone: "",
    description: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      // Get the company ID from the nested company object
      const companyId = user.company?.id;

      if (!companyId) {
        toast.error("Data perusahaan tidak ditemukan");
        setLoading(false);
        return;
      }

      try {
        const response = await companyAPI.getById(companyId);
        console.log("Company API Response:", response);
        console.log("Company Data:", response.data);

        if (response.success && response.data) {
          setCompanyData(response.data);

          // Debug: Check what user data is available
          console.log("User data from company:", response.data.user);
          console.log("User object from auth:", user);

          setFormData({
            name: response.data.user?.name ?? user?.name ?? "",
            email: response.data.user?.email ?? user?.email ?? "",
            companyName: response.data.name,
            address: response.data.address,
            phone: response.data.phone,
            description: response.data.description,
          });
          setImagePreview(response.data.user?.image ?? user?.image ?? null);
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
        toast.error("Gagal memuat data profil");
      } finally {
        setLoading(false);
      }
    };

    void fetchData();
  }, [user]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;

    // Get the company ID from the nested company object
    const companyId = user.company?.id;

    if (!companyId) {
      toast.error("Data perusahaan tidak ditemukan");
      return;
    }

    try {
      // Update user info (name, email, image)
      const userFormData = new FormData();
      userFormData.append("name", formData.name);
      userFormData.append("email", formData.email);
      if (imageFile) {
        userFormData.append("image", imageFile);
      }

      const userResponse = await userAPI.update(user.id, userFormData);
      if (!userResponse.success) {
        throw new Error("Failed to update user");
      }

      // Update company info using company ID, not user ID
      const companyUpdateData = {
        name: formData.companyName,
        address: formData.address,
        phone: formData.phone,
        description: formData.description,
      };

      const companyResponse = await companyAPI.update(
        companyId,
        companyUpdateData,
      );
      if (!companyResponse.success) {
        throw new Error("Failed to update company");
      }

      // Refresh data
      refreshUser();
      const refreshResponse = await companyAPI.getById(companyId);
      if (refreshResponse.success && refreshResponse.data) {
        setCompanyData(refreshResponse.data);
        setImagePreview(refreshResponse.data.user?.image ?? null);
      }

      toast.success("Profil berhasil diperbarui!");
      setIsEditing(false);
      setImageFile(null);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Gagal memperbarui profil");
    }
  };

  const handleCancel = () => {
    if (companyData) {
      setFormData({
        name: companyData.user?.name ?? "",
        email: companyData.user?.email ?? "",
        companyName: companyData.name,
        address: companyData.address,
        phone: companyData.phone,
        description: companyData.description,
      });
      setImagePreview(companyData.user?.image ?? null);
      setImageFile(null);
    }
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <p className="text-center">Memuat data profil...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Profil Perusahaan</CardTitle>
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)}>
                <Edit2 className="mr-2 h-4 w-4" />
                Edit Profil
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleCancel}>
                  <X className="mr-2 h-4 w-4" />
                  Batal
                </Button>
                <Button onClick={handleSubmit}>
                  <Save className="mr-2 h-4 w-4" />
                  Simpan
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Image */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                {imagePreview ? (
                  <Image
                    src={imagePreview}
                    alt="Company Logo"
                    width={128}
                    height={128}
                    className="h-32 w-32 rounded-full border-4 border-gray-200 object-cover"
                  />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gray-200">
                    <Building2 className="h-16 w-16 text-gray-400" />
                  </div>
                )}
              </div>
              {isEditing && (
                <div>
                  <Label htmlFor="image" className="cursor-pointer">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("image")?.click()}
                    >
                      Upload Logo
                    </Button>
                  </Label>
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </div>
              )}
            </div>

            {/* User Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Informasi Akun</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    <User className="mr-2 inline h-4 w-4" />
                    Nama Pengguna
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    disabled={!isEditing}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    <Mail className="mr-2 inline h-4 w-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    disabled={!isEditing}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Company Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Informasi Perusahaan</h3>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">
                    <Building2 className="mr-2 inline h-4 w-4" />
                    Nama Perusahaan
                  </Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                    disabled={!isEditing}
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      <Phone className="mr-2 inline h-4 w-4" />
                      Nomor Telepon
                    </Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">
                      <MapPin className="mr-2 inline h-4 w-4" />
                      Alamat
                    </Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      disabled={!isEditing}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    <FileText className="mr-2 inline h-4 w-4" />
                    Deskripsi Perusahaan
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    disabled={!isEditing}
                    rows={4}
                    required
                  />
                </div>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
