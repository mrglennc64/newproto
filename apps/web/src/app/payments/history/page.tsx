export default function PaymentHistoryPage() {
  return (
    <div className="container max-w-6xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">Payment History</h1>
      <p className="text-muted-foreground mb-8">
        View your complete payment history and transaction details
      </p>
      
      <div className="border rounded-lg p-8 text-center">
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-xl font-medium mb-2">Payment History Coming Soon</h3>
        <p className="text-muted-foreground">
          This feature will show your complete payment history with search, filter, and export capabilities.
        </p>
      </div>
    </div>
  )
}
