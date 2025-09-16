"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react"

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
  status: "Pending" | "Diterima" | "Ditolak"
  totalScore?: number
}

export function StudentManagement() {
  const [students, setStudents] = useState<Student[]>([
    {
      id: 1,
      name: "Ahmad Fauzi",
      nisn: "1234567890",
      program: "Keperawatan",
      criteria: { nilaiUN: 85, nilaiRapor: 88, prestasi: 75, ekonomi: 60, kesehatan: 90 },
      status: "Diterima",
      totalScore: 85.6,
    },
    {
      id: 2,
      name: "Siti Nurhaliza",
      nisn: "1234567891",
      program: "Farmasi",
      criteria: { nilaiUN: 82, nilaiRapor: 85, prestasi: 80, ekonomi: 70, kesehatan: 85 },
      status: "Diterima",
      totalScore: 82.3,
    },
    {
      id: 3,
      name: "Budi Santoso",
      nisn: "1234567892",
      program: "Analis Kesehatan",
      criteria: { nilaiUN: 78, nilaiRapor: 80, prestasi: 70, ekonomi: 65, kesehatan: 88 },
      status: "Pending",
      totalScore: 78.9,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProgram, setSelectedProgram] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<Student | null>(null)

  const [newStudent, setNewStudent] = useState({
    name: "",
    nisn: "",
    program: "",
    criteria: {
      nilaiUN: 0,
      nilaiRapor: 0,
      prestasi: 0,
      ekonomi: 0,
      kesehatan: 0,
    },
  })

  const programs = ["Keperawatan", "Farmasi", "Analis Kesehatan", "Rekam Medis"]

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) || student.nisn.includes(searchTerm)
    const matchesProgram = selectedProgram === "all" || student.program === selectedProgram
    return matchesSearch && matchesProgram
  })

  const handleAddStudent = () => {
    const student: Student = {
      id: Date.now(),
      ...newStudent,
      status: "Pending",
    }
    setStudents([...students, student])
    setNewStudent({
      name: "",
      nisn: "",
      program: "",
      criteria: { nilaiUN: 0, nilaiRapor: 0, prestasi: 0, ekonomi: 0, kesehatan: 0 },
    })
    setIsAddDialogOpen(false)
  }

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student)
  }

  const handleUpdateStudent = () => {
    if (editingStudent) {
      setStudents(students.map((s) => (s.id === editingStudent.id ? editingStudent : s)))
      setEditingStudent(null)
    }
  }

  const handleDeleteStudent = (id: number) => {
    setStudents(students.filter((s) => s.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Data Siswa</h1>
          <p className="text-muted-foreground mt-2">Kelola data siswa dan kriteria penilaian untuk SPMB</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Tambah Siswa
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Siswa Baru</DialogTitle>
              <DialogDescription>Masukkan data siswa dan nilai kriteria untuk penilaian SAW</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nisn">NISN</Label>
                  <Input
                    id="nisn"
                    value={newStudent.nisn}
                    onChange={(e) => setNewStudent({ ...newStudent, nisn: e.target.value })}
                    placeholder="Masukkan NISN"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="program">Program Studi</Label>
                <Select
                  value={newStudent.program}
                  onValueChange={(value) => setNewStudent({ ...newStudent, program: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih program studi" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program) => (
                      <SelectItem key={program} value={program}>
                        {program}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-4">
                <h4 className="font-medium">Kriteria Penilaian</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nilaiUN">Nilai UN (0-100)</Label>
                    <Input
                      id="nilaiUN"
                      type="number"
                      min="0"
                      max="100"
                      value={newStudent.criteria.nilaiUN}
                      onChange={(e) =>
                        setNewStudent({
                          ...newStudent,
                          criteria: { ...newStudent.criteria, nilaiUN: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nilaiRapor">Nilai Rapor (0-100)</Label>
                    <Input
                      id="nilaiRapor"
                      type="number"
                      min="0"
                      max="100"
                      value={newStudent.criteria.nilaiRapor}
                      onChange={(e) =>
                        setNewStudent({
                          ...newStudent,
                          criteria: { ...newStudent.criteria, nilaiRapor: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="prestasi">Prestasi (0-100)</Label>
                    <Input
                      id="prestasi"
                      type="number"
                      min="0"
                      max="100"
                      value={newStudent.criteria.prestasi}
                      onChange={(e) =>
                        setNewStudent({
                          ...newStudent,
                          criteria: { ...newStudent.criteria, prestasi: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ekonomi">Kondisi Ekonomi (0-100)</Label>
                    <Input
                      id="ekonomi"
                      type="number"
                      min="0"
                      max="100"
                      value={newStudent.criteria.ekonomi}
                      onChange={(e) =>
                        setNewStudent({
                          ...newStudent,
                          criteria: { ...newStudent.criteria, ekonomi: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="kesehatan">Kondisi Kesehatan (0-100)</Label>
                    <Input
                      id="kesehatan"
                      type="number"
                      min="0"
                      max="100"
                      value={newStudent.criteria.kesehatan}
                      onChange={(e) =>
                        setNewStudent({
                          ...newStudent,
                          criteria: { ...newStudent.criteria, kesehatan: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={handleAddStudent}>Simpan</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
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
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Siswa ({filteredStudents.length})</CardTitle>
          <CardDescription>Data siswa yang telah terdaftar dalam sistem SPMB</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredStudents.map((student) => (
              <div key={student.id} className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-card-foreground">{student.name}</h3>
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
                    </div>
                    <p className="text-sm text-muted-foreground">
                      NISN: {student.nisn} • {student.program}
                    </p>
                    {student.totalScore && (
                      <p className="text-sm font-medium text-primary">Skor SAW: {student.totalScore}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEditStudent(student)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleEditStudent(student)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDeleteStudent(student.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Nilai UN</p>
                    <p className="font-medium">{student.criteria.nilaiUN}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Nilai Rapor</p>
                    <p className="font-medium">{student.criteria.nilaiRapor}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Prestasi</p>
                    <p className="font-medium">{student.criteria.prestasi}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Ekonomi</p>
                    <p className="font-medium">{student.criteria.ekonomi}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Kesehatan</p>
                    <p className="font-medium">{student.criteria.kesehatan}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      {editingStudent && (
        <Dialog open={!!editingStudent} onOpenChange={() => setEditingStudent(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Data Siswa</DialogTitle>
              <DialogDescription>Ubah data siswa dan nilai kriteria</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Nama Lengkap</Label>
                  <Input
                    id="edit-name"
                    value={editingStudent.name}
                    onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-nisn">NISN</Label>
                  <Input
                    id="edit-nisn"
                    value={editingStudent.nisn}
                    onChange={(e) => setEditingStudent({ ...editingStudent, nisn: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-program">Program Studi</Label>
                <Select
                  value={editingStudent.program}
                  onValueChange={(value) => setEditingStudent({ ...editingStudent, program: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program) => (
                      <SelectItem key={program} value={program}>
                        {program}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-4">
                <h4 className="font-medium">Kriteria Penilaian</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nilai UN</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={editingStudent.criteria.nilaiUN}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          criteria: { ...editingStudent.criteria, nilaiUN: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Nilai Rapor</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={editingStudent.criteria.nilaiRapor}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          criteria: { ...editingStudent.criteria, nilaiRapor: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Prestasi</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={editingStudent.criteria.prestasi}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          criteria: { ...editingStudent.criteria, prestasi: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Kondisi Ekonomi</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={editingStudent.criteria.ekonomi}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          criteria: { ...editingStudent.criteria, ekonomi: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Kondisi Kesehatan</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={editingStudent.criteria.kesehatan}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          criteria: { ...editingStudent.criteria, kesehatan: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditingStudent(null)}>
                Batal
              </Button>
              <Button onClick={handleUpdateStudent}>Simpan Perubahan</Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
