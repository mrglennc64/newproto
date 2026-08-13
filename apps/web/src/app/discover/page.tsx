"use client";

import { useState } from "react";
import { 
  Filter, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Globe, 
  Shield,
  Star,
  Eye,
  Heart,
  BarChart3,
  TrendingDown,
  CheckCircle,
  X,
  Search,
  ChevronDown,
  Users,
  Clock,
  Percent
} from "lucide-react";
import Link from "next/link";

interface Investment {
  id: string;
  title: string;
  artist: string;
  type: 'royalty_stream' | 'catalog_sale' | 'sync_license';
  price: number;
  currency: string;
  royaltyYield: number;
  duration: string;
  riskLevel: 'low' | 'medium' | 'high';
  minInvestment: number;
  availableUnits: number;
  totalUnits: number;
  fundedPercentage: number;
  trending: boolean;
  verified: boolean;
  tags: string[];
}

export default function DiscoverInvestmentsPage() {
  const [search, setSearch] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    type: [] as string[],
    risk: [] as string[],
    minYield: 0,
    maxPrice: 1000000,
    sortBy: "yield"
  });

  const investments: Investment[] = [
    {
      id: "inv-001",
      title: "Northern Lights - Streaming Royalties",
      artist: "Lars Johansson",
      type: "royalty_stream",
      price: 45000,
      currency: "SEK",
      royaltyYield: 8.2,
      duration: "24 months",
      riskLevel: "low",
      minInvestment: 5000,
      availableUnits: 8,
      totalUnits: 10,
      fundedPercentage: 80,
      trending: true,
      verified: true,
      tags: ["Ambient", "Electronic", "Nordic", "STIM"]
    },
    {
      id: "inv-002",
      title: "Stockholm Pop Hits Catalog",
      artist: "Various Artists",
      type: "catalog_sale",
      price: 850000,
      currency: "USD",
      royaltyYield: 12.5,
      duration: "Perpetual",
      riskLevel: "medium",
      minInvestment: 50000,
      availableUnits: 15,
      totalUnits: 20,
      fundedPercentage: 75,
      trending: true,
      verified: true,
      tags: ["Pop", "Dance", "Hits", "Global"]
    },
    {
      id: "inv-003",
      title: "Film Score Sync Portfolio",
      artist: "Mikael Andersson",
      type: "sync_license",
      price: 150000,
      currency: "EUR",
      royaltyYield: 6.5,
      duration: "5 years",
      riskLevel: "low",
      minInvestment: 10000,
      availableUnits: 5,
      totalUnits: 10,
      fundedPercentage: 50,
      trending: false,
      verified: true,
      tags: ["Cinematic", "Orchestral", "TV", "Film"]
    },
    {
      id: "inv-004",
      title: "EDM Producer Royalty Pool",
      artist: "Stockholm Collective",
      type: "royalty_stream",
      price: 120000,
      currency: "SEK",
      royaltyYield: 15.3,
      duration: "18 months",
      riskLevel: "high",
      minInvestment: 10000,
      availableUnits: 6,
      totalUnits: 12,
      fundedPercentage: 50,
      trending: true,
      verified: false,
      tags: ["EDM", "Festival", "Streaming", "Europe"]
    },
    {
      id: "inv-005",
      title: "Indie Folk Catalog",
      artist: "Nordic Artists",
      type: "catalog_sale",
      price: 280000,
      currency: "SEK",
      royaltyYield: 9.8,
      duration: "Perpetual",
      riskLevel: "medium",
      minInvestment: 20000,
      availableUnits: 12,
      totalUnits: 14,
      fundedPercentage: 85,
      trending: false,
      verified: true,
      tags: ["Folk", "Acoustic", "Scandinavian", "Organic"]
    }
  ];

  const filteredInvestments = investments.filter(inv => {
    // Search filter
    if (search && !inv.title.toLowerCase().includes(search.toLowerCase()) && 
        !inv.artist.toLowerCase().includes(search.toLowerCase())) return false;
    
    // Type filter
    if (selectedFilters.type.length > 0 && !selectedFilters.type.includes(inv.type)) return false;
    
    // Risk filter
    if (selectedFilters.risk.length > 0 && !selectedFilters.risk.includes(inv.riskLevel)) return false;
    
    // Yield filter
    if (inv.royaltyYield < selectedFilters.minYield) return false;
    
    // Price filter
    if (inv.price > selectedFilters.maxPrice) return false;
    
    return true;
  });

  const sortInvestments = (a: Investment, b: Investment) => {
    switch (selectedFilters.sortBy) {
      case "yield":
        return b.royaltyYield - a.royaltyYield;
      case "price_low":
        return a.price - b.price;
      case "price_high":
        return b.price - a.price;
      case "trending":
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
      case "funded":
        return b.fundedPercentage - a.fundedPercentage;
      default:
        return 0;
    }
  };

  const toggleFilter = (filterType: 'type' | 'risk', value: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter(v => v !== value)
        : [...prev[filterType], value]
    }));
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const investmentTypes = [
    { value: "royalty_stream", label: "Royalty Streams" },
    { value: "catalog_sale", label: "Catalog Sales" },
    { value: "sync_license", label: "Sync Licenses" }
  ];
  const riskLevels = [
    { value: "low", label: "Low Risk", color: "bg-green-100 text-green-800" },
    { value: "medium", label: "Medium Risk", color: "bg-yellow-100 text-yellow-800" },
    { value: "high", label: "High Risk", color: "bg-red-100 text-red-800" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Invest in Music Royalties
            </h1>
            <p className="text-xl opacity-90 mb-8">
              Diversify your portfolio with blockchain-verified music investments.
              Earn passive income from royalties.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold">12.8%</div>
                <div className="text-sm opacity-80">Avg. Annual Yield</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">$2.4M+</div>
                <div className="text-sm opacity-80">Total Volume</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-sm opacity-80">On-Time Payments</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">45+</div>
                <div className="text-sm opacity-80">Active Investments</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border shadow-sm p-6 sticky top-8">
              <h3 className="font-bold text-lg mb-6">Filter Investments</h3>
              
              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search investments..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              {/* Type Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Investment Type</h4>
                <div className="space-y-2">
                  {investmentTypes.map((type) => (
                    <label key={type.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.type.includes(type.value)}
                        onChange={() => toggleFilter('type', type.value)}
                        className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                      />
                      <span className="text-sm">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Risk Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Risk Level</h4>
                <div className="space-y-2">
                  {riskLevels.map((risk) => (
                    <label key={risk.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.risk.includes(risk.value)}
                        onChange={() => toggleFilter('risk', risk.value)}
                        className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                      />
                      <span className={`text-xs px-2 py-1 rounded-full ${risk.color}`}>
                        {risk.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Yield Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Minimum Yield</h4>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-green-600">
                    {selectedFilters.minYield}%
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="0.5"
                    value={selectedFilters.minYield}
                    onChange={(e) => setSelectedFilters({...selectedFilters, minYield: parseFloat(e.target.value)})}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Max Price */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Max Price</h4>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold">
                    ${(selectedFilters.maxPrice / 1000).toFixed(0)}K
                  </span>
                  <input
                    type="range"
                    min="10000"
                    max="1000000"
                    step="10000"
                    value={selectedFilters.maxPrice}
                    onChange={(e) => setSelectedFilters({...selectedFilters, maxPrice: parseInt(e.target.value)})}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Sort */}
              <div>
                <h4 className="font-medium mb-3">Sort By</h4>
                <select
                  value={selectedFilters.sortBy}
                  onChange={(e) => setSelectedFilters({...selectedFilters, sortBy: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="yield">Highest Yield</option>
                  <option value="trending">Trending</option>
                  <option value="funded">Most Funded</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                </select>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => setSelectedFilters({
                  type: [],
                  risk: [],
                  minYield: 0,
                  maxPrice: 1000000,
                  sortBy: "yield"
                })}
                className="w-full mt-6 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
              >
                Reset All Filters
              </button>
            </div>

            {/* Investment Guide */}
            <div className="mt-6 bg-blue-50 rounded-xl border border-blue-200 p-6">
              <h4 className="font-bold text-blue-800 mb-3">Investment Guide</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>All investments are blockchain-verified</span>
                </li>
                <li className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Smart contracts automate payments</span>
                </li>
                <li className="flex items-start gap-2">
                  <DollarSign className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Minimum investment: $5,000</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Liquidity period: 3-6 months</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Investments Grid */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold">
                  Available Investments
                </h2>
                <p className="text-gray-600">
                  {filteredInvestments.length} investment{filteredInvestments.length !== 1 ? 's' : ''} found
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span className="font-semibold">Avg. Yield: 12.8%</span>
                </div>
              </div>
            </div>

            {/* Investments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredInvestments.sort(sortInvestments).map((investment) => (
                <div
                  key={investment.id}
                  className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  {/* Investment Header */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getRiskColor(investment.riskLevel)}`}>
                            {investment.riskLevel.toUpperCase()} RISK
                          </span>
                          {investment.trending && (
                            <span className="text-xs font-semibold px-2 py-1 bg-orange-100 text-orange-800 rounded-full">
                              TRENDING 🔥
                            </span>
                          )}
                          {investment.verified && (
                            <Shield className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                        
                        <h3 className="text-lg font-bold mb-1">{investment.title}</h3>
                        <p className="text-gray-600 mb-3">by {investment.artist}</p>
                      </div>
                      
                      <button className="text-gray-400 hover:text-red-500">
                        <Heart className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Investment Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Price</div>
                        <div className="font-bold text-lg">
                          {investment.currency} {investment.price.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Yield</div>
                        <div className="font-bold text-lg text-green-600">
                          {investment.royaltyYield}%
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Duration</div>
                        <div className="font-semibold flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {investment.duration}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Min. Investment</div>
                        <div className="font-semibold">
                          {investment.currency} {investment.minInvestment.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Funding Progress */}
                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Funding Progress</span>
                        <span className="font-semibold">{investment.fundedPercentage}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 transition-all duration-300"
                          style={{ width: `${investment.fundedPercentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>{investment.availableUnits} units left</span>
                        <span>{investment.totalUnits} total units</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {investment.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Link href={`/investments/${investment.id}`} className="flex-1">
                        <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
                          View Details
                        </button>
                      </Link>
                      <button className="px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50">
                        Invest Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredInvestments.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                  <Search className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No investments found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters to see more results</p>
                <button
                  onClick={() => setSelectedFilters({
                    type: [],
                    risk: [],
                    minYield: 0,
                    maxPrice: 1000000,
                    sortBy: "yield"
                  })}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Investment Benefits */}
            <div className="mt-12 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Why Invest in Music Royalties?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="font-bold mb-2">Passive Income</h4>
                  <p className="text-gray-600 text-sm">
                    Earn regular royalty payments without active management
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                    <Shield className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="font-bold mb-2">Blockchain Security</h4>
                  <p className="text-gray-600 text-sm">
                    Smart contracts ensure transparent, automated payments
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="font-bold mb-2">Portfolio Diversification</h4>
                  <p className="text-gray-600 text-sm">
                    Low correlation with traditional financial markets
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 text-center">
              <h3 className="text-2xl font-bold mb-4">Start Investing Today</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Join sophisticated investors building wealth through music royalties.
                All investments are blockchain-verified for maximum transparency.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:shadow-xl">
                  Open Investment Account
                </button>
                <Link href="/marketplace">
                  <button className="px-8 py-4 border-2 border-green-600 text-green-600 rounded-xl font-bold hover:bg-green-50">
                    Back to Marketplace
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
