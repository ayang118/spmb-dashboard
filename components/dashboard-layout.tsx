"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { BarChart3, Users, FileText, Settings, Menu, X, Home, Calculator, Trophy } from "lucide-react"
import Image from "next/image"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigation = [
    { name: "Dashboard", href: "/", icon: Home, current: true },
    { name: "Data Siswa", href: "/students", icon: Users, current: false },
    { name: "Perhitungan SAW", href: "/calculation", icon: Calculator, current: false },
    { name: "Ranking", href: "/ranking", icon: Trophy, current: false },
    { name: "Laporan", href: "/reports", icon: FileText, current: false },
    { name: "Pengaturan", href: "/settings", icon: Settings, current: false },
  ]

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? "block" : "hidden"}`}>
        <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
        <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-sidebar-border backdrop-blur-sm shadow-xl">
          <div className="flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <Image src="/logo-smk.png" alt="SMK Muhammadiyah" width={40} height={40} className="rounded-lg" />
              <div>
                <h1 className="text-sm font-semibold text-gradient-primary">SPK SPMB</h1>
                <p className="text-xs text-gray-600">SMK Kesehatan</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <nav className="px-4 py-4">
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                      item.current
                        ? "btn-gradient-primary text-white shadow-lg"
                        : "text-gray-700 hover:btn-gradient-secondary hover:text-white"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-64 lg:bg-white lg:border-r lg:border-sidebar-border lg:shadow-xl">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center gap-3">
            <Image src="/logo-smk.png" alt="SMK Muhammadiyah" width={40} height={40} className="rounded-lg" />
            <div>
              <h1 className="text-sm font-semibold text-gradient-primary">SPK SPMB</h1>
              <p className="text-xs text-gray-600">SMK Kesehatan Muhammadiyah</p>
            </div>
          </div>
        </div>
        <nav className="px-6 py-4">
          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    item.current
                      ? "btn-gradient-primary text-white shadow-lg"
                      : "text-gray-700 hover:btn-gradient-secondary hover:text-white"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 items-center gap-x-4 border-b border-border bg-white/95 backdrop-blur-sm px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-4 w-4" />
          </Button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1 items-center">
              <h2 className="text-lg font-semibold text-gradient-primary">Dashboard Sistem Pendukung Keputusan SPMB</h2>
            </div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white border-none">
                <BarChart3 className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  )
}
