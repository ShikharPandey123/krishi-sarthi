"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MapPin, Phone, Mail, Clock, Thermometer, Package, Search, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ColdStorage {
  id: string
  name: string
  address: string
  distance: number
  capacity: number
  availableSpace: number
  temperature: string
  rating: number
  phone: string
  email: string
  operatingHours: string
  specialties: string[]
  pricePerTon: number
  features: string[]
}

const mockStorages: ColdStorage[] = [
  {
    id: "1",
    name: "Green Valley Cold Storage",
    address: "Sector 15, Industrial Area, Gurgaon, Haryana",
    distance: 2.5,
    capacity: 5000,
    availableSpace: 1200,
    temperature: "-18°C to +2°C",
    rating: 4.5,
    phone: "+91 98765 43210",
    email: "info@greenvalley.com",
    operatingHours: "24/7",
    specialties: ["Fruits", "Vegetables", "Dairy"],
    pricePerTon: 150,
    features: ["24/7 Monitoring", "Backup Power", "Loading Dock", "Security"],
  },
  {
    id: "2",
    name: "FreshKeep Storage Solutions",
    address: "Plot 42, HSIIDC, Bahadurgarh, Haryana",
    distance: 8.3,
    capacity: 3000,
    availableSpace: 800,
    temperature: "-20°C to +4°C",
    rating: 4.2,
    phone: "+91 87654 32109",
    email: "contact@freshkeep.in",
    operatingHours: "6 AM - 10 PM",
    specialties: ["Grains", "Pulses", "Seeds"],
    pricePerTon: 120,
    features: ["Climate Control", "Pest Control", "Quality Monitoring"],
  },
  {
    id: "3",
    name: "Arctic Freeze Facility",
    address: "NH-8, Manesar, Gurgaon, Haryana",
    distance: 12.1,
    capacity: 8000,
    availableSpace: 2500,
    temperature: "-25°C to +5°C",
    rating: 4.8,
    phone: "+91 76543 21098",
    email: "bookings@arcticfreeze.com",
    operatingHours: "24/7",
    specialties: ["Meat", "Seafood", "Frozen Foods"],
    pricePerTon: 200,
    features: ["Advanced Refrigeration", "Automated Systems", "Quick Freeze", "Export Certified"],
  },
  {
    id: "4",
    name: "Harvest Hub Storage",
    address: "Village Kherki Daula, Gurgaon, Haryana",
    distance: 15.7,
    capacity: 2500,
    availableSpace: 600,
    temperature: "-15°C to +8°C",
    rating: 4.0,
    phone: "+91 65432 10987",
    email: "support@harvesthub.co.in",
    operatingHours: "5 AM - 11 PM",
    specialties: ["Organic Produce", "Herbs", "Spices"],
    pricePerTon: 180,
    features: ["Organic Certified", "Humidity Control", "Sorting Area"],
  },
]

export default function ColdStoragePage() {
  const [location, setLocation] = useState("")
  const [storages, setStorages] = useState<ColdStorage[]>(mockStorages)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedStorage, setSelectedStorage] = useState<ColdStorage | null>(null)

  const handleSearch = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setStorages(mockStorages)
      setIsLoading(false)
    }, 1000)
  }

  const handleViewDetails = (storage: ColdStorage) => {
    setSelectedStorage(storage)
  }

  const getAvailabilityColor = (available: number, total: number) => {
    const percentage = (available / total) * 100
    if (percentage > 50) return "text-green-600"
    if (percentage > 20) return "text-yellow-600"
    return "text-red-600"
  }

  const getAvailabilityBadge = (available: number, total: number) => {
    const percentage = (available / total) * 100
    if (percentage > 50) return "bg-green-100 text-green-800 border-green-200"
    if (percentage > 20) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    return "bg-red-100 text-red-800 border-red-200"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Package className="h-8 w-8 text-primary" />
            <h1 className="text-3xl lg:text-4xl font-bold">Cold Storage Locator</h1>
          </div>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Find nearby cold storage facilities to preserve your harvest and reduce post-harvest losses with our
            comprehensive directory.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5 text-primary" />
                <span>Find Cold Storage</span>
              </CardTitle>
              <CardDescription>Enter your location to find nearby cold storage facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="location">Your Location</Label>
                  <Input
                    id="location"
                    placeholder="Enter city, district, or pincode"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleSearch} disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Search
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Map Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Storage Locations Map</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                <div className="text-center space-y-2">
                  <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto" />
                  <p className="text-muted-foreground">Interactive map showing cold storage locations</p>
                  <p className="text-sm text-muted-foreground">Click on markers for facility details</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Storage List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Available Cold Storage Facilities</h2>
              <Badge variant="outline" className="bg-primary/10 text-primary">
                {storages.length} facilities found
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {storages.map((storage) => (
                <Card key={storage.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{storage.name}</CardTitle>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{storage.distance} km away</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{storage.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{storage.address}</p>

                    {/* Key Info */}
                    <div className="grid grid-cols-2 gap-4 p-3 bg-muted/30 rounded-lg">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-primary">{storage.capacity}</div>
                        <div className="text-xs text-muted-foreground">Total Capacity (tons)</div>
                      </div>
                      <div className="text-center">
                        <div
                          className={`text-lg font-semibold ${getAvailabilityColor(storage.availableSpace, storage.capacity)}`}
                        >
                          {storage.availableSpace}
                        </div>
                        <div className="text-xs text-muted-foreground">Available (tons)</div>
                      </div>
                    </div>

                    {/* Temperature & Price */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Thermometer className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">{storage.temperature}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-primary">₹{storage.pricePerTon}</div>
                        <div className="text-xs text-muted-foreground">per ton/month</div>
                      </div>
                    </div>

                    {/* Specialties */}
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Specializes in:</div>
                      <div className="flex flex-wrap gap-1">
                        {storage.specialties.map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Availability Status */}
                    <div className="flex items-center justify-between">
                      <Badge className={getAvailabilityBadge(storage.availableSpace, storage.capacity)}>
                        {storage.availableSpace > 0 ? "Available" : "Full"}
                      </Badge>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{storage.operatingHours}</span>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-2 pt-2 border-t">
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="h-3 w-3 text-primary" />
                        <span>{storage.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-3 w-3 text-primary" />
                        <span>{storage.email}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1" onClick={() => handleViewDetails(storage)}>
                        View Details
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Contact Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Features Comparison */}
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle>Why Choose Professional Cold Storage?</CardTitle>
              <CardDescription>Benefits of using certified cold storage facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Package className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-sm">Reduce Losses</h4>
                  <p className="text-xs text-muted-foreground">Up to 40% reduction in post-harvest losses</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Thermometer className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-sm">Temperature Control</h4>
                  <p className="text-xs text-muted-foreground">Precise climate control for optimal preservation</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-sm">Extended Shelf Life</h4>
                  <p className="text-xs text-muted-foreground">Keep produce fresh for months</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <Star className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-sm">Better Prices</h4>
                  <p className="text-xs text-muted-foreground">Sell when market prices are favorable</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
