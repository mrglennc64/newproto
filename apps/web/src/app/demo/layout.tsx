export default function DemoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-purple-50/30">
      {children}
    </div>
  )
}
