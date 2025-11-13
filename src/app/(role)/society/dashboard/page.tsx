"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Briefcase,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
} from "lucide-react";
import Link from "next/link";
import {
  societyAPI,
  portfolioAPI,
  type Society,
  type Portfolio,
  type PositionApplied,
  type AvailablePosition,
  type Company,
  type User,
} from "@/lib/api";
import { toast } from "sonner";

interface SocietyWithDetails extends Society {
  portfolios?: Portfolio[];
  position_applied?: PositionApplied[];
}

// Type for application with nested relations from backend
interface ApplicationWithDetails extends PositionApplied {
  position?: AvailablePosition & {
    company?: Company & {
      user?: User;
    };
  };
}

export default function SocietyDashboard() {
  const { user } = useAuth();
  const [societyData, setSocietyData] = useState<SocietyWithDetails | null>(
    null,
  );
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [applications, setApplications] = useState<ApplicationWithDetails[]>(
    [],
  );
  const [loading, setLoading] = useState(true);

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
        // Fetch society profile
        const societyResponse = await societyAPI.getById(societyId);
        if (societyResponse.success && societyResponse.data) {
          setSocietyData(societyResponse.data);
        }

        // Fetch portfolios using the separate endpoint
        const portfolioResponse = await portfolioAPI.getBySocietyId(societyId);
        if (portfolioResponse.success && portfolioResponse.data) {
          // The API returns { portfolios: [...], total: number }
          setPortfolios(portfolioResponse.data.portfolios ?? []);
        }

        // Fetch applications from the new endpoint
        const applicationsResponse = await societyAPI.getMyApplications();
        if (applicationsResponse.success && applicationsResponse.data) {
          setApplications(applicationsResponse.data);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        toast.error("Gagal memuat data dashboard");
      } finally {
        setLoading(false);
      }
    };

    void fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <p className="text-center">Memuat data...</p>
      </div>
    );
  }

  const pendingApplications = applications.filter(
    (app) => app.status === "PENDING",
  );
  const acceptedApplications = applications.filter(
    (app) => app.status === "ACCEPTED",
  );
  const rejectedApplications = applications.filter(
    (app) => app.status === "REJECTED",
  );

  return (
    <div className="container mx-auto space-y-6 py-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground">
            Selamat datang, {societyData?.name ?? user?.name}!
          </p>
        </div>
        <Button asChild>
          <Link href="/jobs">
            <Briefcase className="mr-2 h-4 w-4" />
            Cari Lowongan
          </Link>
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Portfolio
            </CardTitle>
            <FileText className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{portfolios.length}</div>
            <p className="text-muted-foreground text-xs">
              Karya yang telah dibuat
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Lamaran Pending
            </CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {pendingApplications.length}
            </div>
            <p className="text-muted-foreground text-xs">Menunggu review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Lamaran Diterima
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {acceptedApplications.length}
            </div>
            <p className="text-muted-foreground text-xs">Selamat!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Lamaran Ditolak
            </CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {rejectedApplications.length}
            </div>
            <p className="text-muted-foreground text-xs">Jangan menyerah!</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Applications */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Lamaran Terbaru</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/society/applications">Lihat Semua</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {applications.length === 0 ? (
            <div className="text-muted-foreground py-8 text-center">
              <Briefcase className="mx-auto mb-4 h-12 w-12 opacity-50" />
              <p>Belum ada lamaran</p>
              <Button className="mt-4" asChild>
                <Link href="/jobs">
                  <Plus className="mr-2 h-4 w-4" />
                  Lamar Pekerjaan
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.slice(0, 5).map((application) => {
                // Backend returns 'position' not 'available_position'
                const position = application.position;
                return (
                  <div
                    key={application.id}
                    className="hover:bg-muted/50 flex items-center justify-between rounded-lg border p-4 transition-colors"
                  >
                    <div className="flex-1 space-y-1">
                      <Link
                        href={`/jobs/${application.available_position_id}`}
                        className="hover:text-primary font-medium transition-colors"
                      >
                        {position?.position_name ?? "Unknown Position"}
                      </Link>
                      <p className="text-muted-foreground text-sm">
                        {position?.company?.name ?? "Unknown Company"}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        Dilamar pada{" "}
                        {new Date(application.apply_date).toLocaleDateString(
                          "id-ID",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          },
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {application.status === "PENDING" && (
                        <Badge
                          variant="outline"
                          className="border-yellow-200 bg-yellow-50 text-yellow-700"
                        >
                          <Clock className="mr-1 h-3 w-3" />
                          Menunggu
                        </Badge>
                      )}
                      {application.status === "ACCEPTED" && (
                        <Badge
                          variant="outline"
                          className="border-green-200 bg-green-50 text-green-700"
                        >
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Diterima
                        </Badge>
                      )}
                      {application.status === "REJECTED" && (
                        <Badge
                          variant="outline"
                          className="border-red-200 bg-red-50 text-red-700"
                        >
                          <XCircle className="mr-1 h-3 w-3" />
                          Ditolak
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Portfolio Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Portfolio Saya</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/society/dashboard/add-portfolio">
                <Plus className="mr-2 h-4 w-4" />
                Tambah Portfolio
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {portfolios.length === 0 ? (
            <div className="text-muted-foreground py-8 text-center">
              <FileText className="mx-auto mb-4 h-12 w-12 opacity-50" />
              <p>Belum ada portfolio</p>
              <Button className="mt-4" asChild>
                <Link href="/society/dashboard/add-portfolio">
                  <Plus className="mr-2 h-4 w-4" />
                  Buat Portfolio Pertama
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {portfolios.slice(0, 6).map((portfolio) => (
                <Card key={portfolio.id}>
                  <CardContent className="p-4">
                    {portfolio.file && (
                      <Image
                        src={portfolio.file}
                        alt={portfolio.skill}
                        width={300}
                        height={128}
                        className="mb-3 h-32 w-full rounded-md object-cover"
                      />
                    )}
                    <h3 className="truncate font-semibold">
                      {portfolio.skill}
                    </h3>
                    <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
                      {portfolio.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
