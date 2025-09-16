"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Medal, Award, Search, Download, Users, Star, Crown, Target } from "lucide-react"

interface Student {
  id: number
  name: string
  nisn: string
  program: string
  criteria: {
    nilaiUN: number
    nilaiRapor: number
    prestasi: number
    ekonomi: number
    kesehatan: number
  }
  finalScore: number
  rank: number
  status: "Diterima" | "Ditolak" | "Pending"
  recommendation: "Sangat Direkomendasikan" | "Direkomendasikan" | "Cukup" | "Kurang"
}

export function StudentRanking() {
  const [students] = useState<Student[]>([
    {
      id: 1,
      name: "Dewi Sartika",
      nisn: "1234567893",
      program: "Keperawatan",
      criteria: { nilaiUN: 91, nilaiRapor: 89, prestasi: 85, ekonomi: 55, kesehatan: 92 },
      finalScore: 91.2,
      rank: 1,
      status: "Diterima",
      recommendation: "Sangat Direkomendasikan",
    },
    {
      id: 2,
      name: "Ahmad Fauzi",
      nisn: "1234567890",
      program: "Keperawatan",
      criteria: { nilaiUN: 85, nilaiRapor: 88, prestasi: 75, ekonomi: 60, kesehatan: 90 },
      finalScore: 85.6,
      rank: 2,
      status: "Diterima",
      recommendation: "Sangat Direkomendasikan",
    },
    {
      id: 3,
      name: "Siti Nurhaliza",
      nisn: "1234567891",
      program: "Farmasi",
      criteria: { nilaiUN: 82, nilaiRapor: 85, prestasi: 80, ekonomi: 70, kesehatan: 85 },
      finalScore: 82.3,
      rank: 3,
      status: "Diterima",
      recommendation: "Direkomendasikan",
    },
    {
      id: 4,
      name: "Budi Santoso",
      nisn: "1234567892",
      program: "Analis Kesehatan",
      criteria: { nilaiUN: 78, nilaiRapor: 80, prestasi: 70, ekonomi: 65, kesehatan: 88 },
      finalScore: 78.9,
      rank: 4,
      status: "Pending",
      recommendation: "Direkomendasikan",
    },
    {
      id: 5,
      name: "Rizki Pratama",
      nisn: "1234567894",
      program: "Farmasi",
      criteria: { nilaiUN: 76, nilaiRapor: 78, prestasi: 65, ekonomi: 75, kesehatan: 80 },
      finalScore: 76.4,
      rank: 5,
      status: "Pending",
      recommendation: "Cukup",
    },
    {
      id: 6,
      name: "Maya Sari",
      nisn: "1234567895",
      program: "Rekam Medis",
      criteria: { nilaiUN: 74, nilaiRapor: 76, prestasi: 60, ekonomi: 80, kesehatan: 82 },
      finalScore: 74.8,
      rank: 6,
      status: "Pending",
      recommendation: "Cukup",
    },
    {
      id: 7,
      name: "Andi Wijaya",
      nisn: "1234567896",
      program: "Keperawatan",
      criteria: { nilaiUN: 72, nilaiRapor: 74, prestasi: 55, ekonomi: 85, kesehatan: 78 },
      finalScore: 72.1,
      rank: 7,
      status: "Ditolak",
      recommendation: "Kurang",
    },
    {
      id: 8,
      name: "Lina Marlina",
      nisn: "1234567897",
      program: "Farmasi",
      criteria: { nilaiUN: 70, nilaiRapor: 72, prestasi: 50, ekonomi: 90, kesehatan: 75 },
      finalScore: 69.5,
      rank: 8,
      status: "Ditolak",
      recommendation: "Kurang",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProgram, setSelectedProgram] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [sortBy, setSortBy] = useState("rank")

  const programs = ["Keperawatan", "Farmasi", "Analis Kesehatan", "Rekam Medis"]

  const filteredStudents = students
    .filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) || student.nisn.includes(searchTerm)
      const matchesProgram = selectedProgram === "all" || student.program === selectedProgram
      const matchesStatus = selectedStatus === "all" || student.status === selectedStatus
      return matchesSearch && matchesProgram && matchesStatus
    })
    .sort((a, b) => {
      if (sortBy === "rank") return a.rank - b.rank
      if (sortBy === "score") return b.finalScore - a.finalScore
      if (sortBy === "name") return a.name.localeCompare(b.name)
      return 0
    })

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Award className="h-5 w-5 text-orange-500" />
    return <Trophy className="h-4 w-4 text-muted-foreground" />
  }

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    if (rank === 2) return "bg-gray-100 text-gray-800 border-gray-200"
    if (rank === 3) return "bg-orange-100 text-orange-800 border-orange-200"
    if (rank <= 10) return "bg-blue-100 text-blue-800 border-blue-200"
    return "bg-slate-100 text-slate-800 border-slate-200"
  }

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case "Sangat Direkomendasikan":
        return "bg-green-100 text-green-800"
      case "Direkomendasikan":
        return "bg-blue-100 text-blue-800"
      case "Cukup":
        return "bg-yellow-100 text-yellow-800"
      case "Kurang":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const topPerformers = students.slice(0, 3)
  const acceptedCount = students.filter((s) => s.status === "Diterima").length
  const pendingCount = students.filter((s) => s.status === "Pending").length
  const rejectedCount = students.filter((s) => s.status === "Ditolak").length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Ranking Siswa</h1>
          <p className="text-muted-foreground mt-2">Peringkat siswa berdasarkan hasil perhitungan metode SAW</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Ranking
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Siswa</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
            <p className="text-xs text-muted-foreground">Telah diranking</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Diterima</CardTitle>
            <Target className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{acceptedCount}</div>
            <p className="text-xs text-muted-foreground">Siswa diterima</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
            <p className="text-xs text-muted-foreground">Menunggu keputusan</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ditolak</CardTitle>
            <Trophy className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
            <p className="text-xs text-muted-foreground">Siswa ditolak</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="ranking" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="ranking">Daftar Ranking</TabsTrigger>
          <TabsTrigger value="top-performers">Top Performers</TabsTrigger>
        </TabsList>

        {/* Ranking List */}
        <TabsContent value="ranking" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Cari berdasarkan nama atau NISN..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedProgram} onValueChange={setSelectedProgram}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter program" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Program</SelectItem>
                    {programs.map((program) => (
                      <SelectItem key={program} value={program}>
                        {program}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Status</SelectItem>
                    <SelectItem value="Diterima">Diterima</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Ditolak">Ditolak</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Urutkan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rank">Ranking</SelectItem>
                    <SelectItem value="score">Skor</SelectItem>
                    <SelectItem value="name">Nama</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Ranking Table */}
          <Card>
            <CardHeader>
              <CardTitle>Daftar Ranking ({filteredStudents.length})</CardTitle>
              <CardDescription>Peringkat siswa berdasarkan skor SAW dari tertinggi ke terendah</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredStudents.map((student) => (
                  <div
                    key={student.id}
                    className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          {getRankIcon(student.rank)}
                          <Badge className={`${getRankBadgeColor(student.rank)} font-bold`}>#{student.rank}</Badge>
                        </div>
                        <div>
                          <h3 className="font-semibold text-card-foreground">{student.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            NISN: {student.nisn} • {student.program}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{student.finalScore}%</p>
                          <p className="text-xs text-muted-foreground">Skor SAW</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Badge
                            variant={
                              student.status === "Diterima"
                                ? "default"
                                : student.status === "Ditolak"
                                  ? "destructive"
                                  : "secondary"
                            }
                            className={student.status === "Diterima" ? "bg-green-100 text-green-800" : ""}
                          >
                            {student.status}
                          </Badge>
                          <Badge variant="outline" className={getRecommendationColor(student.recommendation)}>
                            {student.recommendation}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-5 gap-4 text-sm">
                      <div className="text-center">
                        <p className="text-muted-foreground">Nilai UN</p>
                        <p className="font-medium">{student.criteria.nilaiUN}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Nilai Rapor</p>
                        <p className="font-medium">{student.criteria.nilaiRapor}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Prestasi</p>
                        <p className="font-medium">{student.criteria.prestasi}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Ekonomi</p>
                        <p className="font-medium">{student.criteria.ekonomi}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Kesehatan</p>
                        <p className="font-medium">{student.criteria.kesehatan}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Top Performers */}
        <TabsContent value="top-performers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                Top 3 Performers
              </CardTitle>
              <CardDescription>Siswa dengan skor SAW tertinggi</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                {topPerformers.map((student, index) => (
                  <div
                    key={student.id}
                    className={`relative p-6 rounded-lg border-2 ${
                      index === 0
                        ? "border-yellow-200 bg-yellow-50"
                        : index === 1
                          ? "border-gray-200 bg-gray-50"
                          : "border-orange-200 bg-orange-50"
                    }`}
                  >
                    <div className="text-center">
                      <div className="flex justify-center mb-4">{getRankIcon(student.rank)}</div>
                      <h3 className="font-bold text-lg text-card-foreground">{student.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{student.program}</p>
                      <div
                        className={`text-3xl font-bold mb-2 ${
                          index === 0 ? "text-yellow-600" : index === 1 ? "text-gray-600" : "text-orange-600"
                        }`}
                      >
                        {student.finalScore}%
                      </div>
                      <Badge className={getRecommendationColor(student.recommendation)}>{student.recommendation}</Badge>
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Nilai UN</span>
                        <span className="font-medium">{student.criteria.nilaiUN}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Nilai Rapor</span>
                        <span className="font-medium">{student.criteria.nilaiRapor}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Prestasi</span>
                        <span className="font-medium">{student.criteria.prestasi}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Ekonomi</span>
                        <span className="font-medium">{student.criteria.ekonomi}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Kesehatan</span>
                        <span className="font-medium">{student.criteria.kesehatan}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Program-wise Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performer per Program Studi</CardTitle>
              <CardDescription>Siswa terbaik dari setiap program studi</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {programs.map((program) => {
                  const topInProgram = students
                    .filter((s) => s.program === program)
                    .sort((a, b) => b.finalScore - a.finalScore)[0]

                  if (!topInProgram) return null

                  return (
                    <div key={program} className="p-4 border border-border rounded-lg">
                      <h3 className="font-semibold text-card-foreground mb-2">{program}</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{topInProgram.name}</p>
                          <p className="text-sm text-muted-foreground">Rank #{topInProgram.rank}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-primary">{topInProgram.finalScore}%</p>
                          <Badge className={getRecommendationColor(topInProgram.recommendation)}>
                            {topInProgram.recommendation}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
