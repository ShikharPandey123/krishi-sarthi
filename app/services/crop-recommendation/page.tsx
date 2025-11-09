"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Leaf, TrendingUp, Droplets, MapPin, CheckCircle, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface CropRecommendation {
  name: string
  confidence: number
  expectedYield: string
  profitability: "High" | "Medium" | "Low"
  growthPeriod: string
  waterRequirement: "High" | "Medium" | "Low"
  reasons: string[]
  tips: string[]
}

const mockRecommendations: CropRecommendation[] = [
  {
    name: "Rice",
    confidence: 92,
    expectedYield: "4.5-5.2 tons/hectare",
    profitability: "High",
    growthPeriod: "120-150 days",
    waterRequirement: "High",
    reasons: [
      "Optimal soil pH for rice cultivation",
      "High nitrogen content supports growth",
      "Monsoon season provides adequate water",
      "Regional climate is ideal for rice",
    ],
    tips: [
      "Plant during early monsoon for best results",
      "Maintain water level at 2-5cm depth",
      "Apply organic fertilizer before planting",
    ],
  },
  {
    name: "Wheat",
    confidence: 87,
    expectedYield: "3.8-4.3 tons/hectare",
    profitability: "High",
    growthPeriod: "110-130 days",
    waterRequirement: "Medium",
    reasons: [
      "Good phosphorus levels in soil",
      "Temperature range suitable for wheat",
      "Low pest pressure in the region",
      "Market demand is consistently high",
    ],
    tips: ["Sow seeds at 2-3cm depth", "Apply nitrogen fertilizer in split doses", "Monitor for rust diseases"],
  },
  {
    name: "Sugarcane",
    confidence: 78,
    expectedYield: "65-75 tons/hectare",
    profitability: "Medium",
    growthPeriod: "300-365 days",
    waterRequirement: "High",
    reasons: [
      "Adequate potassium content",
      "Long growing season available",
      "Good drainage conditions",
      "Processing facilities nearby",
    ],
    tips: ["Plant during February-March", "Ensure proper irrigation scheduling", "Regular weeding is essential"],
  },
]

