"use client";

import { useState } from "react";
import { 
  Upload, 
  DollarSign, 
  Calendar, 
  Globe, 
  Music, 
  Users,
  FileText,
  Shield,
  Zap,
  CheckCircle,
  ArrowRight,
  X,
  Plus,
  Trash2,
  HelpCircle
} from "lucide-react";
import Link from "next/link";

export default function ListRightsPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    type: "royalty_stream",
    price: "",
    currency: "SEK",
    royaltyYield: "",
    duration: "12",
    durationUnit: "months",
    genres: [] as string[],
    territories: [] as string[],
    description: ""
  });

  const availableGenres = [
    "Pop", "Rock", "Hip Hop", "R&B", "Electronic", "Dance", "Ambient",
    "Jazz", "Classical", "Folk", "Country", "Reggae", "Metal", "Indie"
  ];

  const availableTerritories = [
    "SE", "NO", "FI", "DK", "Global", "EU", "US", "UK", "CA", "AU"
  ];

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      // Submit form
      alert("Listing submitted! Your rights will be verified on-chain.");
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const toggleGenre = (genre: string) => {
    setFormData(prev => ({
      ...prev,
      genres: prev.genres.includes(genre)
        ? prev.genres.filter(g => g !== genre)
        : [...prev.genres, genre]
    }));
  };

  const toggleTerritory = (territory: string) => {
    setFormData(prev => ({
      ...prev,
      territories: prev.territories.includes(territory)
        ? prev.territories.filter(t => t !== territory)
        : [...prev.territories, territory]
    }));
  };

  const rightsTypes = [
    { value: "royalty_stream", label: "Royalty Stream", icon: DollarSign },
    { value: "catalog_sale", label: "Catalog Sale", icon: Music },
    { value: "sync_license", label: "Sync License", icon: FileText },
    { value: "collaboration", label: "Collaboration", icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              List Your Music Rights
            </h1>
            <p className="text-xl opacity-90">
              Turn your royalties into liquid assets. List once, earn forever.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-12 relative">
            {[1, 2, 3, 4, 5].map((stepNumber) => (
              <div key={stepNumber} className="flex flex-col items-center relative z-10">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  stepNumber === step 
                    ? "bg-blue-600 text-white ring-4 ring-blue-100" 
                    : stepNumber < step 
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}>
                  {stepNumber < step ? (
                    <CheckCircle className="h-6 w-6" />
                  ) : (
                    <span className="font-bold">{stepNumber}</span>
                  )}
                </div>
                <span className="text-sm font-medium">
                  {["Basic Info", "Financials", "Details", "Review", "Publish"][stepNumber - 1]}
                </span>
              </div>
            ))}
            <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-10">
              <div 
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${((step - 1) / 4) * 100}%` }}
              />
            </div>
          </div>

          {/* Form Content */}
          <div className="bg-white rounded-2xl border shadow-lg p-8">
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Basic Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Work Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., Midnight Dreams"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Artist/Composer *
                    </label>
                    <input
                      type="text"
                      value={formData.artist}
                      onChange={(e) => setFormData({...formData, artist: e.target.value})}
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., Anna Svensson"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Rights Type *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {rightsTypes.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setFormData({...formData, type: type.value as any})}
                        className={`p-4 border-2 rounded-xl text-center transition-all ${
                          formData.type === type.value
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                      >
                        <type.icon className={`h-8 w-8 mx-auto mb-2 ${
                          formData.type === type.value ? "text-blue-600" : "text-gray-400"
                        }`} />
                        <div className="font-medium">{type.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe the work, its history, notable placements, etc."
                  />
                </div>
              </div>
            )}

            {/* Step 2: Financials */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Financial Details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Asking Price *
                    </label>
                    <div className="flex">
                      <select
                        value={formData.currency}
                        onChange={(e) => setFormData({...formData, currency: e.target.value})}
                        className="px-4 py-3 border rounded-l-lg bg-gray-50"
                      >
                        <option value="SEK">SEK</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                      </select>
                      <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        className="flex-1 px-4 py-3 border-y border-r rounded-r-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 50000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Royalty Yield *
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.1"
                        value={formData.royaltyYield}
                        onChange={(e) => setFormData({...formData, royaltyYield: e.target.value})}
                        className="w-full px-4 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 8.5"
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        %
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Duration *
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={formData.duration}
                        onChange={(e) => setFormData({...formData, duration: e.target.value})}
                        className="flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="12"
                      />
                      <select
                        value={formData.durationUnit}
                        onChange={(e) => setFormData({...formData, durationUnit: e.target.value})}
                        className="px-4 py-3 border rounded-lg bg-gray-50"
                      >
                        <option value="months">Months</option>
                        <option value="years">Years</option>
                        <option value="perpetual">Perpetual</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-6 w-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-2">Pricing Guidance</h4>
                      <ul className="space-y-1 text-blue-700">
                        <li>• Royalty streams: Typically 8-15% annual yield</li>
                        <li>• Catalog sales: 2-5x annual revenue</li>
                        <li>• Sync licenses: $5,000 - $50,000 depending on usage</li>
                        <li>• All prices are in blockchain-verified smart contracts</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Work Details</h2>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Genres *
                  </label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.genres.map((genre) => (
                      <span
                        key={genre}
                        className="inline-flex items-center gap-1 px-3 py-2 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        {genre}
                        <button
                          type="button"
                          onClick={() => toggleGenre(genre)}
                          className="hover:text-blue-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableGenres.map((genre) => (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => toggleGenre(genre)}
                        className={`px-3 py-2 rounded-lg border text-sm transition-all ${
                          formData.genres.includes(genre)
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-gray-700 border-gray-300 hover:border-blue-400"
                        }`}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Territories *
                  </label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.territories.map((territory) => (
                      <span
                        key={territory}
                        className="inline-flex items-center gap-1 px-3 py-2 bg-green-100 text-green-700 rounded-full text-sm"
                      >
                        {territory}
                        <button
                          type="button"
                          onClick={() => toggleTerritory(territory)}
                          className="hover:text-green-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableTerritories.map((territory) => (
                      <button
                        key={territory}
                        type="button"
                        onClick={() => toggleTerritory(territory)}
                        className={`px-3 py-2 rounded-lg border text-sm transition-all ${
                          formData.territories.includes(territory)
                            ? "bg-green-600 text-white border-green-600"
                            : "bg-white text-gray-700 border-gray-300 hover:border-green-400"
                        }`}
                      >
                        {territory}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold mb-3">Upload Supporting Documents</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-colors">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <div className="text-sm font-medium">PRO Statements</div>
                      <div className="text-xs text-gray-500">Last 12 months</div>
                    </div>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-colors">
                      <FileText className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <div className="text-sm font-medium">Split Sheets</div>
                      <div className="text-xs text-gray-500">Royalty splits</div>
                    </div>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-colors">
                      <Shield className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <div className="text-sm font-medium">Ownership Proof</div>
                      <div className="text-xs text-gray-500">Legal documents</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Review Your Listing</h2>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-lg mb-4">Listing Summary</h3>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-500">Title</div>
                        <div className="font-medium">{formData.title || "—"}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Artist</div>
                        <div className="font-medium">{formData.artist || "—"}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-gray-500">Type</div>
                        <div className="font-medium capitalize">{formData.type.replace("_", " ")}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Price</div>
                        <div className="font-medium">
                          {formData.price ? `${formData.currency} ${parseInt(formData.price).toLocaleString()}` : "—"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Yield</div>
                        <div className="font-medium text-green-600">
                          {formData.royaltyYield ? `${formData.royaltyYield}%` : "—"}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-500">Duration</div>
                        <div className="font-medium">
                          {formData.duration} {formData.durationUnit}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Territories</div>
                        <div className="font-medium">
                          {formData.territories.length > 0 ? formData.territories.join(", ") : "—"}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-gray-500">Genres</div>
                      <div className="font-medium">
                        {formData.genres.length > 0 ? formData.genres.join(", ") : "—"}
                      </div>
                    </div>

                    {formData.description && (
                      <div>
                        <div className="text-sm text-gray-500">Description</div>
                        <div className="font-medium">{formData.description}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <Shield className="h-6 w-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-2">Blockchain Verification</h4>
                      <p className="text-blue-700 mb-3">
                        Your listing will be verified on Monad Testnet. All terms will be encoded in a smart contract.
                      </p>
                      <ul className="space-y-1 text-blue-700">
                        <li>• Immutable record of ownership</li>
                        <li>• Automated royalty payments</li>
                        <li>• Transparent transaction history</li>
                        <li>• Legal-grade timestamping</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Publish */}
            {step === 5 && (
              <div className="space-y-6 text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <Zap className="h-12 w-12 text-white" />
                </div>
                
                <h2 className="text-2xl font-bold">Ready to Publish!</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Your music rights will be listed on the SMPT Marketplace and verified on the blockchain.
                </p>

                <div className="bg-gray-50 rounded-xl p-6 max-w-lg mx-auto">
                  <h4 className="font-semibold mb-3">Listing Fees</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Listing fee (one-time)</span>
                      <span className="font-semibold">$0</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Smart contract deployment</span>
                      <span className="font-semibold">~$2.50</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Success fee (upon sale)</span>
                      <span className="font-semibold">2.5%</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between font-bold">
                      <span>Total to publish</span>
                      <span className="text-green-600">~$2.50</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={handleNext}
                    className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:shadow-xl text-lg"
                  >
                    Publish on Blockchain
                  </button>
                  <p className="text-sm text-gray-500 mt-3">
                    Requires wallet connection • Deploys smart contract • Immutable record
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 border-t">
              {step > 1 ? (
                <button
                  onClick={handleBack}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
                >
                  Back
                </button>
              ) : (
                <Link
                  href="/marketplace"
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
                >
                  Cancel
                </Link>
              )}

              <button
                onClick={handleNext}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg"
              >
                {step === 5 ? "Publish on Blockchain" : "Continue"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
