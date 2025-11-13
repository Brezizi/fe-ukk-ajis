import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Search,
  Briefcase,
  Building2,
  Users,
  TrendingUp,
  MapPin,
  DollarSign,
} from "lucide-react";
import { FeaturedJobsSection } from "@/components/home/featured-jobs-section";

export default function HomePage() {
  const categories = [
    { name: "Teknologi", count: 1234, icon: Briefcase },
    { name: "Marketing", count: 856, icon: TrendingUp },
    { name: "Desain", count: 642, icon: Users },
    { name: "Finance", count: 523, icon: DollarSign },
  ];

  const stats = [
    { label: "Lowongan Aktif", value: "10,000+", icon: Briefcase },
    { label: "Perusahaan", value: "5,000+", icon: Building2 },
    { label: "Pencari Kerja", value: "100,000+", icon: Users },
    { label: "Sukses Diterima", value: "25,000+", icon: TrendingUp },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="text-primary bg-gradient-to-br py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-semibold text-balance md:text-7xl">
              Temukan Karir Impian Anda Bersama KarirKu
            </h1>
            <p className="text-paragraph-secondary mb-8 text-lg text-pretty md:text-xl">
              Platform pencarian kerja terpercaya yang menghubungkan talenta
              terbaik dengan perusahaan ternama di Indonesia
            </p>

            {/* Search Bar */}
            <div className="bg-card mx-auto max-w-3xl rounded-3xl p-2 shadow-xl md:rounded-full">
              <div className="flex flex-col gap-2 md:flex-row">
                <div className="relative flex-1">
                  <Search className="text-muted-foreground absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2" />
                  <Input
                    placeholder="Cari posisi atau perusahaan..."
                    className="bg-background text-foreground border-0 pl-10"
                  />
                </div>
                <div className="relative flex-1">
                  <MapPin className="text-muted-foreground absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2" />
                  <Input
                    placeholder="Lokasi"
                    className="bg-background text-foreground border-0 pl-10"
                  />
                </div>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Cari Lowongan
                </Button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="text-primary-foreground/80 text-sm">
                Populer:
              </span>
              {[
                "Frontend Developer",
                "Product Manager",
                "UI/UX Designer",
                "Data Analyst",
              ].map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="bg-primary/10 text-primary mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-foreground mb-1 text-3xl font-semibold">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-foreground mb-4 text-3xl font-semibold md:text-4xl">
              Jelajahi Kategori Pekerjaan
            </h2>
            <p className="text-muted-foreground text-lg">
              Temukan lowongan berdasarkan bidang yang Anda minati
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/jobs?category=${category.name}`}
              >
                <Card className="h-full cursor-pointer transition-shadow hover:shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="bg-primary/10 text-primary mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg">
                      <category.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-foreground mb-2 font-semibold">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {category.count} lowongan
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-foreground mb-2 text-3xl font-semibold md:text-4xl">
                Lowongan Terbaru
              </h2>
              <p className="text-muted-foreground">
                Peluang karir terbaik menunggu Anda
              </p>
            </div>
            <Link href="/jobs">
              <Button variant="outline">Lihat Semua</Button>
            </Link>
          </div>

          <FeaturedJobsSection />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-foreground mb-4 text-3xl font-semibold md:text-4xl">
              Cara Kerja KarirKu
            </h2>
            <p className="text-muted-foreground text-lg">
              Tiga langkah mudah untuk menemukan pekerjaan impian
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="bg-primary text-primary-foreground mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold">
                1
              </div>
              <h3 className="text-foreground mb-3 text-xl font-semibold">
                Buat Profil
              </h3>
              <p className="text-muted-foreground">
                Daftarkan diri Anda dan lengkapi profil dengan portfolio dan
                pengalaman kerja
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold">
                2
              </div>
              <h3 className="text-foreground mb-3 text-xl font-semibold">
                Cari & Lamar
              </h3>
              <p className="text-muted-foreground">
                Jelajahi ribuan lowongan kerja dan lamar posisi yang sesuai
                dengan keahlian Anda
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold">
                3
              </div>
              <h3 className="text-foreground mb-3 text-xl font-semibold">
                Dapatkan Pekerjaan
              </h3>
              <p className="text-muted-foreground">
                Terima tawaran dari perusahaan dan mulai karir impian Anda
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
