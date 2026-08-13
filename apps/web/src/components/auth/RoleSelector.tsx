"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { UserRole } from "@/lib/auth"
import { 
  Music, 
  Building2, 
  FileText, 
  Users, 
  Truck,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { cn } from "@/lib/utils"

const roles = [
  {
    id: 'artist',
    title: 'Artist / Producer',
    description: 'Individual creator receiving royalties',
    icon: Music,
    color: 'bg-blue-100 text-blue-600',
    stats: 'Get paid in 0-2 days instead of 90',
    features: ['Royalty tracking', 'Instant payments', 'Works catalog', 'Split management'],
    onboardingSteps: ['Connect PRO accounts', 'Upload works', 'Set up bank account', 'Verify identity']
  },
  {
    id: 'label',
    title: 'Record Label',
    description: 'Manage multiple artists & catalogs',
    icon: Building2,
    color: 'bg-green-100 text-green-600',
    stats: 'Track ROI & recoupment across portfolio',
    features: ['Artist management', 'Portfolio analytics', 'Bulk payments', 'Recoupment tracking'],
    onboardingSteps: ['Add artists', 'Import catalogs', 'Set up payment schedules', 'Configure splits']
  },
  {
    id: 'publisher',
    title: 'Music Publisher',
    description: 'Handle writer royalties & licensing',
    icon: FileText,
    color: 'bg-purple-100 text-purple-600',
    stats: 'Automate royalty distribution to writers',
    features: ['Writer management', 'License tracking', 'Royalty distribution', 'Sync licensing'],
    onboardingSteps: ['Add writers', 'Import catalog', 'Set up payment rules', 'Configure splits']
  },
  {
    id: 'pro_admin',
    title: 'PRO Administrator',
    description: 'STIM, ASCAP, BMI staff member',
    icon: Users,
    color: 'bg-orange-100 text-orange-600',
    stats: 'Reduce distribution costs by 70%',
    features: ['Member management', 'Bulk distributions', 'Compliance tracking', 'Analytics dashboard'],
    onboardingSteps: ['Import member database', 'Set up distribution rules', 'Configure tax settings', 'Team setup']
  },
  {
    id: 'distributor',
    title: 'Distributor',
    description: 'DistroKid, TuneCore, CD Baby',
    icon: Truck,
    color: 'bg-indigo-100 text-indigo-600',
    stats: 'Reduce artist churn with instant payments',
    features: ['Artist portal', 'Payment automation', 'Analytics integration', 'API access'],
    onboardingSteps: ['Connect to platforms', 'Import artist database', 'Configure payout rules', 'Set up API']
  }
] as const

interface RoleSelectorProps {
  selectedRole?: UserRole
  onSelect: (role: UserRole) => void
  disabled?: boolean
  showDetails?: boolean
  mode?: 'login' | 'signup' | 'onboarding'
}

export default function RoleSelector({ 
  selectedRole, 
  onSelect, 
  disabled, 
  showDetails = false,
  mode = 'login'
}: RoleSelectorProps) {
  const router = useRouter()
  const selectedRoleData = selectedRole ? roles.find(r => r.id === selectedRole) : null

  const handleRoleSelect = (roleId: UserRole) => {
    onSelect(roleId)
    // If in login mode and role is selected, navigate to credentials step
    if (mode === 'login') {
      // This will be handled by parent component
    }
  }

  const handleContinue = () => {
    if (selectedRole) {
      if (mode === 'signup') {
        // Navigate to signup with role pre-selected
        router.push(`/signup?role=${selectedRole}`)
      } else if (mode === 'login') {
        // Navigate to login credentials with role
        if (selectedRole === 'artist') {
          router.push('/artist/login')
        } else if (selectedRole === 'label') {
          router.push('/login/label')
        } else if (selectedRole === 'publisher') {
          router.push('/login/publisher')
        } else if (selectedRole === 'pro_admin') {
          router.push('/login/pro')
        } else if (selectedRole === 'distributor') {
          router.push('/login/distributor')
        } else {
          router.push(`/login?role=${selectedRole}`)
        }
      }
    }
  }

  if (showDetails && selectedRoleData) {
    return (
      <div className="space-y-6">
        <Card className="border-primary/20 border-2 bg-primary/5">
          <div className="p-6">
            <div className="flex items-start gap-4">
              <div className={cn("h-12 w-12 rounded-lg flex items-center justify-center", selectedRoleData.color)}>
                <selectedRoleData.icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold">{selectedRoleData.title}</h3>
                <p className="text-muted-foreground mt-1">{selectedRoleData.description}</p>
                <div className="mt-3 p-3 bg-white rounded-lg border">
                  <p className="font-semibold text-primary">{selectedRoleData.stats}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <h4 className="font-semibold mb-2">Key Features</h4>
                <ul className="space-y-2">
                  {selectedRoleData.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Onboarding Steps</h4>
                <ul className="space-y-2">
                  {selectedRoleData.onboardingSteps.map((step, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold">
                        {index + 1}
                      </div>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={() => onSelect('artist' as UserRole)} // Reset selection
          >
            Choose Different Role
          </Button>
          <Button
            type="button"
            className="flex-1"
            onClick={handleContinue}
          >
            Continue as {selectedRole}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((role) => {
          const Icon = role.icon
          const isSelected = selectedRole === role.id
          return (
            <Card
              key={role.id}
              className={cn(
                "p-6 cursor-pointer transition-all hover:shadow-lg border-2",
                isSelected 
                  ? "border-primary bg-primary/5" 
                  : "border-transparent hover:border-primary/30"
              )}
              onClick={() => !disabled && handleRoleSelect(role.id as UserRole)}
            >
              <div className="flex items-start gap-4">
                <div className={cn("h-12 w-12 rounded-lg flex items-center justify-center", role.color)}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{role.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
                  <div className="mt-3 text-sm font-medium text-primary">
                    {role.stats}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {selectedRole && (
        <Button
          type="button"
          className="w-full"
          onClick={handleContinue}
        >
          Continue as {selectedRole}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  )
}
