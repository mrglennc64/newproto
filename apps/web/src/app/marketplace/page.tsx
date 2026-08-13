
"use client";

import { useState } from "react";
import { 
  Search, 
  Filter, 
  TrendingUp, 
  Music, 
  Users, 
  Globe, 
  DollarSign,
  Clock,
  Award,
  Shield,
  Zap,
  Star,
  Eye,
  Heart,
  Share2,
  BarChart3,
  Tag,
  Calendar,
  MapPin,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import Link from "next/link";

interface Listing {
  id: string;
  title: string;
  artist: string;
  type: 'royalty_stream' | 'catalog_sale' | 'collaboration' | 'sync_license';
  price: number;
  currency: string;
  royaltyYield: number;
  duration: string;
  genre: string[];
  status: 'active' | 'sold' | 'reserved';
  featured: boolean;
  verified: boolean;
  streams: number;
  territories: string[];
  seller: {
    name: string;
    rating: number;
    verified: boolean;
  };
}

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");

  // Mock marketplace listings
  const listings: Listing[] = [
    {
      id: "mkt-001",
      title: "Northern Lights - Streaming Royalties",
      artist: "Lars Johansson",
      type: "royalty_stream",
      price: 45000,
      currency: "SEK",
      royaltyYield: 8.2,
      duration: "24 months",
      genre: ["Ambient", "Electronic", "Nordic"],
      status: "active",
      featured: true,
      verified: true,
      streams: 1250000,
      territories: ["SE", "NO", "FI", "DK"],
      seller: {
        name: "Nordic Sounds AB",
        rating: 4.9,
        verified: true
      }
    },
    {
      id: "mkt-002",
      title: "Full Catalog - Pop Producer",
      artist: "Anna Svensson",
      type: "catalog_sale",
      price: 1200000,
      currency: "USD",
      royaltyYield: 12.5,
      duration: "Perpetual",
      genre: ["Pop", "Dance", "EDM"],
      status: "active",
      featured: true,
      verified: true,
      streams: 8500000,
      territories: ["Global"],
      seller: {
        name: "Stockholm Hit Factory",
        rating: 4.8,
        verified: true
      }
    },
    {
      id: "mkt-003",
      title: "Sync Licensing - Film Score",
      artist: "Mikael Andersson",
      type: "sync_license",
      price: 15000,
      currency: "EUR",
      royaltyYield: 6.5,
      duration: "5 years",
      genre: ["Cinematic", "Orchestral", "Ambient"],
      status: "active",
      featured: false,
      verified: true,
      streams: 450000,
      territories: ["EU", "US", "CA"],
      seller: {
        name: "CinemaTracks",
        rating: 4.7,
        verified: true
      }
    },
    {
      id: "mkt-004",
      title: "Songwriting Collaboration",
      artist: "Open Collaboration",
      type: "collaboration",
      price: 0,
      currency: "Revenue Share",
      royaltyYield: 50,
      duration: "Project-based",
      genre: ["Hip Hop", "R&B", "Pop"],
      status: "active",
      featured: false,
      verified: false,
      streams: 0,
      territories: ["Global"],
      seller: {
        name: "Beat Collective",
        rating: 4.5,
        verified: true
      }
    },
    {
      id: "mkt-005",
      title: "Unclaimed Royalties Pool",
      artist: "Various Artists",
      type: "royalty_stream",
      price: 25000,
      currency: "SEK",
      royaltyYield: 15.3,
      duration: "12 months",
      genre: ["Various"],
      status: "active",
      featured: true,
      verified: true,
      streams: 3500000,
      territories: ["SE", "NO"],
      seller: {
        name: "STIM Recovery",
        rating: 4.9,
        verified: true
      }
    }
  ];

  const filteredListings = listings.filter(listing => {
    if (filterType !== "all" && listing.type !== filterType) return false;
    if (search && !listing.title.toLowerCase().includes(search.toLowerCase()) && 
        !listing.artist.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  // Simple progress bar component (replacement for missing Progress)
  const Progress = ({ value, className = "" }: { value: number; className?: string }) => (
    <div className={`h-2 bg-gray-200 rounded-full overflow-hidden ${className}`}>
      <div 
        className="h-full bg-blue-600 transition-all duration-300"
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              SMPT Marketplace
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Buy, sell, and invest in music royalties and rights.
              Transparent, liquid, and blockchain-verified.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold">$2.4M+</div>
                <div className="text-sm opacity-80">Total Volume</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">184</div>
                <div className="text-sm opacity-80">Active Listings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">12.8%</div>
                <div className="text-sm opacity-80">Avg. Yield</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-sm opacity-80">Verified</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marketplace Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search & Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search listings, artists, or genres..."
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <select
                className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="royalty_stream">Royalty Streams</option>
                <option value="catalog_sale">Catalog Sales</option>
                <option value="sync_license">Sync Licenses</option>
                <option value="collaboration">Collaborations</option>
              </select>
              <select
                className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="yield">Highest Yield</option>
                <option value="recent">Most Recent</option>
              </select>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-semibold">Active Listings</span>
              </div>
              <div className="text-2xl font-bold">{listings.length}</div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                <span className="font-semibold">Avg. Price</span>
              </div>
              <div className="text-2xl font-bold">$85K</div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span className="font-semibold">Avg. Yield</span>
              </div>
              <div className="text-2xl font-bold">10.2%</div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="h-5 w-5 text-orange-600" />
                <span className="font-semibold">Territories</span>
              </div>
              <div className="text-2xl font-bold">45+</div>
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredListings.map((listing) => (
            <div
              key={listing.id}
              className={`bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow overflow-hidden ${
                listing.featured ? "ring-2 ring-blue-500" : ""
              }`}
            >
              {/* Featured Badge */}
              {listing.featured && (
                <div className="bg-blue-500 text-white text-xs font-semibold px-3 py-1">
                  ⭐ FEATURED
                </div>
              )}

              {/* Listing Header */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {listing.type === "royalty_stream" && (
                        <DollarSign className="h-4 w-4 text-green-600" />
                      )}
                      {listing.type === "catalog_sale" && (
                        <Music className="h-4 w-4 text-purple-600" />
                      )}
                      {listing.type === "sync_license" && (
                        <Award className="h-4 w-4 text-yellow-600" />
                      )}
                      {listing.type === "collaboration" && (
                        <Users className="h-4 w-4 text-blue-600" />
                      )}
                      <span className="text-xs font-medium uppercase text-gray-500">
                        {listing.type.replace("_", " ")}
                      </span>
                      {listing.verified && (
                        <Shield className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    <h3 className="text-lg font-bold mb-1">{listing.title}</h3>
                    <p className="text-gray-600 mb-3">by {listing.artist}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Price</div>
                    <div className="font-bold text-lg">
                      {listing.price > 0
                        ? `${listing.currency} ${listing.price.toLocaleString()}`
                        : "Revenue Share"}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Yield</div>
                    <div className="font-bold text-lg text-green-600">
                      {listing.royaltyYield}%
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Duration</div>
                    <div className="font-semibold flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {listing.duration}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Streams</div>
                    <div className="font-semibold">
                      {(listing.streams / 1000000).toFixed(1)}M
                    </div>
                  </div>
                </div>

                {/* Genres & Territories */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {listing.genre.map((g) => (
                      <span
                        key={g}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Globe className="h-4 w-4" />
                    <span>{listing.territories.join(", ")}</span>
                  </div>
                </div>

                {/* Seller Info */}
                <div className="flex items-center justify-between border-t pt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">
                        {listing.seller.name}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-gray-600">
                          {listing.seller.rating}
                        </span>
                        {listing.seller.verified && (
                          <Shield className="h-3 w-3 text-green-600" />
                        )}
                      </div>
                    </div>
                  </div>
                  <Link href={`/marketplace/${listing.id}`}>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-xl border shadow-sm p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">
            How SMPT Marketplace Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Tag className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold mb-2">1. List Your Rights</h3>
              <p className="text-gray-600">
                Upload your royalty streams or catalog with transparent
                performance data and blockchain verification.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold mb-2">2. Set Your Terms</h3>
              <p className="text-gray-600">
                Choose price, yield, duration, and territories. All terms are
                enforceable via smart contracts.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-bold mb-2">3. Trade Instantly</h3>
              <p className="text-gray-600">
                Buyers can purchase with crypto or fiat. Royalties flow
                automatically to new owners.
              </p>
            </div>
          </div>
        </div>

        {/* Investment Metrics */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Investment Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl border p-6">
              <h3 className="font-bold text-lg mb-4">Yield Comparison</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">SMPT Marketplace</span>
                    <span className="font-bold text-green-600">12.8%</span>
                  </div>
                  <Progress value={85} />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Traditional Music Funds</span>
                    <span className="font-bold">8.5%</span>
                  </div>
                  <Progress value={56} />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Stock Market Average</span>
                    <span className="font-bold">7.2%</span>
                  </div>
                  <Progress value={48} />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl border p-6">
              <h3 className="font-bold text-lg mb-4">Risk Factors</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span>Smart Contract Protection</span>
                  </div>
                  <span className="text-green-600 font-bold">Low Risk</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <span>Streaming Revenue Volatility</span>
                  </div>
                  <span className="text-yellow-600 font-bold">Medium Risk</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-red-600" />
                    <span>Market Adoption Risk</span>
                  </div>
                  <span className="text-red-600 font-bold">High Risk</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Trade?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join the future of music rights trading. List your catalog, invest in royalties, or find your next collaboration.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/list">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all text-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎵</span>
                  <div className="text-left">
                    <div className="font-bold">List Your Rights</div>
                    <div className="text-sm opacity-90">Sell your catalog or royalties</div>
                  </div>
                </div>
              </button>
            </Link>
            <Link href="/discover">
              <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all text-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📈</span>
                  <div className="text-left">
                    <div className="font-bold">Browse Investments</div>
                    <div className="text-sm opacity-90">Invest in music royalties</div>
                  </div>
                </div>
              </button>
            </Link>
          </div>
          <p className="mt-6 text-gray-500 text-sm">
            All transactions are blockchain-verified • Smart contract protected • 100% transparent
          </p>
        </div>
      </div>
    </div>
  );
}
