"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Briefcase } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await login(loginForm.email, loginForm.password);

      // Check if response has data and user
      if (!response.data?.user) {
        throw new Error("Login failed: Invalid response from server");
      }

      // Get user from response - now TypeScript knows it's not undefined
      const loggedInUser = response.data.user;

      toast.success("Login Berhasil!", {
        description: `Selamat datang kembali, ${loggedInUser.name}!`,
      });

      // Redirect based on role
      if (loggedInUser.role === "Society") {
        router.push("/society/dashboard");
      } else if (loggedInUser.role === "HRD") {
        router.push("/hrd/dashboard");
      } else {
        router.push("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Login Gagal", {
        description:
          error instanceof Error ? error.message : "Email atau password salah",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="justify-x-around flex min-h-screen flex-col items-center bg-gradient-to-br p-4 xl:flex-row xl:justify-evenly">
      <div className="mb-6 flex items-center">
        <Image src={"/2.png"} alt="Asset #2" width={720} height={720} />
      </div>
      <div className="w-full max-w-md">
        <div>
          <CardHeader>
            <CardTitle className="text-3xl xl:text-4xl">
              Selamat Datang Kembali di Brezizi
            </CardTitle>
            <CardDescription className="mb-8">
              Masukkan email dan password Anda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="nama@example.com"
                  value={loginForm.email}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, email: e.target.value })
                  }
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                  required
                  disabled={isLoading}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Memproses..." : "Masuk"}
              </Button>
            </form>

            <div className="mt-4 text-start text-sm">
              <span className="text-muted-foreground">Belum punya akun? </span>
              <Link
                href="/auth/register"
                className="text-primary font-medium hover:underline"
              >
                Daftar Sekarang
              </Link>
            </div>
          </CardContent>
        </div>
      </div>
    </div>
  );
}
