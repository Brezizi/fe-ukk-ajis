"use client";

import { useState, use } from "react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Users,
  Calendar,
  Briefcase,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

export default function PositionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  // Mock position data
  const position = {
    id: resolvedParams.id,
    positionName: "Senior Frontend Developer",
    capacity: 2,
    description:
      "Kami mencari Frontend Developer berpengalaman untuk bergabung dengan tim kami. Anda akan bertanggung jawab untuk mengembangkan dan memelihara aplikasi web modern menggunakan teknologi terkini.",
    submissionStartDate: "2025-01-01",
    submissionEndDate: "2025-02-28",
    status: "active",
  };

  // Mock applications data
  const applications = [
    {
      id: "1",
      society: {
        id: "1",
        name: "Budi Santoso",
        email: "budi.santoso@email.com",
        phone: "+62 812 3456 7890",
        address: "Jakarta Selatan",
        dateOfBirth: "1995-05-15",
        gender: "male",
        image: "/user-avatar.jpg",
        portfolios: [
          {
            id: "1",
            skill: "React & Next.js Development",
            description: "E-commerce platform dengan fitur lengkap",
            file: "/portfolio-1.pdf",
          },
          {
            id: "2",
            skill: "UI/UX Design",
            description: "Mobile app design untuk aplikasi fintech",
            file: "/portfolio-2.pdf",
          },
        ],
      },
      applyDate: "2025-01-05",
      status: "PENDING",
      coverLetter:
        "Saya sangat tertarik dengan posisi ini karena saya memiliki pengalaman 5 tahun dalam pengembangan frontend menggunakan React dan Next.js. Saya yakin dapat memberikan kontribusi yang signifikan untuk tim Anda.",
    },
    {
      id: "2",
      society: {
        id: "2",
        name: "Siti Nurhaliza",
        email: "siti.nur@email.com",
        phone: "+62 813 9876 5432",
        address: "Jakarta Pusat",
        dateOfBirth: "1993-08-20",
        gender: "female",
        image: "/user-avatar.jpg",
        portfolios: [
          {
            id: "3",
            skill: "Full Stack Development",
            description: "SaaS platform dengan microservices architecture",
            file: "/portfolio-3.pdf",
          },
        ],
      },
      applyDate: "2025-01-03",
      status: "ACCEPTED",
      coverLetter:
        "Dengan pengalaman saya dalam membangun aplikasi web yang scalable, saya percaya dapat membantu perusahaan mencapai tujuannya.",
    },
    {
      id: "3",
      society: {
        id: "3",
        name: "Ahmad Rizki",
        email: "ahmad.rizki@email.com",
        phone: "+62 815 1234 5678",
        address: "Bandung",
        dateOfBirth: "1996-03-10",
        gender: "male",
        image: "/user-avatar.jpg",
        portfolios: [],
      },
      applyDate: "2024-12-28",
      status: "REJECTED",
      coverLetter:
        "Saya ingin bergabung dengan tim Anda untuk mengembangkan skill saya lebih lanjut.",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return (
          <Badge
            variant="secondary"
            className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
          >
            <Clock className="mr-1 h-3 w-3" />
            Menunggu
          </Badge>
        );
      case "ACCEPTED":
        return (
          <Badge
            variant="secondary"
            className="bg-green-500/10 text-green-700 dark:text-green-400"
          >
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Diterima
          </Badge>
        );
      case "REJECTED":
        return (
          <Badge
            variant="secondary"
            className="bg-red-500/10 text-red-700 dark:text-red-400"
          >
            <XCircle className="mr-1 h-3 w-3" />
            Ditolak
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const handleAccept = async (_applicationId: string) => {
    toast.success("Pelamar Diterima", {
      description: "Pelamar telah berhasil diterima untuk posisi ini.",
    });
  };

  const handleReject = async (_applicationId: string) => {
    toast.error("Pelamar Ditolak", {
      description: "Pelamar telah ditolak untuk posisi ini.",
    });
  };

  const filteredApplications =
    selectedStatus === "all"
      ? applications
      : applications.filter((app) => app.status === selectedStatus);

  const stats = [
    {
      label: "Total Pelamar",
      value: applications.length,
      icon: Users,
      color: "text-blue-600",
    },
    {
      label: "Menunggu Review",
      value: applications.filter((a) => a.status === "PENDING").length,
      icon: Clock,
      color: "text-yellow-600",
    },
    {
      label: "Diterima",
      value: applications.filter((a) => a.status === "ACCEPTED").length,
      icon: CheckCircle2,
      color: "text-green-600",
    },
    {
      label: "Ditolak",
      value: applications.filter((a) => a.status === "REJECTED").length,
      icon: XCircle,
      color: "text-red-600",
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link href="/hrd/dashboard">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Dashboard
          </Button>
        </Link>

        {/* Position Info */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="mb-2 text-2xl">
                  {position.positionName}
                </CardTitle>
                <CardDescription className="mb-4 text-base">
                  {position.description}
                </CardDescription>
                <div className="flex flex-wrap gap-3">
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    <Briefcase className="h-3 w-3" />
                    {position.capacity} posisi
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    <Calendar className="h-3 w-3" />
                    {new Date(position.submissionStartDate).toLocaleDateString(
                      "id-ID",
                    )}{" "}
                    -{" "}
                    {new Date(position.submissionEndDate).toLocaleDateString(
                      "id-ID",
                    )}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className={
                      position.status === "active"
                        ? "bg-green-500/10 text-green-700 dark:text-green-400"
                        : "bg-gray-500/10 text-gray-700 dark:text-gray-400"
                    }
                  >
                    {position.status === "active" ? "Aktif" : "Ditutup"}
                  </Badge>
                </div>
              </div>
              <Button variant="outline">Edit Lowongan</Button>
            </div>
          </CardHeader>
        </Card>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`bg-muted rounded-lg p-3 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-foreground text-2xl font-bold">
                      {stat.value}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Applications List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Daftar Pelamar</CardTitle>
                <CardDescription>
                  Review dan kelola pelamar untuk posisi ini
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={selectedStatus === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus("all")}
                >
                  Semua
                </Button>
                <Button
                  variant={selectedStatus === "PENDING" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus("PENDING")}
                >
                  Menunggu
                </Button>
                <Button
                  variant={
                    selectedStatus === "ACCEPTED" ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setSelectedStatus("ACCEPTED")}
                >
                  Diterima
                </Button>
                <Button
                  variant={
                    selectedStatus === "REJECTED" ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setSelectedStatus("REJECTED")}
                >
                  Ditolak
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredApplications.length === 0 ? (
              <div className="py-12 text-center">
                <Users className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
                <h3 className="text-foreground mb-2 text-lg font-semibold">
                  Belum Ada Pelamar
                </h3>
                <p className="text-muted-foreground">
                  Belum ada pelamar untuk filter yang dipilih
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map((application) => (
                  <Card key={application.id} className="border-border border">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage
                            src={
                              application.society.image || "/placeholder.svg"
                            }
                            alt={application.society.name}
                          />
                          <AvatarFallback>
                            {application.society.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="mb-3 flex items-start justify-between">
                            <div>
                              <h3 className="text-foreground mb-1 text-lg font-semibold">
                                {application.society.name}
                              </h3>
                              <div className="text-muted-foreground mb-2 flex flex-wrap gap-3 text-sm">
                                <span className="flex items-center gap-1">
                                  <Mail className="h-4 w-4" />
                                  {application.society.email}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Phone className="h-4 w-4" />
                                  {application.society.phone}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-4 w-4" />
                                  {application.society.address}
                                </span>
                              </div>
                              <p className="text-muted-foreground text-sm">
                                Dilamar:{" "}
                                {new Date(
                                  application.applyDate,
                                ).toLocaleDateString("id-ID")}
                              </p>
                            </div>
                            {getStatusBadge(application.status)}
                          </div>

                          <Separator className="my-4" />

                          {/* Cover Letter */}
                          {application.coverLetter && (
                            <div className="mb-4">
                              <h4 className="text-foreground mb-2 text-sm font-semibold">
                                Cover Letter
                              </h4>
                              <p className="text-muted-foreground text-sm">
                                {application.coverLetter}
                              </p>
                            </div>
                          )}

                          {/* Portfolio */}
                          {application.society.portfolios.length > 0 && (
                            <div className="mb-4">
                              <h4 className="text-foreground mb-2 text-sm font-semibold">
                                Portfolio (
                                {application.society.portfolios.length})
                              </h4>
                              <div className="grid gap-3 md:grid-cols-2">
                                {application.society.portfolios.map(
                                  (portfolio) => (
                                    <div
                                      key={portfolio.id}
                                      className="border-border flex items-center justify-between rounded-lg border p-3"
                                    >
                                      <div className="min-w-0 flex-1">
                                        <p className="text-foreground truncate text-sm font-medium">
                                          {portfolio.skill}
                                        </p>
                                        <p className="text-muted-foreground truncate text-xs">
                                          {portfolio.description}
                                        </p>
                                      </div>
                                      <div className="ml-2 flex gap-1">
                                        <Button variant="ghost" size="sm">
                                          <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="sm">
                                          <Download className="h-4 w-4" />
                                        </Button>
                                      </div>
                                    </div>
                                  ),
                                )}
                              </div>
                            </div>
                          )}

                          {/* Actions */}
                          <div className="flex gap-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <Eye className="mr-2 h-4 w-4" />
                                  Lihat Detail
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle>Detail Pelamar</DialogTitle>
                                  <DialogDescription>
                                    Informasi lengkap tentang pelamar
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-6 py-4">
                                  <div className="flex items-center gap-4">
                                    <Avatar className="h-20 w-20">
                                      <AvatarImage
                                        src={
                                          application.society.image ||
                                          "/placeholder.svg"
                                        }
                                        alt={application.society.name}
                                      />
                                      <AvatarFallback>
                                        {application.society.name.charAt(0)}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <h3 className="text-foreground text-xl font-semibold">
                                        {application.society.name}
                                      </h3>
                                      <p className="text-muted-foreground text-sm">
                                        {application.society.gender === "male"
                                          ? "Laki-laki"
                                          : "Perempuan"}{" "}
                                        •{" "}
                                        {new Date(
                                          application.society.dateOfBirth,
                                        ).toLocaleDateString("id-ID")}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <h4 className="text-foreground font-semibold">
                                      Informasi Kontak
                                    </h4>
                                    <div className="grid gap-2">
                                      <div className="flex items-center gap-2 text-sm">
                                        <Mail className="text-muted-foreground h-4 w-4" />
                                        <span className="text-muted-foreground">
                                          {application.society.email}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-2 text-sm">
                                        <Phone className="text-muted-foreground h-4 w-4" />
                                        <span className="text-muted-foreground">
                                          {application.society.phone}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-2 text-sm">
                                        <MapPin className="text-muted-foreground h-4 w-4" />
                                        <span className="text-muted-foreground">
                                          {application.society.address}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {application.coverLetter && (
                                    <div className="space-y-3">
                                      <h4 className="text-foreground font-semibold">
                                        Cover Letter
                                      </h4>
                                      <p className="text-muted-foreground text-sm">
                                        {application.coverLetter}
                                      </p>
                                    </div>
                                  )}

                                  {application.society.portfolios.length >
                                    0 && (
                                    <div className="space-y-3">
                                      <h4 className="text-foreground font-semibold">
                                        Portfolio
                                      </h4>
                                      <div className="space-y-3">
                                        {application.society.portfolios.map(
                                          (portfolio) => (
                                            <div
                                              key={portfolio.id}
                                              className="border-border rounded-lg border p-4"
                                            >
                                              <h5 className="text-foreground mb-1 font-medium">
                                                {portfolio.skill}
                                              </h5>
                                              <p className="text-muted-foreground mb-3 text-sm">
                                                {portfolio.description}
                                              </p>
                                              <Button
                                                variant="outline"
                                                size="sm"
                                              >
                                                <Download className="mr-2 h-4 w-4" />
                                                Download
                                              </Button>
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </DialogContent>
                            </Dialog>

                            {application.status === "PENDING" && (
                              <>
                                <Button
                                  size="sm"
                                  className="bg-green-600 text-white hover:bg-green-700"
                                  onClick={() => handleAccept(application.id)}
                                >
                                  <CheckCircle2 className="mr-2 h-4 w-4" />
                                  Terima
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => handleReject(application.id)}
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Tolak
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
