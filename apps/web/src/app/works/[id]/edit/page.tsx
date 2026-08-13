export default function EditWorkPage() {
  return (
    <div className="container max-w-4xl mx-auto py-8">
      <div className="border rounded-lg p-8 text-center">
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold mb-2">Edit Work - Coming Soon</h1>
        <p className="text-muted-foreground mb-6">
          The work editing functionality will be available in the next update.
        </p>
        <Button asChild>
          <a href="/works">
            ← Back to Works Catalog
          </a>
        </Button>
      </div>
    </div>
  )
}
