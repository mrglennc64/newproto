import * as React from "react"

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  return <div className="relative inline-block">{children}</div>
}

export function DropdownMenuTrigger({ children }: { children: React.ReactNode }) {
  return <button type="button">{children}</button>
}

export function DropdownMenuContent({ children }: { children: React.ReactNode }) {
  return <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">{children}</div>
}

export function DropdownMenuLabel({ children }: { children: React.ReactNode }) {
  return <div className="px-4 py-2 text-sm font-medium text-gray-700">{children}</div>
}

export function DropdownMenuItem({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer" {...props}>{children}</div>
}

export function DropdownMenuSeparator() {
  return <div className="border-t my-1" />
}
