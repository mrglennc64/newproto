import FileUpload from '@/components/upload/FileUpload'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, BarChart3 } from 'lucide-react'

export default function ArtistUploadPage() {
  return (
    <div className="container max-w-6xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">Upload Your Royalty Reports</h1>
      <p className="text-muted-foreground mb-8">
        Upload reports from all your income sources in one place
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Upload */}
        <div className="lg:col-span-2">
          <FileUpload 
            title="Upload Your Reports"
            description="Drag and drop your royalty reports from any source"
            allowedSources={['stim', 'ascap', 'bmi', 'spotify', 'apple', 'youtube', 'custom']}
          />
        </div>
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upload Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-medium">Supported Files</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• CSV files from STIM, ASCAP, BMI</li>
                  <li>• Excel reports from Spotify, Apple Music</li>
                  <li>• PDF statements from distributors</li>
                  <li>• Custom spreadsheets</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Best Practices</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Keep original file names for auto-detection</li>
                  <li>• Upload one period at a time</li>
                  <li>• Check for duplicate records</li>
                  <li>• Verify currency amounts</li>
                </ul>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Download Template
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                View Upload History
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <BarChart3 className="h-4 w-4 mr-2" />
                Check Processing Status
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
