import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { toast } from 'sonner'

export type UserRole = 'artist' | 'label' | 'publisher' | 'pro_admin' | 'distributor'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  isVerified: boolean
  proMemberIds?: {
    stim?: string
    ascap?: string
    bmi?: string
    sesac?: string
  }
  organizationId?: string
  settings: {
    currency: string
    language: string
    notifications: {
      email: boolean
      push: boolean
      paymentAlerts: boolean
      royaltyUpdates: boolean
    }
    twoFactorEnabled: boolean
    defaultView: 'dashboard' | 'royalties' | 'works'
  }
  onboarding: {
    completed: boolean
    steps: {
      profile: boolean
      verification: boolean
      bankAccount: boolean
      proLinking: boolean
    }
  }
  subscription: {
    plan: 'free' | 'pro' | 'enterprise'
    status: 'active' | 'trialing' | 'past_due' | 'canceled'
    trialEndsAt?: Date
    features: string[]
  }
}

export interface LoginAttempt {
  timestamp: Date
  ip: string
  userAgent: string
  success: boolean
}

export interface Session {
  id: string
  userAgent: string
  ip: string
  createdAt: Date
  lastActive: Date
  expiresAt: Date
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  sessions: Session[]
  loginAttempts: LoginAttempt[]
  login: (email: string, password: string, role: UserRole) => Promise<void>
  logout: () => void
  setUser: (user: User) => void
  switchRole: (role: UserRole) => void
  updateProfile: (data: Partial<User>) => void
  updateSettings: (settings: Partial<User['settings']>) => void
  completeOnboardingStep: (step: keyof User['onboarding']['steps']) => void
  addSession: (session: Session) => void
  removeSession: (sessionId: string) => void
  recordLoginAttempt: (attempt: LoginAttempt) => void
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      sessions: [],
      loginAttempts: [],

