
"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth, UserRole } from "@/lib/auth"
import RoleSelector from "@/components/auth/RoleSelector"
import { 
        Music, 
        Mail, 
        Lock, 
        AlertCircle, 
        ArrowRight,
        ArrowLeft,
        Sparkles,
        User,
        Building2,
        FileText,
        Users,
        Truck
} from 'lucide-react'
import { toast } from "sonner"

const roleIcons = {
        artist: Music,
        label: Building2,
        publisher: FileText,
        pro_admin: Users,
        distributor: Truck
}

const roleRoutes = {
        artist: '/login/artist',
        label: '/login/label',
        publisher: '/login/publisher',
        pro_admin: '/login/pro',
        distributor: '/login/distributor'
}

function LoginForm() {
        const router = useRouter()
        const searchParams = useSearchParams()
        const { login, isLoading } = useAuth()
        const [email, setEmail] = useState("")
        const [password, setPassword] = useState("")
        const [selectedRole, setSelectedRole] = useState<UserRole>('artist')
        const [step, setStep] = useState<'role' | 'credentials'>('role')
        const [error, setError] = useState("")

        useEffect(() => {
                const roleParam = searchParams?.get('role') as UserRole
                if (roleParam && ['artist', 'label', 'publisher', 'pro_admin', 'distributor'].includes(roleParam)) {
                        setSelectedRole(roleParam)
                        setStep('credentials')
                }
        }, [searchParams])

        const handleRoleSelect = (role: UserRole) => {
                setSelectedRole(role)
        }

        const handleNext = () => {
                if (selectedRole) {
                        setStep('credentials')
                }
        }

        const handleSubmit = async (e: React.FormEvent) => {
                e.preventDefault()
                setError("")
                try {
                        await login(email, password, selectedRole)
                                // Redirect to the correct dashboard for the selected role
                                let dashboardRoute = "/dashboard"
                                switch (selectedRole) {
                                        case "artist":
                                                dashboardRoute = "/dashboard/artist"
                                                break
                                        case "label":
                                                dashboardRoute = "/dashboard/label"
                                                break
                                        case "publisher":
                                                dashboardRoute = "/dashboard/publisher"
                                                break
                                        case "pro_admin":
                                                dashboardRoute = "/dashboard/pro"
                                                break
                                        case "distributor":
                                                dashboardRoute = "/dashboard/distributor"
                                                break
                                        default:
                                                dashboardRoute = "/dashboard"
                                }
                                router.push(dashboardRoute)
                } catch (err) {
                        setError("Invalid credentials. Please try again.")
                        toast.error("Login failed. Please check your credentials.")
                }
        }

        const handleBack = () => {
                setStep('role')
        }

        const navigateToRoleLogin = () => {
                if (selectedRole && roleRoutes[selectedRole]) {
                        router.push(roleRoutes[selectedRole])
                }
        }

        const RoleIcon = roleIcons[selectedRole]

        return (
                <div className="min-h-screen flex flex-col md:flex-row">
                        {/* Left side - Branding */}
                        <div className="md:w-1/2 bg-gradient-to-br from-primary to-blue-600 p-8 flex flex-col justify-between text-white">
                                <div className="flex items-center gap-2">
                                        <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
                                                <Music className="h-6 w-6" />
                                        </div>
                                        <span className="text-xl font-bold">SoundProtocol</span>
                                </div>
                                <div className="max-w-md">
                                        <h1 className="text-4xl font-bold mb-4">
                                                {step === 'role' ? 'Who are you?' : 'Welcome back!'}
                                        </h1>
                                        <p className="text-blue-100">
                                                {step === 'role' 
                                                        ? 'Select your role to customize your SoundProtocol experience.' 
                                                        : 'Enter your credentials to access your account.'}
                                        </p>
                                        {step === 'credentials' && (
                                                <div className="mt-6 p-4 bg-white/10 rounded-lg">
                                                        <div className="flex items-center gap-3">
                                                                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                                                                        <RoleIcon className="h-5 w-5" />
                                                                </div>
                                                                <div>
                                                                        <p className="font-semibold capitalize">{selectedRole} Account</p>
                                                                        <p className="text-sm text-blue-200">
                                                                                Sign in to your {selectedRole.replace('_', ' ')} account
                                                                        </p>
                                                                </div>
                                                        </div>
                                                </div>
                                        )}
                                </div>
                                <div className="text-sm text-blue-200">
                                        © 2024 SoundProtocol. Built for the music industry.
                                </div>
                        </div>
                        {/* Right side - Form */}
                        <div className="md:w-1/2 flex items-center justify-center p-8">
                                <div className="w-full max-w-2xl">
                                        <Card className="border-0 shadow-lg">
                                                <CardHeader className="space-y-1">
                                                        <div className="flex items-center justify-center mb-4">
                                                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                                                        <User className="h-6 w-6 text-primary" />
                                                                </div>
                                                        </div>
                                                        <CardTitle className="text-2xl text-center">
                                                                {step === 'role' ? 'Select Your Role' : 'Sign In'}
                                                        </CardTitle>
                                                        <CardDescription className="text-center">
                                                                {step === 'role' 
                                                                        ? 'Choose how you work with music royalties' 
                                                                        : `Continue as ${selectedRole}`}
                                                        </CardDescription>
                                                </CardHeader>
                                                <CardContent>
                                                        {step === 'role' ? (
                                                                <div className="space-y-6">
                                                                        <RoleSelector 
                                                                                selectedRole={selectedRole}
                                                                                onSelect={handleRoleSelect}
                                                                                mode="login"
                                                                        />
                                                                        <div className="flex gap-4">
                                                                                <Button
                                                                                        type="button"
                                                                                        className="flex-1"
                                                                                        onClick={handleNext}
                                                                                        disabled={!selectedRole}
                                                                                >
                                                                                        Continue as {selectedRole}
                                                                                        <ArrowRight className="ml-2 h-4 w-4" />
                                                                                </Button>
                                                                                <Button
                                                                                        type="button"
                                                                                        variant="outline"
                                                                                        onClick={navigateToRoleLogin}
                                                                                        disabled={!selectedRole}
                                                                                >
                                                                                        Go to {selectedRole} login
                                                                                </Button>
                                                                        </div>
                                                                        <div className="text-center text-sm">
                                                                                Already have an account?{" "}
                                                                                <button 
                                                                                        onClick={() => setStep('credentials')}
                                                                                        className="text-primary hover:underline"
                                                                                >
                                                                                        Sign in directly
                                                                                </button>
                                                                        </div>
                                                                </div>
                                                        ) : (
                                                                <form onSubmit={handleSubmit} className="space-y-4">
                                                                        <div className="mb-6">
                                                                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                                                                                        <RoleIcon className="h-4 w-4" />
                                                                                        <span className="capitalize">{selectedRole}</span>
                                                                                        <button
                                                                                                type="button"
                                                                                                onClick={handleBack}
                                                                                                className="text-xs hover:underline"
                                                                                        >
                                                                                                Change
                                                                                        </button>
                                                                                </div>
                                                                        </div>
                                                                        {error && (
                                                                                <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md flex items-center gap-2">
                                                                                        <AlertCircle className="h-4 w-4" />
                                                                                        {error}
                                                                                </div>
                                                                        )}
                                                                        <div className="space-y-2">
                                                                                <Label htmlFor="email">Email</Label>
                                                                                <div className="relative">
                                                                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                                                        <Input
                                                                                                id="email"
                                                                                                type="email"
                                                                                                placeholder={
                                                                                                        selectedRole === 'artist' ? 'artist@example.com' :
                                                                                                        selectedRole === 'label' ? 'label@example.com' :
                                                                                                        selectedRole === 'publisher' ? 'publisher@example.com' :
                                                                                                        selectedRole === 'pro_admin' ? 'admin@stim.se' :
                                                                                                        'distributor@example.com'
                                                                                                }
                                                                                                className="pl-10"
                                                                                                value={email}
                                                                                                onChange={(e) => setEmail(e.target.value)}
                                                                                                required
                                                                                        />
                                                                                </div>
                                                                        </div>
                                                                        <div className="space-y-2">
                                                                                <div className="flex items-center justify-between">
                                                                                        <Label htmlFor="password">Password</Label>
                                                                                        <Link 
                                                                                                href="/forgot-password" 
                                                                                                className="text-sm text-primary hover:underline"
                                                                                        >
                                                                                                Forgot password?
                                                                                        </Link>
                                                                                </div>
                                                                                <div className="relative">
                                                                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                                                        <Input
                                                                                                id="password"
                                                                                                type="password"
                                                                                                className="pl-10"
                                                                                                value={password}
                                                                                                onChange={(e) => setPassword(e.target.value)}
                                                                                                required
                                                                                        />
                                                                                </div>
                                                                        </div>
                                                                        <Button 
                                                                                type="submit" 
                                                                                className="w-full" 
                                                                                disabled={isLoading}
                                                                        >
                                                                                {isLoading ? "Signing in..." : `Sign In as ${selectedRole}`}
                                                                        </Button>
                                                                        <div className="text-center text-sm">
                                                                                <p className="mb-2">
                                                                                        Or{" "}
                                                                                        <button
                                                                                                type="button"
                                                                                                onClick={navigateToRoleLogin}
                                                                                                className="text-primary hover:underline"
                                                                                        >
                                                                                                go to {selectedRole} specific login
                                                                                        </button>
                                                                                </p>
                                                                                <p>
                                                                                        Don&apos;t have an account?{" "}
                                                                                        <Link href={`/signup?role=${selectedRole}`} className="text-primary hover:underline">
                                                                                                Sign up as {selectedRole}
                                                                                        </Link>
                                                                                </p>
                                                                        </div>
                                                                </form>
                                                        )}
                                                </CardContent>
                                        </Card>
                                </div>
                        </div>
                </div>
        )
}



export default function LoginPage() {
        return (
                <Suspense>
                        <LoginForm />
                </Suspense>
        )
}
