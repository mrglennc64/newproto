"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  FilePdf, 
  Upload, 
  CheckCircle, 
  AlertCircle,
  ArrowLeft,
  FileText,
  Download,
  Eye,
  Calendar,
  DollarSign,
  Users,
  Globe,
  BarChart3,
  Search,
  FileSpreadsheet,
  Loader2,
  X
} from 'lucide-react'
import Link from "next/link"
import { cn } from "@/lib/utils"

interface UploadedPDF {
  id: string
  name: string
  size: number
  uploadDate: Date
  status: 'uploading' | 'processing' | 'extracting' | 'complete' | 'error'
  progress: number
  extractedData?: any[]
  errors?: string[]
  source?: 'stim' | 'ascap' | 'bmi' | 'spotify' | 'apple' | 'youtube' | 'custom'
  summary?: {
    totalAmount: number
    worksFound: number
    period: string
    currency: string
  }
}

export default function PDFUploadPage() {
  const router = useRouter()
  const [uploadedPDFs, setUploadedPDFs] = useState<UploadedPDF[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [selectedSource, setSelectedSource] = useState<UploadedPDF['source']>('stim')
  const [activeTab, setActiveTab] = useState<'upload' | 'preview' | 'results'>('upload')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFileUpload = async (files: FileList) => {
    const fileArray = Array.from(files)
    
    for (const file of fileArray) {
      // Validate file
      if (!file.name.endsWith('.pdf')) {
        alert('Please upload PDF files only')
        continue
      }
      
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        alert('File size exceeds 50MB limit')
        continue
      }

      const uploadId = Date.now().toString()
      const newPDF: UploadedPDF = {
        id: uploadId,
        name: file.name,
        size: file.size,
        uploadDate: new Date(),
        status: 'uploading',
        progress: 0,
        source: detectSourceFromFilename(file.name)
      }
      
      setUploadedPDFs(prev => [...prev, newPDF])
      
      // Simulate upload progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 100))
        setUploadedPDFs(prev => prev.map(pdf => 
          pdf.id === uploadId ? { ...pdf, progress: i, status: i < 100 ? 'uploading' : 'processing' } : pdf
        ))
      }
      
      // Process the PDF
      await processPDF(uploadId, file)
    }
  }

  const detectSourceFromFilename = (filename: string): UploadedPDF['source'] => {
    const name = filename.toLowerCase()
    if (name.includes('stim')) return 'stim'
    if (name.includes('ascap')) return 'ascap'
    if (name.includes('bmi')) return 'bmi'
    if (name.includes('spotify')) return 'spotify'
    if (name.includes('apple')) return 'apple'
    if (name.includes('youtube')) return 'youtube'
    return 'custom'
  }

  const processPDF = async (uploadId: string, file: File) => {
    try {
      setIsProcessing(true)
      
      // Simulate PDF processing
      setUploadedPDFs(prev => prev.map(pdf => 
        pdf.id === uploadId ? { ...pdf, status: 'extracting', progress: 50 } : pdf
      ))
      
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create mock extracted data (in real app, this would parse the PDF)
      const mockData = generateMockExtractedData(file.name, selectedSource)
      
      setUploadedPDFs(prev => prev.map(pdf => 
        pdf.id === uploadId ? { 
          ...pdf, 
          status: 'complete', 
          progress: 100,
          extractedData: mockData,
          summary: {
            totalAmount: mockData.reduce((sum, item) => sum + (item.amount || 0), 0),
            worksFound: new Set(mockData.map(item => item.title)).size,
            period: 'Q4 2024',
            currency: 'SEK'
          }
        } : pdf
      ))
      
      setActiveTab('preview')
      
    } catch (error) {
      setUploadedPDFs(prev => prev.map(pdf => 
        pdf.id === uploadId ? { 
          ...pdf, 
          status: 'error', 
          errors: ['Failed to process PDF: ' + (error as Error).message]
        } : pdf
      ))
    } finally {
      setIsProcessing(false)
    }
  }

  const generateMockExtractedData = (filename: string, source: UploadedPDF['source']) => {
    const mockTemplates = {
      stim: [
        { id: 1, title: 'Midnight Dreams', artist: 'Anna Svensson', amount: 12500, currency: 'SEK', period: 'Q4 2024', territory: 'SE' },
        { id: 2, title: 'Northern Lights', artist: 'Lars Johansson', amount: 8500, currency: 'SEK', period: 'Q4 2024', territory: 'SE' },
        { id: 3, title: 'Summer Vibes', artist: 'Erik Lindström', amount: 6300, currency: 'SEK', period: 'Q4 2024', territory: 'Global' }
      ],
      ascap: [
        { id: 1, title: 'City Lights', artist: 'John Smith', amount: 4500, currency: 'USD', period: 'Q4 2024', territory: 'US' },
        { id: 2, title: 'Ocean Drive', artist: 'Sarah Johnson', amount: 3200, currency: 'USD', period: 'Q4 2024', territory: 'US' }
      ],
      bmi: [
        { id: 1, title: 'Desert Rose', artist: 'Michael Brown', amount: 2800, currency: 'USD', period: 'Q4 2024', territory: 'World' },
        { id: 2, title: 'Mountain High', artist: 'Lisa Williams', amount: 1900, currency: 'USD', period: 'Q4 2024', territory: 'US' }
      ],
      spotify: [
        { id: 1, title: 'Midnight Dreams', artist: 'Anna Svensson', streams: 125000, amount: 850, currency: 'SEK', period: 'January 2024' },
        { id: 2, title: 'Summer Vibes', artist: 'Lars Johansson', streams: 89000, amount: 620, currency: 'SEK', period: 'January 2024' }
      ]
    }
    
    return mockTemplates[source || 'stim'] || mockTemplates.stim
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const removePDF = (id: string) => {
    setUploadedPDFs(prev => prev.filter(pdf => pdf.id !== id))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getStatusColor = (status: UploadedPDF['status']) => {
    switch (status) {
      case 'uploading': return 'text-blue-600 bg-blue-50'
      case 'processing': return 'text-blue-600 bg-blue-50'
      case 'extracting': return 'text-amber-600 bg-amber-50'
      case 'complete': return 'text-green-600 bg-green-50'
      case 'error': return 'text-red-600 bg-red-50'
    }
  }

  const getStatusIcon = (status: UploadedPDF['status']) => {
    switch (status) {
      case 'uploading':
      case 'processing':
      case 'extracting':
        return <Loader2 className="h-4 w-4 animate-spin" />
      case 'complete':
        return <CheckCircle className="h-4 w-4" />
      case 'error':
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const handleDownloadSample = () => {
    const sampleData = `Sample Royalty Statement - STIM Q4 2024

Artist: Anna Svensson
Member ID: STIM123456
Period: October 1 - December 31, 2024
Statement Date: January 15, 2024

ROYALTY SUMMARY:

1. Midnight Dreams
   ISWC: T-345.246.789-1
   Usage: Radio & Streaming
   Territory: Sweden
   Amount: 12,500 SEK

2. Summer Vibes
   ISWC: T-987.654.321-2
   Usage: Streaming
   Territory: Global
   Amount: 8,500 SEK

3. Northern Lights
   ISWC: T-111.222.333-3
   Usage: Television
   Territory: Sweden
   Amount: 6,300 SEK

TOTAL PAYABLE: 27,300 SEK
Payment Date: March 31, 2024`

    const blob = new Blob([sampleData], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'sample-royalty-statement.txt'
    a.click()
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Upload Royalty PDF</h1>
      {/* TODO: Implement PDF upload UI here */}
      <p>This page is under construction.</p>
    </div>
  )
}
