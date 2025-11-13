"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  MapPin,
  Phone,
  Briefcase,
  ArrowLeft,
  Calendar,
  Users,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  companyAPI,
  applicationAPI,
  type Company,
  type AvailablePosition,
  type User,
} from "@/lib/api";
import { toast } from "sonner";

interface CompanyWithDetails extends Company {
  user?: User;
}

interface PositionWithCount extends AvailablePosition {
  company?: Company;
  _count?: {
    applications: number;
  };
}

export default function CompanyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const [company, setCompany] = useState<CompanyWithDetails | null>(null);
  const [positions, setPositions] = useState<PositionWithCount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch company details
        const companyResponse = await companyAPI.getById(resolvedParams.id);
        if (companyResponse.success && companyResponse.data) {
          setCompany(companyResponse.data);
        } else {
          toast.error("Perusahaan tidak ditemukan");
          router.push("/companies");
          return;
        }

        // Fetch positions using the new endpoint
        const positionsResponse = await applicationAPI.getByCompanyId(
          resolvedParams.id,
        );
        if (positionsResponse.success && positionsResponse.data) {
          setPositions(positionsResponse.data);
        }
      } catch (error) {
        console.error("Error fetching company data:", error);
        toast.error("Gagal memuat detail perusahaan");
        router.push("/companies");
      } finally {
        setLoading(false);
      }
    };

    void fetchData();
  }, [resolvedParams.id, router]);

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <p className="text-center">Memuat detail perusahaan...</p>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="container mx-auto py-8">
        <p className="text-center">Perusahaan tidak ditemukan</p>
      </div>
    );
  }

  const activePositions = positions.filter(
    (pos) => new Date(pos.submission_end_date) >= new Date(),
  );
  const closedPositions = positions.filter(
    (pos) => new Date(pos.submission_end_date) < new Date(),
  );

  return (
    <div className="container mx-auto space-y-6 py-8">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Kembali
      </Button>

      {/* Company Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            {/* Company Logo */}
            {company.user?.image ? (
              <Image
                src={company.user.image}
                alt={company.name}
                width={128}
                height={128}
                className="h-32 w-32 rounded-lg object-cover"
              />
            ) : (
              <div className="bg-primary/10 flex h-32 w-32 items-center justify-center rounded-lg">
                <Building2 className="text-primary h-16 w-16" />
              </div>
            )}

            {/* Company Info */}
            <div className="flex-1">
              <h1 className="mb-2 text-3xl font-semibold">{company.name}</h1>
              <div className="space-y-2">
                <div className="text-muted-foreground flex items-start gap-2">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0" />
                  <span>{company.address}</span>
                </div>
                <div className="text-muted-foreground flex items-center gap-2">
                  <Phone className="h-5 w-5 flex-shrink-0" />
                  <span>{company.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Lowongan Aktif
            </CardTitle>
            <Briefcase className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {activePositions?.length ?? 0}
            </div>
            <p className="text-muted-foreground text-xs">Posisi terbuka</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Lowongan
            </CardTitle>
            <Briefcase className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{positions.length}</div>
            <p className="text-muted-foreground text-xs">Semua lowongan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Lowongan Ditutup
            </CardTitle>
            <Calendar className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {closedPositions?.length ?? 0}
            </div>
            <p className="text-muted-foreground text-xs">Sudah berakhir</p>
          </CardContent>
        </Card>
      </div>

      {/* About Company */}
      <Card>
        <CardHeader>
          <CardTitle>Tentang Perusahaan</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {company.description}
          </p>
        </CardContent>
      </Card>

      {/* Active Positions */}
      {activePositions && activePositions.length > 0 && (
        <div>
          <div className="mb-6">
            <CardTitle>Lowongan Aktif</CardTitle>
          </div>
          <div>
            <div className="space-y-4">
              {activePositions.map((position) => {
                const endDate = new Date(position.submission_end_date);
                const startDate = new Date(position.submission_start_date);
                const daysLeft = Math.ceil(
                  (endDate.getTime() - new Date().getTime()) /
                    (1000 * 60 * 60 * 24),
                );

                return (
                  <Card key={position.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <h3 className="text-lg font-semibold">
                              {position.position_name}
                            </h3>
                            <Badge
                              variant="outline"
                              className="border-blue-200 bg-blue-50 text-blue-700"
                            >
                              Aktif
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3 line-clamp-2 text-sm">
                            {position.description}
                          </p>
                          <div className="text-muted-foreground flex flex-wrap gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>{position.capacity} posisi</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" />
                              <span>
                                {position._count?.applications ?? 0} pelamar
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>
                                {daysLeft > 0
                                  ? `${daysLeft} hari lagi`
                                  : "Berakhir hari ini"}
                              </span>
                            </div>
                          </div>
                          <p className="text-muted-foreground mt-2 text-xs">
                            Periode:{" "}
                            {startDate.toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}{" "}
                            -{" "}
                            {endDate.toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/jobs/${position.id}`}>
                            Lihat Detail
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Closed Positions */}
      {closedPositions && closedPositions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Lowongan Ditutup</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {closedPositions.map((position) => {
                const endDate = new Date(position.submission_end_date);
                const startDate = new Date(position.submission_start_date);

                return (
                  <Card key={position.id}>
                    <CardContent className="p-4 opacity-60">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <h3 className="text-lg font-semibold">
                              {position.position_name}
                            </h3>
                            <Badge
                              variant="outline"
                              className="border-gray-200 bg-gray-50 text-gray-700"
                            >
                              Ditutup
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3 line-clamp-2 text-sm">
                            {position.description}
                          </p>
                          <div className="text-muted-foreground flex flex-wrap gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>{position.capacity} posisi</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" />
                              <span>
                                {position._count?.applications ?? 0} pelamar
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>Berakhir</span>
                            </div>
                          </div>
                          <p className="text-muted-foreground mt-2 text-xs">
                            Periode:{" "}
                            {startDate.toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}{" "}
                            -{" "}
                            {endDate.toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/jobs/${position.id}`}>
                            Lihat Detail
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* No Positions */}
      {positions.length === 0 && (
        <Card>
          <CardContent className="py-16">
            <div className="text-muted-foreground text-center">
              <Briefcase className="mx-auto mb-4 h-12 w-12 opacity-50" />
              <p className="text-lg font-medium">Belum ada lowongan tersedia</p>
              <p className="text-sm">
                Perusahaan ini belum membuka lowongan pekerjaan
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
