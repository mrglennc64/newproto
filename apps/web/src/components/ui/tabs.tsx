import * as React from "react"

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
}

export function Tabs({ value, onValueChange, children, ...props }: TabsProps) {
  // Simple uncontrolled tabs for demo
  const [active, setActive] = React.useState(value || "")
  const handleChange = (val: string) => {
    setActive(val)
    onValueChange?.(val)
  }
  return (
    <div {...props}>{
      React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { active, onChange: handleChange })
        }
        return child
      })
    }</div>
  )
}

export function TabsList({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className="flex gap-2 border-b mb-4">{children}</div>
}

export function TabsTrigger({ value, active, onChange, children, ...props }: any) {
  return (
    <button
      type="button"
      className={`px-4 py-2 border-b-2 ${active === value ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}
      onClick={() => onChange(value)}
      {...props}
    >
      {children}
    </button>
  )
}

export function TabsContent({ value, active, children, ...props }: any) {
  if (active !== value) return null
  return <div {...props}>{children}</div>
}
