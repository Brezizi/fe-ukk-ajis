"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Users,
  Building2,
  Calendar,
  ArrowLeft,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { applicationAPI, companyAPI, type AvailablePosition } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

export default function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [isApplying, setIsApplying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [job, setJob] = useState<
    | (AvailablePosition & {
        company?: {
          id: string;
          name: string;
          address: string;
          description: string;
          phone: string;
          user_id?: string;
          user?: {
            id: string;
            name: string;
            email: string;
            image?: string;
            role?: string;
          };
        };
      })
    | null
  >(null);

  useEffect(() => {
    const fetchJobDetail = async () => {
      try {
        const response = await applicationAPI.getById(id);
        if (response.success && response.data) {
          const jobData = response.data;
          console.log("Job data received:", jobData);

          // If company data is not included, fetch it separately
          if (!jobData.company && jobData.company_id) {
            console.log("Company not included, fetching separately...");
            try {
              const companyResponse = await companyAPI.getById(
                jobData.company_id,
              );
              if (companyResponse.success && companyResponse.data) {
                jobData.company = companyResponse.data;
                console.log("Company data fetched:", companyResponse.data);
                console.log("Company user data:", companyResponse.data.user);
                console.log(
                  "Company user image:",
                  companyResponse.data.user?.image,
                );
              }
            } catch (companyError) {
              console.error("Error fetching company:", companyError);
            }
          }

          console.log("Final job data with company:", jobData);
          setJob(jobData);
        }
      } catch {
        toast.error("Gagal memuat detail lowongan");
        router.push("/jobs");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchJobDetail();
  }, [id, router]);

  const handleApply = async () => {
    if (!isAuthenticated) {
      toast.error("Silakan login terlebih dahulu");
      router.push("/auth?callbackUrl=/jobs/" + id);
      return;
    }

    if (user?.role !== "Society") {
      toast.error("Hanya pencari kerja yang bisa melamar");
      return;
    }

    setIsApplying(true);
    try {
      const response = await applicationAPI.apply(id);
      if (response.success) {
        toast.success("Lamaran Terkirim!", {
          description: "Lamaran Anda telah berhasil dikirim.",
        });
      }
    } catch (error) {
      toast.error("Gagal Mengirim Lamaran", {
        description:
          error instanceof Error ? error.message : "Terjadi kesalahan",
      });
    } finally {
      setIsApplying(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center">
        <p>Memuat...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center">
        <p>Lowongan tidak ditemukan</p>
      </div>
    );
  }

  const startDate = new Date(job.submission_start_date).toLocaleDateString(
    "id-ID",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  const endDate = new Date(job.submission_end_date).toLocaleDateString(
    "id-ID",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link href="/jobs">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Daftar Lowongan
          </Button>
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Job Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200">
                    {job.company?.user &&
                    "image" in job.company.user &&
                    job.company.user.image ? (
                      <Image
                        src={job.company.user.image}
                        alt={job.company?.name ?? "Company"}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="bg-primary/10 flex h-full w-full items-center justify-center rounded-lg">
                        <Building2 className="text-primary h-8 w-8" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="mb-2 text-2xl md:text-3xl">
                      {job.position_name}
                    </CardTitle>
                    <CardDescription className="mb-3 flex items-center gap-2 text-base">
                      <Building2 className="h-5 w-5" />
                      {job.company?.name ?? "Unknown Company"}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <MapPin className="h-3 w-3" />
                        {job.company?.address ?? "Remote"}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Users className="h-3 w-3" />
                        {job.capacity} Posisi
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-muted-foreground flex items-center gap-6 text-sm">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {startDate} - {endDate}
                  </span>
                  {job.salary && (
                    <span className="flex items-center gap-1">
                      <span className="font-semibold">💰</span>
                      Rp {job.salary.toLocaleString("id-ID")}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>Deskripsi Pekerjaan</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {job.description}
                </p>
              </CardContent>
            </Card>

            {/* Company Information */}
            {job.company && (
              <Card>
                <CardHeader>
                  <CardTitle>Tentang Perusahaan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-foreground mb-1 font-semibold">
                        {job.company.name}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {job.company.description}
                      </p>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="text-muted-foreground mt-0.5 h-4 w-4 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        {job.company.address}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              {/* Apply Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Lamar Sekarang</CardTitle>
                  <CardDescription>
                    Jangan lewatkan kesempatan ini!
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Posisi Tersedia
                      </span>
                      <span className="text-foreground font-semibold">
                        {job.capacity} orang
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Mulai</span>
                      <span className="text-foreground font-semibold">
                        {startDate}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Deadline</span>
                      <span className="text-foreground font-semibold">
                        {endDate}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleApply}
                    disabled={isApplying}
                  >
                    {isApplying ? (
                      "Mengirim..."
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Lamar Posisi Ini
                      </>
                    )}
                  </Button>

                  <p className="text-muted-foreground text-center text-xs">
                    Dengan melamar, Anda menyetujui untuk berbagi informasi
                    profil Anda dengan perusahaan
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
