
"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Server, 
  Database, 
  Network, 
  Shield, 
  Zap, 
  Lock, 
  Globe,
  Cpu,
  HardDrive,
  Code,
  BarChart3,
  GitBranch,
  Cloud,
  Layers,
  Settings,
  Eye,
  CheckCircle,
  Clock,
  Users,
  FileCode,
  Hash
} from "lucide-react"

export default function InfrastructurePage() {
  const [activeTab, setActiveTab] = useState("overview")

  const pipelineSteps = [
    {
      id: 1,
      title: "Work Registration",
      description: "Musical works registered with metadata and ownership",
      icon: <FileCode className="h-6 w-6" />,
      technologies: ["IPFS", "JSON Metadata", "Digital Signatures"],
      status: "live",
      data: {
        worksRegistered: 2.5,
        unit: "K",
        label: "Works Registered"
      }
    },
    {
      id: 2,
      title: "Smart Contract Deployment",
      description: "Royalty splits deployed as immutable smart contracts",
      icon: <Code className="h-6 w-6" />,
      technologies: ["Solidity", "ERC-721", "EIP-2981"],
      status: "live",
      data: {
        contractsDeployed: 1.8,
        unit: "K",
        label: "Contracts Deployed"
      }
    },
    {
      id: 3,
      title: "Payment Processing",
      description: "Automated royalty distribution via smart contracts",
      icon: <Zap className="h-6 w-6" />,
      technologies: ["Polygon", "Instant Payments", "Gas Optimization"],
      status: "live",
      data: {
        paymentsProcessed: 12.4,
        unit: "M",
        label: "SEK Distributed"
      }
    },
    {
      id: 4,
      title: "Verification Layer",
      description: "On-chain verification and dispute resolution",
      icon: <Shield className="h-6 w-6" />,
      technologies: ["ZK Proofs", "Audit Logs", "Immutable Records"],
      status: "beta",
      data: {
        verifications: 45.2,
        unit: "K",
        label: "Verifications"
      }
    }
  ]

  const infrastructureComponents = [
    {
      name: "Blockchain Layer",
      icon: <Hash className="h-5 w-5" />,
      components: [
        { name: "Monad Testnet", status: "live", details: "Chain ID: 10143" },
        { name: "Smart Contracts", status: "live", details: "ERC-721 + Royalties" },
        { name: "IPFS Storage", status: "live", details: "Decentralized file storage" }
      ],
      color: "bg-purple-500/10 text-purple-700 border-purple-200"
    },
    {
      name: "Processing Layer",
      icon: <Cpu className="h-5 w-5" />,
      components: [
        { name: "Royalty Engine", status: "live", details: "Real-time calculations" },
        { name: "Split Parser", status: "live", details: "CSV/Excel/PDF parsing" },
        { name: "Payment Router", status: "live", details: "Multi-chain support" }
      ],
      color: "bg-blue-500/10 text-blue-700 border-blue-200"
    },
    {
      name: "Integration Layer",
      icon: <GitBranch className="h-5 w-5" />,
      components: [
        { name: "STIM API", status: "beta", details: "Swedish PRO integration" },
        { name: "Spotify API", status: "dev", details: "Streaming data sync" },
        { name: "MusicBrainz", status: "live", details: "Music metadata" }
      ],
      color: "bg-green-500/10 text-green-700 border-green-200"
    },
    {
      name: "Interface Layer",
      icon: <Globe className="h-5 w-5" />,
      components: [
        { name: "Web Dashboard", status: "live", details: "Role-based interface" },
        { name: "Mobile App", status: "dev", details: "iOS/Android native" },
        { name: "API Gateway", status: "live", details: "REST & GraphQL" }
      ],
      color: "bg-orange-500/10 text-orange-700 border-orange-200"
    }
  ]

  const liveMetrics = [
    { label: "Uptime", value: "99.95%", icon: <Server className="h-4 w-4" />, color: "text-green-600" },
    { label: "Response Time", value: "128ms", icon: <Zap className="h-4 w-4" />, color: "text-blue-600" },
    { label: "Active Users", value: "2.4K", icon: <Users className="h-4 w-4" />, color: "text-purple-600" },
    { label: "Daily Transactions", value: "15.7K", icon: <BarChart3 className="h-4 w-4" />, color: "text-orange-600" }
  ]

  return (
    <div className="container max-w-7xl mx-auto py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold">SMPT Infrastructure</h1>
            <p className="text-xl text-muted-foreground mt-2">
              Transparent, scalable royalty infrastructure built on blockchain
            </p>
          </div>
          <Badge className="bg-green-500/10 text-green-700 border-green-200 px-4 py-2">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
              <span>LIVE ON MONAD TESTNET</span>
            </div>
          </Badge>
        </div>

        {/* Live Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {liveMetrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                  </div>
                  <div className={`h-10 w-10 rounded-full ${metric.color.replace('text', 'bg')}/10 flex items-center justify-center`}>
                    {metric.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pipeline Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-5 w-5" />
                Royalty Pipeline
              </CardTitle>
              <CardDescription>
                End-to-end royalty processing from registration to payment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {pipelineSteps.map((step, index) => (
                  <div key={step.id} className="flex gap-4">
                    {/* Step Number & Connector */}
                    <div className="flex flex-col items-center">
                      <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
                        step.status === 'live' ? 'bg-green-500/10 text-green-700' :
                        step.status === 'beta' ? 'bg-blue-500/10 text-blue-700' :
                        'bg-gray-500/10 text-gray-700'
                      }`}>
                        {step.icon}
                      </div>
                      {index < pipelineSteps.length - 1 && (
                        <div className="h-full w-0.5 bg-gradient-to-b from-green-500 to-blue-500 my-2"></div>
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold">{step.title}</h3>
                        <Badge variant={step.status === 'live' ? 'default' : 'secondary'}>
                          {step.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">{step.description}</p>
                      
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {step.technologies.map((tech, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      {/* Data Metrics */}
                      <div className="bg-gradient-to-r from-gray-50 to-white p-4 rounded-lg border">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-2xl font-bold">
                              {step.data.worksRegistered || step.data.contractsDeployed || step.data.paymentsProcessed || step.data.verifications}
                              {step.data.unit}
                            </div>
                            <div className="text-sm text-muted-foreground">{step.data.label}</div>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              <span>Live on Monad</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Architecture Diagram */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Network className="h-5 w-5" />
                System Architecture
              </CardTitle>
              <CardDescription>
                Multi-layer architecture for maximum reliability and scalability
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {infrastructureComponents.map((layer, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className={`h-8 w-8 rounded-full ${layer.color.split(' ')[0]} flex items-center justify-center`}>
                        {layer.icon}
                      </div>
                      <h4 className="font-semibold">{layer.name}</h4>
                    </div>
                    <div className="space-y-2">
                      {layer.components.map((component, i) => (
                        <div key={i} className={`p-3 rounded-lg border ${layer.color} flex items-center justify-between`}>
                          <div>
                            <div className="font-medium">{component.name}</div>
                            <div className="text-sm opacity-75">{component.details}</div>
                          </div>
                          <Badge variant={
                            component.status === 'live' ? 'default' :
                            component.status === 'beta' ? 'secondary' : 'outline'
                          }>
                            {component.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Live Contract Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="h-5 w-5" />
                Live Contract
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-gray-50 rounded-lg font-mono text-sm break-all">
                0xAa19bFC7Bd852efe49ef31297bB082FB044B2ea4
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Network</span>
                  <span className="font-medium">Monad Testnet</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Chain ID</span>
                  <span className="font-medium">10143 (0x279f)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge className="bg-green-500/10 text-green-700">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                </div>
              </div>
              <Button className="w-full" variant="outline" asChild>
                <a href="https://testnet.monadexplorer.com" target="_blank" rel="noopener noreferrer">
                  <Eye className="h-4 w-4 mr-2" />
                  View on Explorer
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Security Features */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security & Compliance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-green-600 flex-shrink-0" />
                <div>
                  <div className="font-medium">End-to-End Encryption</div>
                  <div className="text-sm text-muted-foreground">All data encrypted in transit and at rest</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Database className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <div>
                  <div className="font-medium">Immutable Audit Trail</div>
                  <div className="text-sm text-muted-foreground">Every change recorded on blockchain</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Settings className="h-5 w-5 text-purple-600 flex-shrink-0" />
                <div>
                  <div className="font-medium">GDPR Compliant</div>
                  <div className="text-sm text-muted-foreground">Swedish and EU data protection</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Cloud className="h-5 w-5 text-orange-600 flex-shrink-0" />
                <div>
                  <div className="font-medium">Multi-Region Backups</div>
                  <div className="text-sm text-muted-foreground">Redundant storage across regions</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* API Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                API Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Main API</span>
                <Badge className="bg-green-500/10 text-green-700">
                  <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                  Operational
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Blockchain RPC</span>
                <Badge className="bg-green-500/10 text-green-700">
                  <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                  Operational
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">IPFS Gateway</span>
                <Badge className="bg-green-500/10 text-green-700">
                  <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                  Operational
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">STIM Integration</span>
                <Badge className="bg-blue-500/10 text-blue-700">
                  <div className="h-2 w-2 rounded-full bg-blue-500 mr-2"></div>
                  Beta
                </Badge>
              </div>
              <Button className="w-full mt-2" variant="outline" asChild>
                <a href="/api/status" target="_blank">
                  View Detailed Status
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Technical Specifications */}
      <Card>
        <CardHeader>
          <CardTitle>Technical Specifications</CardTitle>
          <CardDescription>
            Underlying technologies and performance benchmarks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="scalability">Scalability</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4 pt-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Transactions/sec</div>
                  <div className="text-2xl font-bold">2,150</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Block Time</div>
                  <div className="text-2xl font-bold">1.2s</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Gas Cost</div>
                  <div className="text-2xl font-bold">$0.03</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Storage</div>
                  <div className="text-2xl font-bold">IPFS + S3</div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="blockchain" className="space-y-4 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Smart Contracts</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>ERC-721 for unique works</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>EIP-2981 royalty standard</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Multi-signature support</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Consensus</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Proof of Stake (PoS)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Validator network: 150+ nodes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Cross-chain bridges</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* CTA Section */}
      <div className="text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Build on SMPT Infrastructure</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Access our APIs, deploy custom contracts, or integrate with existing systems
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600">
            <Code className="h-5 w-5 mr-2" />
            View API Documentation
          </Button>
          <Button size="lg" variant="outline">
            <GitBranch className="h-5 w-5 mr-2" />
            GitHub Repository
          </Button>
          <Button size="lg" variant="outline">
            <FileCode className="h-5 w-5 mr-2" />
            Smart Contract Code
          </Button>
        </div>
      </div>
    </div>
  )
}
