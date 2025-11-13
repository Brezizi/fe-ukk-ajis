import Link from "next/link";
import {
  Briefcase,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";
import Image from "next/image";

export function Footer() {
  const footerLinks = {
    "Untuk Pencari Kerja": [
      { label: "Cari Lowongan", href: "/jobs" },
      { label: "Perusahaan", href: "/companies" },
      { label: "Dashboard", href: "/society/dashboard" },
      { label: "Tips Karir", href: "/tips" },
    ],
    "Untuk Perusahaan": [
      { label: "Pasang Lowongan", href: "/hrd/post-job" },
      { label: "Dashboard HRD", href: "/hrd/dashboard" },
      { label: "Paket Layanan", href: "/pricing" },
      { label: "Hubungi Kami", href: "/contact" },
    ],
    "Tentang Kami": [
      { label: "Tentang KarirKu", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Karir", href: "/careers" },
      { label: "Press", href: "/press" },
    ],
    Bantuan: [
      { label: "FAQ", href: "/faq" },
      { label: "Syarat & Ketentuan", href: "/terms" },
      { label: "Kebijakan Privasi", href: "/privacy" },
      { label: "Kontak", href: "/contact" },
    ],
  };

  return (
    <footer className="bg-card border-border mt-20 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-6 flex items-center gap-2">
              <Image
                src={"/logo/Brezizi.png"}
                alt="brezizi logo"
                width={128}
                height={128}
              />
            </Link>
            <div className="flex gap-3">
              <Link
                href="#"
                className="bg-muted hover:bg-primary hover:text-primary-foreground flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="bg-muted hover:bg-primary hover:text-primary-foreground flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="bg-muted hover:bg-primary hover:text-primary-foreground flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="bg-muted hover:bg-primary hover:text-primary-foreground flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-foreground mb-4 font-semibold">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-border mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
          <p className="text-muted-foreground text-sm">
            © 2025 KarirKu. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/terms"
              className="text-muted-foreground hover:text-primary text-sm transition-colors"
            >
              Syarat & Ketentuan
            </Link>
            <Link
              href="/privacy"
              className="text-muted-foreground hover:text-primary text-sm transition-colors"
            >
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
