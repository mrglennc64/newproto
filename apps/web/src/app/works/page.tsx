"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Filter, 
  Plus, 
  Music, 
  Users, 
  Globe, 
  TrendingUp,
  FileText,
  Download,
  Edit,
  Eye,
  MoreVertical,
  Calendar,
  DollarSign
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useWorks, Work } from "@/lib/works"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"

export default function WorksPage() {
  const { works, filteredWorks, filters, setFilters, totalEarnings } = useWorks()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusColor = (status: Work['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'disputed': return 'bg-red-100 text-red-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Works Catalog</h1>
          <p className="text-muted-foreground">
            {works.length} works • {formatCurrency(totalEarnings, 'SEK')} total earnings
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <a href="/api/works/cwr" download>
              Export CWR
            </a>
          </Button>
          <Button asChild>
            <Link href="/works/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Work
            </Link>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search works, ISWC, contributors..."
                className="pl-10"
                value={filters.search}
                onChange={(e) => setFilters({ search: e.target.value })}
              />
            </div>
            
            <Select
              value={filters.status}
              onValueChange={(value) => setFilters({ status: value as any })}
            >
              <SelectTrigger>
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="disputed">Disputed</SelectItem>
              </SelectContent>
            </Select>
            
            <Select
              value={filters.territory}
              onValueChange={(value) => setFilters({ territory: value })}
            >
              <SelectTrigger>
                <Globe className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Territory" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Territories</SelectItem>
                <SelectItem value="SE">Sweden</SelectItem>
                <SelectItem value="NO">Norway</SelectItem>
                <SelectItem value="DK">Denmark</SelectItem>
                <SelectItem value="FI">Finland</SelectItem>
                <SelectItem value="US">United States</SelectItem>
                <SelectItem value="EU">European Union</SelectItem>
                <SelectItem value="Global">Global</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              className="justify-start"
              onClick={() => setFilters({ dateRange: { from: '', to: '' } })}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => setFilters({ search: '', status: 'all', territory: '', contributor: '', dateRange: { from: '', to: '' } })}
            >
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Works</p>
                <p className="text-2xl font-bold">{works.length}</p>
              </div>
              <Music className="h-8 w-8 text-primary/20" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Works</p>
                <p className="text-2xl font-bold">
                  {works.filter((w: Work) => w.status === 'active').length}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500/20" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Unique Contributors</p>
                <p className="text-2xl font-bold">
                  {Array.from(new Set(works.flatMap((w: Work) => w.contributors.map((c: any) => c.id)))).length}
                </p>
              </div>
              <Users className="h-8 w-8 text-blue-500/20" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Earnings/Work</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(totalEarnings / works.length, 'SEK')}
                </p>
              </div>
              <FileText className="h-8 w-8 text-purple-500/20" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Works Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorks.map((work: Work) => (
          <Card key={work.id} className="group hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getStatusColor(work.status)}>
                      {work.status.charAt(0).toUpperCase() + work.status.slice(1)}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {work.territories.length} territories
                    </Badge>
                  </div>
                  <CardTitle className="text-lg line-clamp-1">{work.title}</CardTitle>
                  {work.iswc && (
                    <p className="text-sm text-muted-foreground font-mono mt-1">
                      ISWC: {work.iswc}
                    </p>
                  )}
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem asChild>
                      <Link href={`/works/${work.id}`}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/works/${work.id}/edit`}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Work
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Download className="h-4 w-4 mr-2" />
                      Export Split Sheet
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <MoreVertical className="h-4 w-4 mr-2" />
                      Deactivate Work
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Contributors */}
              <div>
                <h4 className="text-sm font-medium mb-2">Contributors</h4>
                <div className="space-y-1">
                  {work.contributors.slice(0, 3).map((contributor: any) => (
                    <div key={contributor.id} className="flex items-center justify-between text-sm">
                      <span className="truncate">{contributor.name}</span>
                      <span className="font-medium">{contributor.share}%</span>
                    </div>
                  ))}
                  {work.contributors.length > 3 && (
                    <div className="text-xs text-muted-foreground">
                      +{work.contributors.length - 3} more
                    </div>
                  )}
                </div>
              </div>
              
              {/* Earnings */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium">Earnings</h4>
                  <Badge variant="outline" className="text-xs">
                    {formatCurrency(work.earnings.total, 'SEK')}
                  </Badge>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary"
                    style={{ 
                      width: `${Math.min(100, (work.earnings.total / (totalEarnings / works.length)) * 10)}%` 
                    }}
                  />
                </div>
              </div>
              
              {/* Footer */}
              <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                <div className="flex items-center gap-2">
                  <Music className="h-3 w-3" />
                  <span>{work.genres.join(', ')}</span>
                </div>
                <span>Added {formatDate(work.createdAt)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredWorks.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Music className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No works found</h3>
            <p className="text-muted-foreground mb-6">
              {filters.search ? 'Try adjusting your search terms' : 'Add your first work to get started'}
            </p>
            <Button asChild>
              <Link href="/works/new">
                <Plus className="h-4 w-4 mr-2" />
                Add New Work
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
