import { useState } from "react"

export type Contributor = {
  id: string
  name: string
  role: 'writer' | 'composer' | 'producer' | 'performer' | 'publisher'
  share: number
  email?: string
  status?: 'pending' | 'confirmed'
  ipiNumber?: string
}

export type Work = {
  id: string
  title: string
  iswc?: string
  alternativeTitles: string[]
  contributors: Contributor[]
  genres: string[]
  territories: string[]
  releaseDate?: string
  duration?: number
  recordingLabel?: string
  publisher?: string
  performingRights?: { stim: boolean }
  earnings: {
    total: number
    byTerritory: Record<string, number>
    bySource: Record<string, number>
    lastUpdated: string
  }
  status: 'active' | 'inactive' | 'disputed'
  createdAt: string
  updatedAt: string
}

export function useWorks() {
  // Demo state for works
  const [works, setWorks] = useState<Work[]>([])
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    territory: '',
    contributor: '',
    dateRange: { from: '', to: '' }
  })

  // Filtered works logic (simplified)
  const filteredWorks = works.filter(work => {
    if (filters.status !== 'all' && work.status !== filters.status) return false
    if (filters.territory && !work.territories.includes(filters.territory)) return false
    if (filters.search && !(
      work.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      (work.iswc && work.iswc.toLowerCase().includes(filters.search.toLowerCase())) ||
      work.contributors.some(c => c.name.toLowerCase().includes(filters.search.toLowerCase()))
    )) return false
    return true
  })

  // Calculate total earnings
  const totalEarnings = works.reduce((sum, w) => sum + w.earnings.total, 0)

  // Add a new work
  function addWork(newWork: Work) {
    setWorks(prev => [...prev, newWork])
  }

  return {
    works,
    filteredWorks,
    filters,
    setFilters: (newFilters: Partial<typeof filters>) => setFilters(f => ({ ...f, ...newFilters })),
    totalEarnings,
    addWork
  }
}
