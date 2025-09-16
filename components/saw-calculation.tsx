"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Settings, Play, RotateCcw, Info } from "lucide-react"

interface Criteria {
  nilaiUN: number
  nilaiRapor: number
  prestasi: number
  ekonomi: number
  kesehatan: number
}

interface Student {
  id: number
  name: string
  nisn: string
  program: string
  criteria: Criteria
  normalizedScores?: Criteria
  finalScore?: number
  rank?: number
}

interface Weights {
  nilaiUN: number
  nilaiRapor: number
  prestasi: number
  ekonomi: number
  kesehatan: number
}

export function SAWCalculation() {
  const [students] = useState<Student[]>([
    {
      id: 1,
      name: "Ahmad Fauzi",
      nisn: "1234567890",
      program: "Keperawatan",
      criteria: { nilaiUN: 85, nilaiRapor: 88, prestasi: 75, ekonomi: 60, kesehatan: 90 },
    },
    {
      id: 2,
      name: "Siti Nurhaliza",
      nisn: "1234567891",
      program: "Farmasi",
      criteria: { nilaiUN: 82, nilaiRapor: 85, prestasi: 80, ekonomi: 70, kesehatan: 85 },
    },
    {
      id: 3,
      name: "Budi Santoso",
      nisn: "1234567892",
      program: "Analis Kesehatan",
      criteria: { nilaiUN: 78, nilaiRapor: 80, prestasi: 70, ekonomi: 65, kesehatan: 88 },
    },
    {
      id: 4,
      name: "Dewi Sartika",
      nisn: "1234567893",
      program: "Keperawatan",
      criteria: { nilaiUN: 91, nilaiRapor: 89, prestasi: 85, ekonomi: 55, kesehatan: 92 },
    },
    {
      id: 5,
      name: "Rizki Pratama",
      nisn: "1234567894",
      program: "Farmasi",
      criteria: { nilaiUN: 76, nilaiRapor: 78, prestasi: 65, ekonomi: 75, kesehatan: 80 },
    },
  ])

  const [weights, setWeights] = useState<Weights>({
    nilaiUN: 0.25,
    nilaiRapor: 0.2,
    prestasi: 0.15,
    ekonomi: 0.2,
    kesehatan: 0.2,
  })

  const [calculatedStudents, setCalculatedStudents] = useState<Student[]>([])
  const [isCalculating, setIsCalculating] = useState(false)
  const [calculationStep, setCalculationStep] = useState(0)

  const criteriaLabels = {
    nilaiUN: "Nilai UN",
    nilaiRapor: "Nilai Rapor",
    prestasi: "Prestasi",
    ekonomi: "Kondisi Ekonomi",
    kesehatan: "Kondisi Kesehatan",
  }

  const criteriaTypes = {
    nilaiUN: "benefit", // Higher is better
    nilaiRapor: "benefit",
    prestasi: "benefit",
    ekonomi: "cost", // Lower is better (lower economic status needs more help)
    kesehatan: "benefit",
  }

  const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0)

  const normalizeMatrix = (students: Student[]) => {
    const normalized: Student[] = []

    // Find max and min values for each criteria
    const maxValues: Criteria = {
      nilaiUN: Math.max(...students.map((s) => s.criteria.nilaiUN)),
      nilaiRapor: Math.max(...students.map((s) => s.criteria.nilaiRapor)),
      prestasi: Math.max(...students.map((s) => s.criteria.prestasi)),
      ekonomi: Math.max(...students.map((s) => s.criteria.ekonomi)),
      kesehatan: Math.max(...students.map((s) => s.criteria.kesehatan)),
    }

    const minValues: Criteria = {
      nilaiUN: Math.min(...students.map((s) => s.criteria.nilaiUN)),
      nilaiRapor: Math.min(...students.map((s) => s.criteria.nilaiRapor)),
      prestasi: Math.min(...students.map((s) => s.criteria.prestasi)),
      ekonomi: Math.min(...students.map((s) => s.criteria.ekonomi)),
      kesehatan: Math.min(...students.map((s) => s.criteria.kesehatan)),
    }

    students.forEach((student) => {
      const normalizedScores: Criteria = {
        nilaiUN: student.criteria.nilaiUN / maxValues.nilaiUN,
        nilaiRapor: student.criteria.nilaiRapor / maxValues.nilaiRapor,
        prestasi: student.criteria.prestasi / maxValues.prestasi,
        ekonomi: minValues.ekonomi / student.criteria.ekonomi, // Cost criteria - inverse
        kesehatan: student.criteria.kesehatan / maxValues.kesehatan,
      }

      const finalScore =
        normalizedScores.nilaiUN * weights.nilaiUN +
        normalizedScores.nilaiRapor * weights.nilaiRapor +
        normalizedScores.prestasi * weights.prestasi +
        normalizedScores.ekonomi * weights.ekonomi +
        normalizedScores.kesehatan * weights.kesehatan

      normalized.push({
        ...student,
        normalizedScores,
        finalScore: Math.round(finalScore * 1000) / 10, // Convert to percentage with 1 decimal
      })
    })

    // Sort by final score and assign ranks
    normalized.sort((a, b) => (b.finalScore || 0) - (a.finalScore || 0))
    normalized.forEach((student, index) => {
      student.rank = index + 1
    })

    return normalized
  }

  const handleCalculate = async () => {
    setIsCalculating(true)
    setCalculationStep(0)

    // Simulate calculation steps
    const steps = [
      "Memuat data siswa...",
      "Menormalisasi matriks keputusan...",
      "Menerapkan bobot kriteria...",
      "Menghitung skor akhir...",
      "Mengurutkan hasil...",
    ]

    for (let i = 0; i < steps.length; i++) {
      setCalculationStep(i + 1)
      await new Promise((resolve) => setTimeout(resolve, 800))
    }

    const results = normalizeMatrix(students)
    setCalculatedStudents(results)
    setIsCalculating(false)
  }

  const handleReset = () => {
    setCalculatedStudents([])
    setCalculationStep(0)
  }

  const handleWeightChange = (criteria: keyof Weights, value: number) => {
    setWeights((prev) => ({
      ...prev,
      [criteria]: value,
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Perhitungan SAW</h1>
        <p className="text-muted-foreground mt-2">Simple Additive Weighting untuk Seleksi Penerimaan Mahasiswa Baru</p>
      </div>

      <Tabs defaultValue="weights" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="weights">Pengaturan Bobot</TabsTrigger>
          <TabsTrigger value="calculation">Perhitungan</TabsTrigger>
          <TabsTrigger value="results">Hasil</TabsTrigger>
        </TabsList>

        {/* Weights Configuration */}
        <TabsContent value="weights" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Konfigurasi Bobot Kriteria
              </CardTitle>
              <CardDescription>Atur bobot untuk setiap kriteria penilaian. Total bobot harus = 1.0</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {Object.entries(weights).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label htmlFor={key}>{criteriaLabels[key as keyof Criteria]}</Label>
                      <Badge variant={criteriaTypes[key as keyof Criteria] === "benefit" ? "default" : "secondary"}>
                        {criteriaTypes[key as keyof Criteria] === "benefit" ? "Benefit" : "Cost"}
                      </Badge>
                    </div>
                    <Input
                      id={key}
                      type="number"
                      min="0"
                      max="1"
                      step="0.01"
                      value={value}
                      onChange={(e) => handleWeightChange(key as keyof Weights, Number(e.target.value))}
                    />
                    <Progress value={value * 100} className="h-2" />
                  </div>
                ))}
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Bobot:</span>
                  <span className={`font-bold ${Math.abs(totalWeight - 1) < 0.01 ? "text-green-600" : "text-red-600"}`}>
                    {totalWeight.toFixed(2)}
                  </span>
                </div>
                {Math.abs(totalWeight - 1) >= 0.01 && (
                  <p className="text-sm text-red-600 mt-2">
                    ⚠️ Total bobot harus sama dengan 1.0 untuk perhitungan yang akurat
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Penjelasan Kriteria</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-medium text-green-700">Kriteria Benefit (Semakin tinggi semakin baik)</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Nilai UN: Nilai Ujian Nasional</li>
                    <li>• Nilai Rapor: Rata-rata nilai rapor</li>
                    <li>• Prestasi: Prestasi akademik/non-akademik</li>
                    <li>• Kondisi Kesehatan: Status kesehatan siswa</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium text-blue-700">Kriteria Cost (Semakin rendah semakin baik)</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Kondisi Ekonomi: Status ekonomi keluarga</li>
                    <li className="text-xs italic"> (Nilai rendah = ekonomi kurang mampu = prioritas lebih tinggi)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Calculation Process */}
        <TabsContent value="calculation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Proses Perhitungan SAW
              </CardTitle>
              <CardDescription>Jalankan perhitungan SAW untuk mendapatkan ranking siswa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <Button
                  onClick={handleCalculate}
                  disabled={isCalculating || Math.abs(totalWeight - 1) >= 0.01}
                  className="flex items-center gap-2"
                >
                  <Play className="h-4 w-4" />
                  {isCalculating ? "Menghitung..." : "Mulai Perhitungan"}
                </Button>
                <Button variant="outline" onClick={handleReset} disabled={isCalculating}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>

              {isCalculating && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress Perhitungan</span>
                      <span>{calculationStep}/5</span>
                    </div>
                    <Progress value={(calculationStep / 5) * 100} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {calculationStep === 1 && "Memuat data siswa..."}
                    {calculationStep === 2 && "Menormalisasi matriks keputusan..."}
                    {calculationStep === 3 && "Menerapkan bobot kriteria..."}
                    {calculationStep === 4 && "Menghitung skor akhir..."}
                    {calculationStep === 5 && "Mengurutkan hasil..."}
                  </p>
                </div>
              )}

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="space-y-2">
                    <h4 className="font-medium text-blue-900">Langkah Perhitungan SAW:</h4>
                    <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                      <li>Normalisasi matriks keputusan</li>
                      <li>Perkalian matriks ternormalisasi dengan bobot</li>
                      <li>Penjumlahan hasil perkalian untuk setiap alternatif</li>
                      <li>Perangkingan berdasarkan nilai tertinggi</li>
                    </ol>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Results */}
        <TabsContent value="results" className="space-y-6">
          {calculatedStudents.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>Hasil Perhitungan SAW</CardTitle>
                <CardDescription>Ranking siswa berdasarkan metode Simple Additive Weighting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {calculatedStudents.map((student, index) => (
                    <div key={student.id} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              index === 0
                                ? "bg-yellow-100 text-yellow-800"
                                : index === 1
                                  ? "bg-gray-100 text-gray-800"
                                  : index === 2
                                    ? "bg-orange-100 text-orange-800"
                                    : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {student.rank}
                          </div>
                          <div>
                            <h3 className="font-semibold text-card-foreground">{student.name}</h3>
                            <p className="text-sm text-muted-foreground">{student.program}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{student.finalScore}%</p>
                          <p className="text-xs text-muted-foreground">Skor Akhir</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-5 gap-4 text-sm">
                        {Object.entries(student.criteria).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <p className="text-muted-foreground text-xs">{criteriaLabels[key as keyof Criteria]}</p>
                            <p className="font-medium">{value}</p>
                            <p className="text-xs text-blue-600">
                              {((student.normalizedScores?.[key as keyof Criteria] || 0) * 100).toFixed(1)}%
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Calculator className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-card-foreground mb-2">Belum Ada Hasil Perhitungan</h3>
                <p className="text-muted-foreground mb-4">
                  Silakan lakukan perhitungan SAW terlebih dahulu pada tab "Perhitungan"
                </p>
                <Button variant="outline">Kembali ke Perhitungan</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
