"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

export function HeroSearchSection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      // Navigate ke jobs page dengan search query
      router.push(`/jobs?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handlePopularSearch = (tag: string) => {
    router.push(`/jobs?q=${encodeURIComponent(tag)}`);
  };

  return (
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
          <form onSubmit={handleSearch}>
            <div className="bg-card mx-auto max-w-2xl rounded-3xl p-2 shadow-xl md:rounded-full">
              <div className="flex flex-col gap-2 md:flex-row">
                <div className="relative flex-1">
                  <Search className="text-muted-foreground absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2" />
                  <Input
                    placeholder="Cari posisi atau perusahaan..."
                    className="bg-background text-foreground border-0 pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={!searchQuery.trim()}
                >
                  Cari Lowongan
                </Button>
              </div>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="text-primary-foreground/80 text-sm">Populer:</span>
            {[
              "Frontend Developer",
              "Product Manager",
              "UI/UX Designer",
              "Data Analyst",
            ].map((tag) => (
              <button
                key={tag}
                onClick={() => handlePopularSearch(tag)}
                className="cursor-pointer transition-all hover:scale-105"
              >
                <Badge
                  variant="secondary"
                  className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
                >
                  {tag}
                </Badge>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
