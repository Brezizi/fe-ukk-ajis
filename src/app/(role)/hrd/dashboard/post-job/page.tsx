"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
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
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { applicationAPI } from "@/lib/api";

export default function PostJobPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    positionName: "",
    capacity: "",
    description: "",
    submissionStartDate: "",
    submissionEndDate: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("position_name", formData.positionName);
      formDataToSend.append("capacity", formData.capacity);
      formDataToSend.append("description", formData.description);
      formDataToSend.append(
        "submission_start_date",
        formData.submissionStartDate,
      );
      formDataToSend.append("submission_end_date", formData.submissionEndDate);

      const response = await applicationAPI.create(formDataToSend);

      if (response.success) {
        toast.success("Lowongan Berhasil Dipasang!", {
          description: "Lowongan pekerjaan Anda telah dipublikasikan.",
        });
        router.push("/hrd/dashboard");
      }
    } catch (error) {
      toast.error("Gagal Memposting Lowongan", {
        description:
          error instanceof Error ? error.message : "Terjadi kesalahan",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link href="/hrd/dashboard">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Dashboard
          </Button>
        </Link>

        <Card className="mx-auto max-w-3xl">
          <CardHeader>
            <CardTitle>Pasang Lowongan Pekerjaan</CardTitle>
            <CardDescription>
              Buat lowongan baru untuk merekrut talenta terbaik
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="positionName">Nama Posisi</Label>
                <Input
                  id="positionName"
                  placeholder="Contoh: Senior Frontend Developer"
                  value={formData.positionName}
                  onChange={(e) =>
                    setFormData({ ...formData, positionName: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">Jumlah Posisi Tersedia</Label>
                <Input
                  id="capacity"
                  type="number"
                  min="1"
                  placeholder="Contoh: 2"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi Pekerjaan</Label>
                <Textarea
                  id="description"
                  placeholder="Jelaskan tentang posisi ini, tanggung jawab, kualifikasi yang dibutuhkan, dan benefit yang ditawarkan..."
                  className="min-h-[200px]"
                  value={formData.description}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                />
                <p className="text-muted-foreground text-xs">
                  Tip: Sertakan informasi tentang tanggung jawab, kualifikasi,
                  dan benefit untuk menarik kandidat terbaik
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="submissionStartDate">
                    Tanggal Mulai Pendaftaran
                  </Label>
                  <Input
                    id="submissionStartDate"
                    type="date"
                    value={formData.submissionStartDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        submissionStartDate: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="submissionEndDate">
                    Tanggal Tutup Pendaftaran
                  </Label>
                  <Input
                    id="submissionEndDate"
                    type="date"
                    value={formData.submissionEndDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        submissionEndDate: e.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="bg-muted rounded-lg p-4">
                <h4 className="text-foreground mb-2 font-semibold">Preview</h4>
                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground">
                    <span className="text-foreground font-medium">Posisi:</span>{" "}
                    {formData.positionName || "Belum diisi"}
                  </p>
                  <p className="text-muted-foreground">
                    <span className="text-foreground font-medium">
                      Kapasitas:
                    </span>{" "}
                    {formData.capacity || "Belum diisi"} orang
                  </p>
                  <p className="text-muted-foreground">
                    <span className="text-foreground font-medium">
                      Periode:
                    </span>{" "}
                    {formData.submissionStartDate && formData.submissionEndDate
                      ? `${new Date(formData.submissionStartDate).toLocaleDateString("id-ID")} - ${new Date(formData.submissionEndDate).toLocaleDateString("id-ID")}`
                      : "Belum diisi"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Link href="/hrd/dashboard" className="flex-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full bg-transparent"
                  >
                    Batal
                  </Button>
                </Link>
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Mempublikasikan..."
                    : "Publikasikan Lowongan"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
