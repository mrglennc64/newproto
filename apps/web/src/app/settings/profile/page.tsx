"use client"

import { useState } from 'react'
import { useAuth } from '@/lib/auth'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Bell, 
  Shield,
  Building2,
  Link,
  CreditCard,
  Save,
  Camera
} from 'lucide-react'
import { toast } from 'sonner'

export default function ProfileSettingsPage() {
  const { user, updateProfile, updateSettings } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    profile: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      timezone: 'Europe/Stockholm'
    },
    notifications: user?.settings?.notifications || {
      email: true,
      push: true,
      paymentAlerts: true,
      royaltyUpdates: true
    },
    security: {
      twoFactorEnabled: user?.settings?.twoFactorEnabled || false,
      loginAlerts: true,
      sessionTimeout: 30 // minutes
    }
  })

  if (!user) return null

  const handleSave = async (section: 'profile' | 'notifications' | 'security') => {
    setIsLoading(true)
    setTimeout(() => {
      if (section === 'profile') {
        updateProfile({
          name: formData.profile.name,
          email: formData.profile.email
        })
      } else if (section === 'notifications') {
        updateSettings({
          notifications: formData.notifications
        })
      } else if (section === 'security') {
        updateSettings({
          twoFactorEnabled: formData.security.twoFactorEnabled
        })
      }
      setIsLoading(false)
      toast.success('Settings updated successfully')
    }, 1000)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Profile Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Update your personal details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                    {user.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="h-24 w-24 rounded-full object-cover"
                      />
                    ) : (
                      <User className="h-12 w-12 text-primary" />
                    )}
                  </div>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute bottom-0 right-0 h-8 w-8"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                  <Button variant="link" size="sm" className="h-auto p-0 mt-1">
                    Change avatar
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.profile.name}
                    onChange={(e) => setFormData({
                      ...formData,
                      profile: { ...formData.profile, name: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      className="pl-10"
                      value={formData.profile.email}
                      onChange={(e) => setFormData({
                        ...formData,
                        profile: { ...formData.profile, email: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      className="pl-10"
                      value={formData.profile.phone}
                      onChange={(e) => setFormData({
                        ...formData,
                        profile: { ...formData.profile, phone: e.target.value }
                      })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <select
                      id="timezone"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm pl-10 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={formData.profile.timezone}
                      onChange={(e) => setFormData({
                        ...formData,
                        profile: { ...formData.profile, timezone: e.target.value }
                      })}
                    >
                      <option value="Europe/Stockholm">Europe/Stockholm</option>
                      <option value="America/New_York">America/New_York</option>
                      <option value="America/Los_Angeles">America/Los_Angeles</option>
                      <option value="Europe/London">Europe/London</option>
                      <option value="Asia/Tokyo">Asia/Tokyo</option>
                    </select>
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => handleSave('profile')}
                disabled={isLoading}
              >
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          {/* Role-specific sections */}
          {user.role === 'artist' && user.proMemberIds && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Link className="h-4 w-4" />
                  PRO Accounts
                </CardTitle>
                <CardDescription>
                  Connected performing rights organizations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {user.proMemberIds.stim && (
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Building2 className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-semibold">STIM</p>
                          <p className="text-sm text-muted-foreground">
                            Member ID: {user.proMemberIds.stim}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Disconnect
                      </Button>
                    </div>
                  )}
                  {user.proMemberIds.ascap && (
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Building2 className="h-5 w-5 text-red-600" />
                        <div>
                          <p className="font-semibold">ASCAP</p>
                          <p className="text-sm text-muted-foreground">
                            Member ID: {user.proMemberIds.ascap}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Disconnect
                      </Button>
                    </div>
                  )}
                  <Button variant="outline" className="w-full">
                    <Link className="mr-2 h-4 w-4" />
                    Connect PRO Account
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose how you want to be notified
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications via email
                    </p>
                  </div>
                  <Switch
                    checked={formData.notifications.email}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, email: checked }
                    })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive browser push notifications
                    </p>
                  </div>
                  <Switch
                    checked={formData.notifications.push}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, push: checked }
                    })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Payment Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when payments are received
                    </p>
                  </div>
                  <Switch
                    checked={formData.notifications.paymentAlerts}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, paymentAlerts: checked }
                    })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Royalty Updates</Label>
                    <p className="text-sm text-muted-foreground">
                      Updates about new royalty earnings
                    </p>
                  </div>
                  <Switch
                    checked={formData.notifications.royaltyUpdates}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, royaltyUpdates: checked }
                    })}
                  />
                </div>
              </div>
              <Button 
                onClick={() => handleSave('notifications')}
                disabled={isLoading}
              >
                <Save className="mr-2 h-4 w-4" />
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>
                Manage your account security
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Switch
                    checked={formData.security.twoFactorEnabled}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      security: { ...formData.security, twoFactorEnabled: checked }
                    })}
                  />
                </div>
                {formData.security.twoFactorEnabled && (
                  <div className="p-4 border rounded-lg bg-muted">
                    <h4 className="font-semibold mb-2">2FA is Enabled</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      You'll need to enter a verification code from your authenticator app each time you sign in.
                    </p>
                    <Button variant="outline" size="sm">
                      Setup Authenticator App
                    </Button>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Login Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified of new sign-ins from unknown devices
                    </p>
                  </div>
                  <Switch
                    checked={formData.security.loginAlerts}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      security: { ...formData.security, loginAlerts: checked }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="sessionTimeout"
                      type="range"
                      min="5"
                      max="120"
                      step="5"
                      value={formData.security.sessionTimeout}
                      onChange={(e) => setFormData({
                        ...formData,
                        security: { ...formData.security, sessionTimeout: parseInt(e.target.value) }
                      })}
                      className="flex-1"
                    />
                    <span className="text-sm font-medium">
                      {formData.security.sessionTimeout} minutes
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Automatically sign out after this period of inactivity
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold">Active Sessions</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Chrome on Windows</p>
                      <p className="text-sm text-muted-foreground">
                        Stockholm, Sweden • Last active: Just now
                      </p>
                    </div>
                    <Button variant="destructive" size="sm">
                      Revoke
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Safari on iPhone</p>
                      <p className="text-sm text-muted-foreground">
                        Last active: 2 days ago
                      </p>
                    </div>
                    <Button variant="destructive" size="sm">
                      Revoke
                    </Button>
                  </div>
                </div>
              </div>
              <Button 
                onClick={() => handleSave('security')}
                disabled={isLoading}
              >
                <Save className="mr-2 h-4 w-4" />
                Save Security Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
