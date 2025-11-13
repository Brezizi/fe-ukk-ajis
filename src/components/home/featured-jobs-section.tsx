"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin, Briefcase, DollarSign, Clock } from "lucide-react";
import { applicationAPI, companyAPI, type AvailablePosition } from "@/lib/api";
import { toast } from "sonner";

interface JobWithCompany extends Omit<AvailablePosition, "company"> {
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
}

export function FeaturedJobsSection() {
  const [jobs, setJobs] = useState<JobWithCompany[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedJobs = async () => {
      try {
        // Fetch active positions (limited to 4)
        const response = await applicationAPI.getActive();
        if (response.success && response.data) {
          // Get first 4 jobs
          const limitedJobs = response.data.slice(0, 4);

          // Fetch company data for each job
          const jobsWithCompany = await Promise.all(
            limitedJobs.map(async (job) => {
              if (job.company_id && !job.company) {
                try {
                  const companyResponse = await companyAPI.getById(
                    job.company_id,
                  );
                  if (companyResponse.success && companyResponse.data) {
                    return { ...job, company: companyResponse.data };
                  }
                } catch (error) {
                  console.error("Error fetching company:", error);
                }
              }
              return job;
            }),
          );

          setJobs(jobsWithCompany);
        }
      } catch (error) {
        console.error("Error fetching featured jobs:", error);
        toast.error("Gagal memuat lowongan terbaru");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchFeaturedJobs();
  }, []);

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "1 hari yang lalu";
    if (diffDays < 7) return `${diffDays} hari yang lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu yang lalu`;
    return `${Math.floor(diffDays / 30)} bulan yang lalu`;
  };

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="h-full animate-pulse">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gray-300" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-gray-300" />
                  <div className="h-3 w-1/2 rounded bg-gray-300" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <div className="h-6 w-20 rounded bg-gray-300" />
                <div className="h-6 w-20 rounded bg-gray-300" />
              </div>
              <div className="h-3 w-1/3 rounded bg-gray-300" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="text-muted-foreground py-12 text-center">
        <p>Tidak ada lowongan tersedia saat ini</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {jobs.map((job) => (
        <Link key={job.id} href={`/jobs/${job.id}`}>
          <Card className="h-full cursor-pointer transition-shadow hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200">
                  {job.company?.user &&
                  "image" in job.company.user &&
                  job.company.user.image ? (
                    <Image
                      src={job.company.user.image}
                      alt={job.company?.name ?? "Company"}
                      width={48}
                      height={48}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="bg-primary/10 flex h-full w-full items-center justify-center rounded-lg">
                      <Building2 className="text-primary h-6 w-6" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <CardTitle className="mb-2 text-xl">
                    {job.position_name}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    {job.company?.name ?? "Company"}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex flex-wrap gap-3">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {job.company?.address?.split(",")[0] ?? "Remote"}
                </Badge>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Briefcase className="h-3 w-3" />
                  Full-time
                </Badge>
                {job.salary && (
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    <DollarSign className="h-3 w-3" />
                    Rp {job.salary.toLocaleString("id-ID")}
                  </Badge>
                )}
              </div>
              <div className="text-muted-foreground flex items-center text-sm">
                <Clock className="mr-1 h-4 w-4" />
                {getTimeAgo(job.submission_start_date)}
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
