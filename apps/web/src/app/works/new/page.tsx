"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  ArrowLeft, 
  Music, 
  UserPlus, 
  Globe, 
  Calendar,
  Tag,
  Upload,
  Save
} from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useWorks } from "@/lib/works"
import { generateId } from "@/lib/utils"
import Link from "next/link"

export default function NewWorkPage() {
  const router = useRouter()
  const { addWork } = useWorks()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [workData, setWorkData] = useState({
    title: '',
    iswc: '',
    alternativeTitles: [] as string[],
    genres: [] as string[],
    territories: [] as string[],
    releaseDate: '',
    duration: '',
    recordingLabel: '',
    publisher: '',
    newGenre: '',
    newTerritory: '',
    newAltTitle: ''
  })

  const [contributors, setContributors] = useState([
    { id: 'c1', name: '', role: 'writer' as const, share: 0, email: '' }
  ])

  const genres = ['Pop', 'Rock', 'Electronic', 'Hip Hop', 'R&B', 'Jazz', 'Classical', 'Indie', 'Alternative', 'Folk']
  const territories = ['SE', 'NO', 'DK', 'FI', 'US', 'UK', 'DE', 'FR', 'ES', 'IT', 'JP', 'Global']

  const handleAddContributor = () => {
    setContributors([
      ...contributors,
      { id: `c${Date.now()}`, name: '', role: 'writer', share: 0, email: '' }
    ])
  }

  const handleUpdateContributor = (id: string, field: string, value: any) => {
    setContributors(contributors.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ))
  }

  const handleRemoveContributor = (id: string) => {
    if (contributors.length > 1) {
      setContributors(contributors.filter(c => c.id !== id))
    }
  }

  const handleAddGenre = () => {
    if (workData.newGenre.trim() && !workData.genres.includes(workData.newGenre.trim())) {
      setWorkData({
        ...workData,
        genres: [...workData.genres, workData.newGenre.trim()],
        newGenre: ''
      })
    }
  }

  const handleRemoveGenre = (genre: string) => {
    setWorkData({
      ...workData,
      genres: workData.genres.filter(g => g !== genre)
    })
  }

  const handleAddTerritory = () => {
    if (workData.newTerritory.trim() && !workData.territories.includes(workData.newTerritory.trim())) {
      setWorkData({
        ...workData,
        territories: [...workData.territories, workData.newTerritory.trim()],
        newTerritory: ''
      })
    }
  }

  const handleRemoveTerritory = (territory: string) => {
    setWorkData({
      ...workData,
      territories: workData.territories.filter(t => t !== territory)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Calculate total share
    const totalShare = contributors.reduce((sum, c) => sum + c.share, 0)
    
    if (totalShare !== 100) {
      alert(`Total share must be 100%. Currently: ${totalShare}%`)
      setIsSubmitting(false)
      return
    }

    // Create new work object
    const newWork = {
      id: `work_${generateId()}`,
      title: workData.title,
      iswc: workData.iswc || undefined,
      alternativeTitles: workData.alternativeTitles,
      contributors: contributors.map(c => ({
        ...c,
        status: 'pending' as const,
        ipiNumber: undefined
      })),
      genres: workData.genres,
      territories: workData.territories,
      releaseDate: workData.releaseDate || undefined,
      duration: workData.duration ? parseInt(workData.duration) * 60 : undefined,
      recordingLabel: workData.recordingLabel || undefined,
      publisher: workData.publisher || undefined,
      performingRights: { stim: true },
      earnings: {
        total: 0,
        byTerritory: {},
        bySource: {},
        lastUpdated: new Date().toISOString().split('T')[0]
      },
      status: 'active' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    try {
      const created = await addWork(newWork)
      router.push(`/works/${created.id}`)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Could not save the work.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container max-w-4xl mx-auto py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="sm">
            <Link href="/works">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Add New Work</h1>
            <p className="text-muted-foreground">
              Register a new musical work and set up royalty splits
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music className="h-5 w-5" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Work Title *</Label>
                <Input
                  id="title"
                  placeholder="Midnight Dreams"
                  value={workData.title}
                  onChange={(e) => setWorkData({ ...workData, title: e.target.value })}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="iswc">ISWC (Optional)</Label>
                <Input
                  id="iswc"
                  placeholder="T-345.246.789-1"
                  value={workData.iswc}
                  onChange={(e) => setWorkData({ ...workData, iswc: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="releaseDate">Release Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="releaseDate"
                    type="date"
                    className="pl-10"
                    value={workData.releaseDate}
                    onChange={(e) => setWorkData({ ...workData, releaseDate: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  placeholder="3:30"
                  value={workData.duration}
                  onChange={(e) => setWorkData({ ...workData, duration: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="recordingLabel">Recording Label</Label>
                <Input
                  id="recordingLabel"
                  placeholder="Nordic Records"
                  value={workData.recordingLabel}
                  onChange={(e) => setWorkData({ ...workData, recordingLabel: e.target.value })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="publisher">Publisher</Label>
                <Input
                  id="publisher"
                  placeholder="Scandinavian Publishing"
                  value={workData.publisher}
                  onChange={(e) => setWorkData({ ...workData, publisher: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Genres */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag className="h-5 w-5" />
              Genres
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {workData.genres.map((genre) => (
                <div
                  key={genre}
                  className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  {genre}
                  <button
                    type="button"
                    onClick={() => handleRemoveGenre(genre)}
                    className="hover:text-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Input
                placeholder="Add a genre"
                value={workData.newGenre}
                onChange={(e) => setWorkData({ ...workData, newGenre: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddGenre())}
              />
              <Button type="button" variant="outline" onClick={handleAddGenre}>
                Add
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => {
                    if (!workData.genres.includes(genre)) {
                      setWorkData({ ...workData, genres: [...workData.genres, genre] })
                    }
                  }}
                  className={`px-3 py-1 rounded-full text-sm border ${
                    workData.genres.includes(genre)
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'hover:bg-accent'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Territories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Territories
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {workData.territories.map((territory) => (
                <div
                  key={territory}
                  className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                >
                  {territory}
                  <button
                    type="button"
                    onClick={() => handleRemoveTerritory(territory)}
                    className="hover:text-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Input
                placeholder="Add a territory code (e.g., US)"
                value={workData.newTerritory}
                onChange={(e) => setWorkData({ ...workData, newTerritory: e.target.value.toUpperCase() })}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTerritory())}
                maxLength={2}
              />
              <Button type="button" variant="outline" onClick={handleAddTerritory}>
                Add
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {territories.map((territory) => (
                <button
                  key={territory}
                  type="button"
                  onClick={() => {
                    if (!workData.territories.includes(territory)) {
                      setWorkData({ ...workData, territories: [...workData.territories, territory] })
                    }
                  }}
                  className={`px-3 py-1 rounded-full text-sm border ${
                    workData.territories.includes(territory)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'hover:bg-accent'
                  }`}
                >
                  {territory}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contributors & Splits */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              Contributors & Splits
            </CardTitle>
            <div className="text-sm text-muted-foreground">
              Total Share: {contributors.reduce((sum, c) => sum + c.share, 0)}%
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {contributors.map((contributor, index) => (
              <div key={contributor.id} className="p-4 border rounded-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Contributor {index + 1}</h4>
                  {contributors.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveContributor(contributor.id)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Name</Label>
                    <Input
                      placeholder="John Doe"
                      value={contributor.name}
                      onChange={(e) => handleUpdateContributor(contributor.id, 'name', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Select
                      value={contributor.role}
                      onValueChange={(value) => handleUpdateContributor(contributor.id, 'role', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="writer">Writer</SelectItem>
                        <SelectItem value="composer">Composer</SelectItem>
                        <SelectItem value="producer">Producer</SelectItem>
                        <SelectItem value="performer">Performer</SelectItem>
                        <SelectItem value="publisher">Publisher</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Share (%)</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      placeholder="25"
                      value={contributor.share}
                      onChange={(e) => handleUpdateContributor(contributor.id, 'share', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Email (Optional)</Label>
                  <Input
                    type="email"
                    placeholder="contributor@example.com"
                    value={contributor.email}
                    onChange={(e) => handleUpdateContributor(contributor.id, 'email', e.target.value)}
                  />
                </div>
              </div>
            ))}
            
            <Button type="button" variant="outline" onClick={handleAddContributor}>
              <UserPlus className="h-4 w-4 mr-2" />
              Add Contributor
            </Button>
          </CardContent>
        </Card>

        {/* Submit Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <Button type="button" variant="outline" asChild>
            <Link href="/works">
              Cancel
            </Link>
          </Button>
          
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating Work...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Create Work
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
