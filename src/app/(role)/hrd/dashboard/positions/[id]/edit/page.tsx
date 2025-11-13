"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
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
import { ArrowLeft, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { applicationAPI } from "@/lib/api";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function EditJobPage() {
  const router = useRouter();
  const params = useParams();
  const positionId = params.id as string;

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const [formData, setFormData] = useState({
    positionName: "",
    capacity: "",
    description: "",
    salary: "",
    submissionStartDate: "",
    submissionEndDate: "",
  });

  const [originalData, setOriginalData] = useState({
    positionName: "",
    capacity: "",
    description: "",
    salary: "",
    submissionStartDate: "",
    submissionEndDate: "",
  });

  // Fetch position data
  useEffect(() => {
    const fetchPosition = async () => {
      try {
        const response = await applicationAPI.getById(positionId);

        if (response.success && response.data) {
          const position = response.data;
          const data = {
            positionName: position.position_name,
            capacity: position.capacity.toString(),
            description: position.description,
            salary: position.salary?.toString() ?? "",
            submissionStartDate:
              position.submission_start_date.split("T")[0] ?? "",
            submissionEndDate: position.submission_end_date.split("T")[0] ?? "",
          };
          setFormData(data);
          setOriginalData(data);
        } else {
          toast.error("Gagal memuat data lowongan");
          router.push("/hrd/dashboard");
        }
      } catch (error) {
        console.error("Error fetching position:", error);
        toast.error("Gagal memuat data lowongan");
        router.push("/hrd/dashboard");
      } finally {
        setIsLoading(false);
      }
    };

    if (positionId) {
      void fetchPosition();
    }
  }, [positionId, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("position_name", formData.positionName);
      formDataToSend.append("capacity", formData.capacity);
      formDataToSend.append("description", formData.description);
      if (formData.salary) {
        formDataToSend.append("salary", formData.salary);
      }
      formDataToSend.append(
        "submission_start_date",
        formData.submissionStartDate,
      );
      formDataToSend.append("submission_end_date", formData.submissionEndDate);

      const response = await applicationAPI.update(positionId, formDataToSend);

      if (response.success) {
        toast.success("Lowongan Berhasil Diperbarui!", {
          description: "Perubahan lowongan pekerjaan telah disimpan.",
        });
        router.push("/hrd/dashboard");
      }
    } catch (error) {
      toast.error("Gagal Memperbarui Lowongan", {
        description:
          error instanceof Error ? error.message : "Terjadi kesalahan",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      const response = await applicationAPI.delete(positionId);

      if (response.success) {
        toast.success("Lowongan Berhasil Dihapus!", {
          description: "Lowongan pekerjaan telah dihapus dari sistem.",
        });
        router.push("/hrd/dashboard");
      }
    } catch (error) {
      toast.error("Gagal Menghapus Lowongan", {
        description:
          error instanceof Error ? error.message : "Terjadi kesalahan",
      });
      setShowDeleteDialog(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const hasChanges = JSON.stringify(formData) !== JSON.stringify(originalData);

  if (isLoading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-muted-foreground text-center">
              Memuat data lowongan...
            </p>
          </div>
        </div>
      </div>
    );
  }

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
            <CardTitle>Edit Lowongan Pekerjaan</CardTitle>
            <CardDescription>
              Perbarui detail lowongan pekerjaan Anda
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

              <div className="grid gap-4 md:grid-cols-2">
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
                  <Label htmlFor="salary">Gaji (Opsional)</Label>
                  <Input
                    id="salary"
                    type="number"
                    placeholder="Contoh: 10000000"
                    value={formData.salary}
                    onChange={(e) =>
                      setFormData({ ...formData, salary: e.target.value })
                    }
                  />
                </div>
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
                  {formData.salary && (
                    <p className="text-muted-foreground">
                      <span className="text-foreground font-medium">Gaji:</span>{" "}
                      Rp {parseInt(formData.salary).toLocaleString("id-ID")}
                    </p>
                  )}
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
                  disabled={isSubmitting || !hasChanges}
                >
                  {isSubmitting
                    ? "Menyimpan..."
                    : !hasChanges
                      ? "Tidak ada perubahan"
                      : "Simpan Perubahan"}
                </Button>

                <Dialog
                  open={showDeleteDialog}
                  onOpenChange={setShowDeleteDialog}
                >
                  <DialogTrigger asChild>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      title="Hapus lowongan"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Hapus Lowongan?</DialogTitle>
                      <DialogDescription>
                        Tindakan ini tidak dapat dibatalkan. Lowongan pekerjaan
                        akan dihapus secara permanen dari sistem.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowDeleteDialog(false)}
                        disabled={isDeleting}
                      >
                        Batal
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={isDeleting}
                      >
                        {isDeleting ? "Menghapus..." : "Hapus Lowongan"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