      login: async (email: string, password: string, role: UserRole) => {
          console.log('LOGIN CALLED', { email, password, role })
        set({ isLoading: true })
        // Record login attempt (always success for any password)
        get().recordLoginAttempt({
          timestamp: new Date(),
          ip: '127.0.0.1',
          userAgent: navigator.userAgent,
          success: true
        })
        // Accept any password for login
        // Mock users based on role
        const mockUsers: Record<UserRole, User> = {
          artist: {
            id: 'artist_123',
            email,
            name: 'Anna Svensson',
            role: 'artist',
            isVerified: true,
            proMemberIds: { stim: 'STIM123456' },
            settings: {
              currency: 'SEK',
              language: 'en',
              notifications: {
                email: true,
                push: true,
                paymentAlerts: true,
                royaltyUpdates: true
              },
              twoFactorEnabled: false,
              defaultView: 'dashboard'
            },
            onboarding: {
              completed: true,
              steps: {
                profile: true,
                verification: true,
                bankAccount: true,
                proLinking: true
              }
            },
            subscription: {
              plan: 'pro',
              status: 'active',
              features: ['instant-payments', 'advanced-analytics', 'priority-support']
            }
          },
          label: {
            id: 'label_456',
            email,
            name: 'Nordic Records AB',
            role: 'label',
            isVerified: true,
            organizationId: 'org_label_123',
            settings: {
              currency: 'USD',
              language: 'en',
              notifications: {
                email: true,
                push: false,
                paymentAlerts: true,
                royaltyUpdates: true
              },
              twoFactorEnabled: true,
              defaultView: 'royalties'
            },
            onboarding: {
              completed: true,
              steps: {
                profile: true,
                verification: true,
                bankAccount: true,
                proLinking: true
              }
            },
            subscription: {
              plan: 'enterprise',
              status: 'active',
              features: ['team-management', 'custom-reporting', 'api-access']
            }
          },
          publisher: {
            id: 'publisher_789',
            email,
            name: 'Scandinavian Publishing Group',
            role: 'publisher',
            isVerified: true,
            organizationId: 'org_pub_456',
            settings: {
              currency: 'EUR',
              language: 'en',
              notifications: {
                email: true,
                push: true,
                paymentAlerts: false,
                royaltyUpdates: true
              },
              twoFactorEnabled: false,
              defaultView: 'works'
            },
            onboarding: {
              completed: false,
              steps: {
                profile: true,
                verification: true,
                bankAccount: false,
                proLinking: false
              }
            },
            subscription: {
              plan: 'pro',
              status: 'trialing',
              trialEndsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
              features: ['royalty-processing', 'split-management', 'basic-analytics']
            }
          },
          pro_admin: {
            id: 'pro_999',
            email,
            name: 'STIM Administrator',
            role: 'pro_admin',
            isVerified: true,
            organizationId: 'org_stim_001',
            settings: {
              currency: 'SEK',
              language: 'sv',
              notifications: {
                email: true,
                push: true,
                paymentAlerts: true,
                royaltyUpdates: true
              },
              twoFactorEnabled: true,
              defaultView: 'dashboard'
            },
            onboarding: {
              completed: true,
              steps: {
                profile: true,
                verification: true,
                bankAccount: true,
                proLinking: true
              }
            },
            subscription: {
              plan: 'enterprise',
              status: 'active',
              features: ['bulk-processing', 'audit-trails', 'member-management']
            }
          },
          distributor: {
            id: 'distro_777',
            email,
            name: 'DistroKid Partner Account',
            role: 'distributor',
            isVerified: false,
            settings: {
              currency: 'USD',
              language: 'en',
              notifications: {
                email: true,
                push: false,
                paymentAlerts: true,
                royaltyUpdates: true
              },
              twoFactorEnabled: false,
              defaultView: 'dashboard'
            },
            onboarding: {
              completed: false,
              steps: {
                profile: true,
                verification: false,
                bankAccount: false,
                proLinking: false
              }
            },
            subscription: {
              plan: 'free',
              status: 'active',
              features: ['basic-uploads', 'standard-payments']
            }
          }
        }
        // Create new session
        const newSession: Session = {
          id: `sess_${Date.now()}`,
          userAgent: navigator.userAgent,
          ip: '127.0.0.1',
          createdAt: new Date(),
          lastActive: new Date(),
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
        setTimeout(() => {
          set({ 
            user: mockUsers[role], 
            isAuthenticated: true, 
            isLoading: false,
            sessions: [newSession]
          })
          console.log('LOGIN SUCCESS', { user: mockUsers[role] })
          toast.success(`Welcome back, ${mockUsers[role].name}!`)
        }, 1000)
      },

      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false,
          sessions: []
        })
        toast.info('Logged out successfully')
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true })
      },

      switchRole: (role: UserRole) => {
        set((state) => ({
          user: state.user ? { ...state.user, role } : null
        }))
      },

      updateProfile: (data: Partial<User>) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null
        }))
        toast.success('Profile updated successfully')
      },

      updateSettings: (settings: Partial<User['settings']>) => {
        set((state) => ({
          user: state.user ? { 
            ...state.user, 
            settings: { ...state.user.settings, ...settings } 
          } : null
        }))
        toast.success('Settings updated')
      },

      completeOnboardingStep: (step: keyof User['onboarding']['steps']) => {
        set((state) => {
          if (!state.user) return state
          const newOnboarding = {
            ...state.user.onboarding,
            steps: {
              ...state.user.onboarding.steps,
              [step]: true
            }
          }
          // Check if all steps are completed
          const allStepsCompleted = Object.values(newOnboarding.steps).every(v => v)
          return {
            user: {
              ...state.user,
              onboarding: {
                ...newOnboarding,
                completed: allStepsCompleted
              }
            }
          }
        })
        toast.success(`Completed ${step.replace(/([A-Z])/g, ' $1').toLowerCase()} step`)
      },

      addSession: (session: Session) => {
        set((state) => ({
          sessions: [session, ...state.sessions.slice(0, 9)]
        }))
      },

      removeSession: (sessionId: string) => {
        set((state) => ({
          sessions: state.sessions.filter(s => s.id !== sessionId)
        }))
        toast.success('Session terminated')
      },

      recordLoginAttempt: (attempt: LoginAttempt) => {
        set((state) => ({
          loginAttempts: [attempt, ...state.loginAttempts.slice(0, 49)]
        }))
      }
    }),
    {
      name: 'soundprotocol-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        sessions: state.sessions 
      })
    }
  )
)
