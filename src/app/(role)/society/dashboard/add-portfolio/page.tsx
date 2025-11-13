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
import { ArrowLeft, Upload } from "lucide-react";
import { toast } from "sonner";
import { portfolioAPI } from "@/lib/api";

export default function AddPortfolioPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    skill: "",
    description: "",
    file: null as File | null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("skill", formData.skill);
      formDataToSend.append("description", formData.description);
      if (formData.file) {
        formDataToSend.append("file", formData.file);
      }

      const response = await portfolioAPI.create(formDataToSend);

      if (response.success) {
        toast.success("Portfolio Berhasil Ditambahkan!", {
          description: "Portfolio Anda telah berhasil disimpan.",
        });
        router.push("/society/dashboard");
      }
    } catch (error) {
      toast.error("Gagal Menambahkan Portfolio", {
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
        <Link href="/society/dashboard">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Dashboard
          </Button>
        </Link>

        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <CardTitle>Tambah Portfolio</CardTitle>
            <CardDescription>
              Tambahkan karya terbaik Anda untuk meningkatkan peluang diterima
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="skill">Skill / Keahlian</Label>
                <Input
                  id="skill"
                  placeholder="Contoh: React & Next.js Development"
                  value={formData.skill}
                  onChange={(e) =>
                    setFormData({ ...formData, skill: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  id="description"
                  placeholder="Jelaskan tentang project ini, teknologi yang digunakan, dan hasil yang dicapai..."
                  className="min-h-[120px]"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="file">File Portfolio</Label>
                <div
                  className="border-border hover:border-primary cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors"
                  onClick={() => document.getElementById("file")?.click()}
                >
                  <Upload className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
                  <p className="text-muted-foreground mb-2 text-sm">
                    Klik untuk upload atau drag and drop file Anda
                  </p>
                  <p className="text-muted-foreground text-xs">
                    PDF, DOC, DOCX, atau gambar (Max. 10MB)
                  </p>
                  <Input
                    id="file"
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        file: e.target.files?.[0] ?? null,
                      })
                    }
                  />
                </div>
                {formData.file && (
                  <p className="text-muted-foreground text-sm">
                    File terpilih: {formData.file.name}
                  </p>
                )}
              </div>

              <div className="flex gap-3">
                <Link href="/society/dashboard" className="flex-1">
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
                  {isSubmitting ? "Menyimpan..." : "Simpan Portfolio"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
