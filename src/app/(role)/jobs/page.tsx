"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  MapPin,
  Users,
  Building2,
  Calendar,
  Search,
  Briefcase,
} from "lucide-react";
import { toast } from "sonner";
import { applicationAPI, type AvailablePosition } from "@/lib/api";

export default function JobsPage() {
  const searchParams = useSearchParams();
  const [jobs, setJobs] = useState<AvailablePosition[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<AvailablePosition[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // Fetch active positions only
        const response = await applicationAPI.getActive();
        if (response.success && response.data) {
          setJobs(response.data);
          setFilteredJobs(response.data);

          // Check if there's a search query from URL
          const queryParam = searchParams.get("q");
          if (queryParam) {
            setSearchQuery(queryParam);
          }
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
        toast.error("Gagal memuat lowongan pekerjaan");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchJobs();
  }, [searchParams]);

  // Filter jobs based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredJobs(jobs);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = jobs.filter(
      (job) =>
        job.position_name.toLowerCase().includes(query) ||
        (job.company?.name ?? "").toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query),
    );
    setFilteredJobs(filtered);
  }, [searchQuery, jobs]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const isExpiringSoon = (endDate: string) => {
    const today = new Date();
    const end = new Date(endDate);
    const daysUntilEnd = Math.ceil(
      (end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );
    return daysUntilEnd <= 7 && daysUntilEnd > 0;
  };

  if (isLoading) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="text-muted-foreground">Memuat lowongan pekerjaan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-semibold md:text-4xl">
            Lowongan Pekerjaan
          </h1>
          <p className="text-muted-foreground text-lg">
            Temukan peluang karir terbaik untuk Anda
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Cari posisi, perusahaan, atau kata kunci..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Stats */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary rounded-lg p-3">
                  <Briefcase className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">
                    {filteredJobs.length}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Lowongan Tersedia
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary rounded-lg p-3">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">
                    {
                      new Set(
                        filteredJobs
                          .map((job) => job.company?.id)
                          .filter(Boolean),
                      ).size
                    }
                  </p>
                  <p className="text-muted-foreground text-sm">Perusahaan</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary rounded-lg p-3">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">
                    {
                      filteredJobs.filter((job) =>
                        isExpiringSoon(job.submission_end_date),
                      ).length
                    }
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Segera Berakhir
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Jobs Grid */}
        {filteredJobs.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Briefcase className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
              <p className="text-muted-foreground text-lg">
                {searchQuery
                  ? "Tidak ada lowongan yang sesuai dengan pencarian Anda"
                  : "Belum ada lowongan pekerjaan tersedia"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <Card
                key={job.id}
                className="flex flex-col transition-shadow hover:shadow-lg"
              >
                <CardHeader>
                  <div className="mb-3 flex items-start gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={job.company?.user?.image ?? "/placeholder.svg"}
                      alt={job.company?.name ?? "Company"}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <CardTitle className="line-clamp-1 text-lg">
                        {job.position_name}
                      </CardTitle>
                      <CardDescription className="line-clamp-1">
                        {job.company?.name ?? "Unknown Company"}
                      </CardDescription>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2">
                    {isExpiringSoon(job.submission_end_date) && (
                      <Badge variant="destructive" className="text-xs">
                        Segera Berakhir
                      </Badge>
                    )}
                    <Badge variant="secondary" className="text-xs">
                      {job.capacity} Posisi
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="flex-1">
                  <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                    {job.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="text-muted-foreground h-4 w-4" />
                      <span className="line-clamp-1">
                        {job.company?.address ?? "Lokasi tidak tersedia"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="text-muted-foreground h-4 w-4" />
                      <span>{job.capacity} Posisi Tersedia</span>
                    </div>
                    {job.salary && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">💰</span>
                        <span>{job.salary}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Calendar className="text-muted-foreground h-4 w-4" />
                      <span className="text-xs">
                        Hingga {formatDate(job.submission_end_date)}
                      </span>
                    </div>
                  </div>
                </CardContent>

                <div className="border-t p-6">
                  <Link href={`/jobs/${job.id}`}>
                    <Button className="w-full">Lihat Detail & Lamar</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
