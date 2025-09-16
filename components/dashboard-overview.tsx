"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  UserCheck,
  UserX,
  TrendingUp,
  Calculator,
  Trophy,
  FileText,
  Clock,
  BarChart3,
  PiIcon as PieIcon,
  Activity,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import { Pie } from "recharts"

export function DashboardOverview() {
  // Sample data - in real app this would come from API
  const stats = [
    {
      title: "Total Pendaftar",
      value: "1,247",
      change: "+12%",
      changeType: "positive" as const,
      icon: Users,
    },
    {
      title: "Diterima",
      value: "324",
      change: "+8%",
      changeType: "positive" as const,
      icon: UserCheck,
    },
    {
      title: "Ditolak",
      value: "156",
      change: "-3%",
      changeType: "negative" as const,
      icon: UserX,
    },
    {
      title: "Dalam Proses",
      value: "767",
      change: "+15%",
      changeType: "positive" as const,
      icon: Clock,
    },
  ]

  const recentApplications = [
    { id: 1, name: "Ahmad Fauzi", score: 85.6, status: "Diterima", program: "Keperawatan" },
    { id: 2, name: "Siti Nurhaliza", score: 82.3, status: "Diterima", program: "Farmasi" },
    { id: 3, name: "Budi Santoso", score: 78.9, status: "Dalam Proses", program: "Analis Kesehatan" },
    { id: 4, name: "Dewi Sartika", score: 91.2, status: "Diterima", program: "Keperawatan" },
    { id: 5, name: "Rizki Pratama", score: 76.4, status: "Dalam Proses", program: "Farmasi" },
  ]

  const programData = [
    { name: "Keperawatan", applicants: 456, accepted: 356, rejected: 100, acceptanceRate: 78 },
    { name: "Farmasi", applicants: 342, accepted: 222, rejected: 120, acceptanceRate: 65 },
    { name: "Analis Kesehatan", applicants: 289, accepted: 208, rejected: 81, acceptanceRate: 72 },
    { name: "Rekam Medis", applicants: 160, accepted: 136, rejected: 24, acceptanceRate: 85 },
  ]

  const monthlyData = [
    { month: "Jan", pendaftar: 120, diterima: 95, ditolak: 25 },
    { month: "Feb", pendaftar: 150, diterima: 118, ditolak: 32 },
    { month: "Mar", pendaftar: 180, diterima: 142, ditolak: 38 },
    { month: "Apr", pendaftar: 220, diterima: 176, ditolak: 44 },
    { month: "Mei", pendaftar: 280, diterima: 224, ditolak: 56 },
    { month: "Jun", pendaftar: 297, diterima: 238, ditolak: 59 },
  ]

  const scoreDistribution = [
    { range: "90-100", count: 45, color: "#10b981" },
    { range: "80-89", count: 128, color: "#3b82f6" },
    { range: "70-79", count: 234, color: "#f59e0b" },
    { range: "60-69", count: 156, color: "#ef4444" },
    { range: "<60", count: 67, color: "#6b7280" },
  ]

  const criteriaAnalysis = [
    { criteria: "Nilai UN", average: 82.5, min: 65, max: 98 },
    { criteria: "Nilai Rapor", average: 84.2, min: 70, max: 95 },
    { criteria: "Prestasi", average: 76.8, min: 50, max: 95 },
    { criteria: "Kondisi Ekonomi", average: 68.3, min: 40, max: 90 },
    { criteria: "Kondisi Kesehatan", average: 87.1, min: 75, max: 98 },
  ]

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

  const gradientStyles = {
    primary: {
      background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)",
      color: "white",
    },
    secondary: {
      background: "linear-gradient(135deg, #0891b2 0%, #0284c7 100%)",
      color: "white",
    },
    accent: {
      background: "linear-gradient(135deg, #d97706 0%, #ea580c 100%)",
      color: "white",
    },
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gradient-primary mb-4">Dashboard SPMB</h1>
        <p className="text-gray-600 text-lg">Sistem Pendukung Keputusan Seleksi Penerimaan Mahasiswa Baru</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card
            key={stat.title}
            className="border-none shadow-lg hover:shadow-xl transition-shadow"
            style={
              index === 0
                ? gradientStyles.primary
                : index === 1
                  ? gradientStyles.secondary
                  : index === 2
                    ? gradientStyles.accent
                    : { background: "linear-gradient(145deg, #f8fafc 0%, #f1f5f9 100%)" }
            }
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium" style={{ color: index < 3 ? "white" : "#1e293b" }}>
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4" style={{ color: index < 3 ? "rgba(255,255,255,0.8)" : "#64748b" }} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" style={{ color: index < 3 ? "white" : "#1e293b" }}>
                {stat.value}
              </div>
              <p className="text-xs" style={{ color: index < 3 ? "rgba(255,255,255,0.8)" : "#64748b" }}>
                <span style={{ color: index < 3 ? "#bbf7d0" : "#16a34a" }}>{stat.change}</span> dari bulan lalu
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="programs">Program Studi</TabsTrigger>
          <TabsTrigger value="trends">Tren Bulanan</TabsTrigger>
          <TabsTrigger value="analysis">Analisis Kriteria</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Recent Applications */}
            <Card className="lg:col-span-2 bg-white border shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gradient-primary">
                  <FileText className="h-5 w-5" />
                  Pendaftar Terbaru
                </CardTitle>
                <CardDescription>Daftar pendaftar yang baru saja diproses dengan metode SAW</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentApplications.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{app.name}</h4>
                        <p className="text-sm text-gray-600">{app.program}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-semibold text-gradient-accent">{app.score}</p>
                          <p className="text-xs text-gray-500">Skor SAW</p>
                        </div>
                        <Badge
                          variant={app.status === "Diterima" ? "default" : "secondary"}
                          className={
                            app.status === "Diterima"
                              ? "bg-green-600 hover:bg-green-700 text-white border-none"
                              : "bg-gray-200 text-gray-800"
                          }
                        >
                          {app.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Score Distribution */}
            <Card className="bg-white border shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gradient-primary">
                  <PieIcon className="h-5 w-5" />
                  Distribusi Skor
                </CardTitle>
                <CardDescription>Sebaran skor SAW siswa</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={scoreDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="count"
                      >
                        {scoreDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-4">
                  {scoreDistribution.map((item, index) => (
                    <div key={item.range} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span>{item.range}</span>
                      </div>
                      <span className="font-medium">{item.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="bg-white border shadow-lg">
            <CardHeader>
              <CardTitle className="text-gradient-primary">Aksi Cepat</CardTitle>
              <CardDescription>Akses fitur utama sistem dengan cepat</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <Button className="h-20 flex-col gap-2" style={gradientStyles.primary}>
                  <Calculator className="h-6 w-6" />
                  <span>Hitung SAW</span>
                </Button>
                <Button className="h-20 flex-col gap-2" style={gradientStyles.secondary}>
                  <Trophy className="h-6 w-6" />
                  <span>Lihat Ranking</span>
                </Button>
                <Button className="h-20 flex-col gap-2" style={gradientStyles.accent}>
                  <FileText className="h-6 w-6" />
                  <span>Generate Laporan</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Programs Tab */}
        <TabsContent value="programs" className="space-y-6">
          <Card className="bg-white border shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gradient-primary">
                <BarChart3 className="h-5 w-5" />
                Statistik Program Studi
              </CardTitle>
              <CardDescription>Perbandingan jumlah pendaftar dan tingkat penerimaan per program studi</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={programData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="applicants" fill="#3b82f6" name="Pendaftar" />
                    <Bar dataKey="accepted" fill="#10b981" name="Diterima" />
                    <Bar dataKey="rejected" fill="#ef4444" name="Ditolak" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {programData.map((program) => (
                  <div key={program.name} className="p-4 border border-border rounded-lg bg-gradient-card">
                    <h3 className="font-semibold text-gradient-primary mb-2">{program.name}</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Total Pendaftar</span>
                        <span className="font-medium">{program.applicants}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Diterima</span>
                        <span className="font-medium text-green-600">{program.accepted}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Ditolak</span>
                        <span className="font-medium text-red-600">{program.rejected}</span>
                      </div>
                      <div className="pt-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Tingkat Penerimaan</span>
                          <span className="font-medium">{program.acceptanceRate}%</span>
                        </div>
                        <Progress value={program.acceptanceRate} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trends Tab */}
        <TabsContent value="trends" className="space-y-6">
          <Card className="bg-white border shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gradient-primary">
                <TrendingUp className="h-5 w-5" />
                Tren Pendaftaran Bulanan
              </CardTitle>
              <CardDescription>Grafik perkembangan pendaftaran dan penerimaan per bulan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="pendaftar"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                      name="Pendaftar"
                    />
                    <Area
                      type="monotone"
                      dataKey="diterima"
                      stackId="2"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.6}
                      name="Diterima"
                    />
                    <Area
                      type="monotone"
                      dataKey="ditolak"
                      stackId="3"
                      stroke="#ef4444"
                      fill="#ef4444"
                      fillOpacity={0.6}
                      name="Ditolak"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-6">
          <Card className="bg-white border shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gradient-primary">
                <Activity className="h-5 w-5" />
                Analisis Kriteria Penilaian
              </CardTitle>
              <CardDescription>Statistik nilai rata-rata, minimum, dan maksimum untuk setiap kriteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {criteriaAnalysis.map((criteria, index) => (
                  <div key={criteria.criteria} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium text-gradient-primary">{criteria.criteria}</h3>
                      <span className="text-sm text-gray-600">Rata-rata: {criteria.average}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center p-3 rounded-lg" style={gradientStyles.primary}>
                        <p className="font-semibold">{criteria.average}</p>
                        <p>Rata-rata</p>
                      </div>
                      <div className="text-center p-3 rounded-lg" style={gradientStyles.secondary}>
                        <p className="font-semibold">{criteria.max}</p>
                        <p>Maksimum</p>
                      </div>
                      <div className="text-center p-3 rounded-lg" style={gradientStyles.accent}>
                        <p className="font-semibold">{criteria.min}</p>
                        <p>Minimum</p>
                      </div>
                    </div>
                    <Progress value={(criteria.average / 100) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
