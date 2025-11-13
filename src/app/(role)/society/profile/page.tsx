"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { societyAPI, userAPI, type Society } from "@/lib/api";
import { toast } from "sonner";

interface SocietyWithUser extends Society {
  user?: {
    id: string;
    name: string;
    email: string;
    image?: string;
  };
}

export default function SocietyProfilePage() {
  const { user, refreshUser } = useAuth();
  const [societyData, setSocietyData] = useState<SocietyWithUser | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    date_of_birth: "",
    gender: "" as "male" | "female",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      // Get the society ID from the nested society object
      const societyId = user.society?.id;

      if (!societyId) {
        toast.error("Data society tidak ditemukan");
        setLoading(false);
        return;
      }

      try {
        const response = await societyAPI.getById(societyId);
        console.log("Society API Response:", response);
        console.log("Society Data:", response.data);

        if (response.success && response.data) {
          setSocietyData(response.data);

          // Debug: Check what user data is available
          console.log("User data from society:", response.data.user);
          console.log("User object from auth:", user);

          setFormData({
            name: response.data.name,
            email: response.data.user?.email ?? user?.email ?? "",
            address: response.data.address,
            phone: response.data.phone,
            date_of_birth: response.data.date_of_birth?.split("T")[0] ?? "",
            gender: response.data.gender,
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

    // Get the society ID from the nested society object
    const societyId = user.society?.id;

    if (!societyId) {
      toast.error("Data society tidak ditemukan");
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

      // Update society info using society ID, not user ID
      const societyUpdateData = {
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        date_of_birth: formData.date_of_birth,
        gender: formData.gender,
      };

      const societyResponse = await societyAPI.update(
        societyId,
        societyUpdateData,
      );
      if (!societyResponse.success) {
        throw new Error("Failed to update society");
      }

      // Refresh data
      refreshUser();
      const refreshResponse = await societyAPI.getById(societyId);
      if (refreshResponse.success && refreshResponse.data) {
        setSocietyData(refreshResponse.data);
        setImagePreview(
          refreshResponse.data.user?.image ?? user?.image ?? null,
        );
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
    if (societyData) {
      setFormData({
        name: societyData.name,
        email: societyData.user?.email ?? user?.email ?? "",
        address: societyData.address,
        phone: societyData.phone,
        date_of_birth: societyData.date_of_birth?.split("T")[0] ?? "",
        gender: societyData.gender,
      });
      setImagePreview(societyData.user?.image ?? user?.image ?? null);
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
            <CardTitle>Profil Saya</CardTitle>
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
                    alt="Profile"
                    width={128}
                    height={128}
                    className="h-32 w-32 rounded-full border-4 border-gray-200 object-cover"
                  />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gray-200">
                    <User className="h-16 w-16 text-gray-400" />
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
                      Upload Foto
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

            {/* Personal Information */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">
                  <User className="mr-2 inline h-4 w-4" />
                  Nama Lengkap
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
                <Label htmlFor="date_of_birth">
                  <Calendar className="mr-2 inline h-4 w-4" />
                  Tanggal Lahir
                </Label>
                <Input
                  id="date_of_birth"
                  type="date"
                  value={formData.date_of_birth}
                  onChange={(e) =>
                    setFormData({ ...formData, date_of_birth: e.target.value })
                  }
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Jenis Kelamin</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      gender: value as "male" | "female",
                    })
                  }
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Laki-laki</SelectItem>
                    <SelectItem value="female">Perempuan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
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
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
