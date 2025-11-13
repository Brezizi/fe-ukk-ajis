import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  Building2,
  Users,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { FeaturedJobsSection } from "@/components/home/featured-jobs-section";
import { HeroSearchSection } from "@/components/home/hero-search-section";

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
      {/* Hero Section with Search */}
      <HeroSearchSection />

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
