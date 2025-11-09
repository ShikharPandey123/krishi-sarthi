"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TrendingUp, TrendingDown, Search, MapPin, Calendar, DollarSign } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface MarketPrice {
  crop: string
  market: string
  currentPrice: number
  previousPrice: number
  change: number
  changePercent: number
  unit: string
  lastUpdated: string
  trend: "up" | "down" | "stable"
}

interface PriceHistory {
  date: string
  price: number
}

const mockPrices: MarketPrice[] = [
  {
    crop: "Rice",
    market: "Delhi Mandi",
    currentPrice: 2850,
    previousPrice: 2750,
    change: 100,
    changePercent: 3.6,
    unit: "₹/quintal",
    lastUpdated: "2 hours ago",
    trend: "up",
  },
  {
    crop: "Rice",
    market: "Mumbai APMC",
    currentPrice: 2920,
    previousPrice: 2900,
    change: 20,
    changePercent: 0.7,
    unit: "₹/quintal",
    lastUpdated: "1 hour ago",
    trend: "up",
  },
  {
    crop: "Rice",
    market: "Kolkata Market",
    currentPrice: 2780,
    previousPrice: 2820,
    change: -40,
    changePercent: -1.4,
    unit: "₹/quintal",
    lastUpdated: "3 hours ago",
    trend: "down",
  },
  {
    crop: "Rice",
    market: "Chennai Mandi",
    currentPrice: 2800,
    previousPrice: 2800,
    change: 0,
    changePercent: 0,
    unit: "₹/quintal",
    lastUpdated: "1 hour ago",
    trend: "stable",
  },
]

const mockPriceHistory: PriceHistory[] = [
  { date: "Jan", price: 2650 },
  { date: "Feb", price: 2700 },
  { date: "Mar", price: 2750 },
  { date: "Apr", price: 2720 },
  { date: "May", price: 2800 },
  { date: "Jun", price: 2850 },
]

export default function MarketPricesPage() {
  const [selectedCrop, setSelectedCrop] = useState("rice")
  const [selectedRegion, setSelectedRegion] = useState("north")
  const [prices, setPrices] = useState<MarketPrice[]>(mockPrices)
  const [priceHistory] = useState<PriceHistory[]>(mockPriceHistory)
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setPrices(mockPrices)
      setIsLoading(false)
    }, 1000)
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <div className="h-4 w-4 bg-gray-400 rounded-full" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-green-600"
    if (change < 0) return "text-red-600"
    return "text-gray-600"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h1 className="text-3xl lg:text-4xl font-bold">Market Price Analysis</h1>
          </div>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Track real-time crop prices across different markets to make informed selling decisions and maximize your
            profits.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Search Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5 text-primary" />
                <span>Search Market Prices</span>
              </CardTitle>
              <CardDescription>Select crop and region to view current market prices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="crop">Crop</Label>
                  <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select crop" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rice">Rice</SelectItem>
                      <SelectItem value="wheat">Wheat</SelectItem>
                      <SelectItem value="sugarcane">Sugarcane</SelectItem>
                      <SelectItem value="cotton">Cotton</SelectItem>
                      <SelectItem value="maize">Maize</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="region">Region (Optional)</Label>
                  <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                    <SelectTrigger>
                      <SelectValue placeholder="All regions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="north">North India</SelectItem>
                      <SelectItem value="south">South India</SelectItem>
                      <SelectItem value="east">East India</SelectItem>
                      <SelectItem value="west">West India</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Button onClick={handleSearch} disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Search Prices
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Price Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>Price Trend - {selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1)}</span>
              </CardTitle>
              <CardDescription>6-month price history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={priceHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => [`₹${value}`, "Price"]}
                      labelFormatter={(label) => `Month: ${label}`}
                    />
                    <Line type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Current Prices */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Current Market Prices</h2>
              <Badge variant="outline" className="bg-primary/10 text-primary">
                Live Data
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prices.map((price, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{price.market}</span>
                      </CardTitle>
                      {getTrendIcon(price.trend)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-primary">
                          {price.currentPrice.toLocaleString()} {price.unit}
                        </div>
                        <div className="text-sm text-muted-foreground">Current Price</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-semibold ${getChangeColor(price.change)}`}>
                          {price.change > 0 ? "+" : ""}
                          {price.change} ({price.changePercent > 0 ? "+" : ""}
                          {price.changePercent}%)
                        </div>
                        <div className="text-sm text-muted-foreground">vs Previous</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>Updated {price.lastUpdated}</span>
                      </div>
                      <Badge variant="outline" className={getTrendColor(price.trend)}>
                        {price.trend.charAt(0).toUpperCase() + price.trend.slice(1)}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Market Insights */}
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span>Market Insights</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">₹2,920</div>
                  <div className="text-sm text-green-700">Highest Price</div>
                  <div className="text-xs text-muted-foreground">Mumbai APMC</div>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">₹2,780</div>
                  <div className="text-sm text-red-700">Lowest Price</div>
                  <div className="text-xs text-muted-foreground">Kolkata Market</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">₹2,838</div>
                  <div className="text-sm text-blue-700">Average Price</div>
                  <div className="text-xs text-muted-foreground">Across all markets</div>
                </div>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-semibold mb-2">Recommendation</h4>
                <p className="text-sm text-muted-foreground">
                  Based on current trends, Mumbai APMC offers the best price for rice. Consider selling soon as prices
                  show an upward trend across most markets.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
