export default function ScheduledPaymentsPage() {
  return (
    <div className="container max-w-6xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">Scheduled Payments</h1>
      <p className="text-muted-foreground mb-8">
        View and manage your scheduled royalty payments
      </p>
      
      <div className="border rounded-lg p-8 text-center">
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-xl font-medium mb-2">Scheduled Payments Coming Soon</h3>
        <p className="text-muted-foreground">
          This feature will allow you to schedule recurring royalty payments and view upcoming distributions.
        </p>
      </div>
    </div>
  )
}