export default function CropRecommendationPage() {
  const [formData, setFormData] = useState({
    soilType: "",
    pH: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    region: "",
    season: "",
    landSize: "",
  })
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setRecommendations(mockRecommendations)
      setShowResults(true)
      setIsLoading(false)
    }, 2000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const getProfitabilityColor = (profitability: string) => {
    switch (profitability) {
      case "High":
        return "bg-green-100 text-green-800 border-green-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Low":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getWaterRequirementColor = (requirement: string) => {
    switch (requirement) {
      case "High":
        return "text-blue-600"
      case "Medium":
        return "text-blue-400"
      case "Low":
        return "text-blue-300"
      default:
        return "text-gray-400"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Leaf className="h-8 w-8 text-primary" />
            <h1 className="text-3xl lg:text-4xl font-bold">Crop Recommendation</h1>
          </div>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Get AI-powered crop suggestions based on your soil data, region, and season for optimal yields.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Farm Details</span>
                </CardTitle>
                <CardDescription>
                  Provide your soil and location information for personalized recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Soil Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center space-x-2">
                      <Leaf className="h-4 w-4 text-primary" />
                      <span>Soil Information</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="soilType">Soil Type</Label>
                        <Select onValueChange={(value) => handleInputChange("soilType", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select soil type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="clay">Clay</SelectItem>
                            <SelectItem value="sandy">Sandy</SelectItem>
                            <SelectItem value="loamy">Loamy</SelectItem>
                            <SelectItem value="silt">Silt</SelectItem>
                            <SelectItem value="peaty">Peaty</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="pH">Soil pH</Label>
                        <Input
                          id="pH"
                          type="number"
                          step="0.1"
                          min="0"
                          max="14"
                          placeholder="e.g., 6.5"
                          value={formData.pH}
                          onChange={(e) => handleInputChange("pH", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nitrogen">Nitrogen (kg/ha)</Label>
                        <Input
                          id="nitrogen"
                          type="number"
                          placeholder="e.g., 120"
                          value={formData.nitrogen}
                          onChange={(e) => handleInputChange("nitrogen", e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phosphorus">Phosphorus (kg/ha)</Label>
                        <Input
                          id="phosphorus"
                          type="number"
                          placeholder="e.g., 80"
                          value={formData.phosphorus}
                          onChange={(e) => handleInputChange("phosphorus", e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="potassium">Potassium (kg/ha)</Label>
                        <Input
                          id="potassium"
                          type="number"
                          placeholder="e.g., 100"
                          value={formData.potassium}
                          onChange={(e) => handleInputChange("potassium", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Location & Season */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>Location & Season</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="region">Region</Label>
                        <Select onValueChange={(value) => handleInputChange("region", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select region" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="north">North India</SelectItem>
                            <SelectItem value="south">South India</SelectItem>
                            <SelectItem value="east">East India</SelectItem>
                            <SelectItem value="west">West India</SelectItem>
                            <SelectItem value="central">Central India</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="season">Season</Label>
                        <Select onValueChange={(value) => handleInputChange("season", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select season" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="kharif">Kharif (Monsoon)</SelectItem>
                            <SelectItem value="rabi">Rabi (Winter)</SelectItem>
                            <SelectItem value="zaid">Zaid (Summer)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="landSize">Land Size (hectares)</Label>
                      <Input
                        id="landSize"
                        type="number"
                        step="0.1"
                        placeholder="e.g., 2.5"
                        value={formData.landSize}
                        onChange={(e) => handleInputChange("landSize", e.target.value)}
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <TrendingUp className="mr-2 h-4 w-4" />
                        Get Recommendations
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Results */}
            <div className="space-y-6">
              {showResults && recommendations.length > 0 && (
                <>
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold text-primary">Recommended Crops</h2>
                    <p className="text-muted-foreground">Based on your soil and location data</p>
                  </div>

                  {recommendations.map((crop, index) => (
                    <Card key={index} className="border-2 hover:border-primary/20 transition-colors">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center space-x-2">
                            <Leaf className="h-5 w-5 text-primary" />
                            <span>{crop.name}</span>
                          </CardTitle>
                          <div className="flex items-center space-x-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary">
                              {crop.confidence}% Match
                            </Badge>
                            <Badge className={getProfitabilityColor(crop.profitability)}>
                              {crop.profitability} Profit
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Key Metrics */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
                          <div className="text-center">
                            <div className="text-lg font-semibold text-primary">{crop.expectedYield}</div>
                            <div className="text-sm text-muted-foreground">Expected Yield</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-primary">{crop.growthPeriod}</div>
                            <div className="text-sm text-muted-foreground">Growth Period</div>
                          </div>
                          <div className="text-center">
                            <div
                              className={`text-lg font-semibold flex items-center justify-center space-x-1 ${getWaterRequirementColor(crop.waterRequirement)}`}
                            >
                              <Droplets className="h-4 w-4" />
                              <span>{crop.waterRequirement}</span>
                            </div>
                            <div className="text-sm text-muted-foreground">Water Need</div>
                          </div>
                        </div>

                        {/* Reasons */}
                        <div className="space-y-2">
                          <h4 className="font-semibold flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Why This Crop?</span>
                          </h4>
                          <ul className="space-y-1">
                            {crop.reasons.map((reason, reasonIndex) => (
                              <li
                                key={reasonIndex}
                                className="text-sm text-muted-foreground flex items-start space-x-2"
                              >
                                <CheckCircle className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tips */}
                        <div className="space-y-2">
                          <h4 className="font-semibold flex items-center space-x-2">
                            <AlertCircle className="h-4 w-4 text-blue-600" />
                            <span>Growing Tips</span>
                          </h4>
                          <ul className="space-y-1">
                            {crop.tips.map((tip, tipIndex) => (
                              <li key={tipIndex} className="text-sm text-muted-foreground flex items-start space-x-2">
                                <AlertCircle className="h-3 w-3 text-blue-600 mt-0.5 flex-shrink-0" />
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </>
              )}

              {!showResults && (
                <Card className="border-dashed border-2 border-muted-foreground/25">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <TrendingUp className="h-12 w-12 text-muted-foreground/50" />
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-muted-foreground">No Recommendations Yet</h3>
                      <p className="text-sm text-muted-foreground">
                        Fill out the form to get personalized crop recommendations based on your soil and location data.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
