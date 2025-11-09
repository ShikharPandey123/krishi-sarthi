"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Camera, Upload, AlertTriangle, CheckCircle, Leaf, Eye, Zap, Shield } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface DiseaseDetection {
  name: string
  confidence: number
  severity: "Low" | "Medium" | "High"
  description: string
  symptoms: string[]
  causes: string[]
  treatments: string[]
  prevention: string[]
  affectedCrops: string[]
}

const mockDetection: DiseaseDetection = {
  name: "Late Blight",
  confidence: 94,
  severity: "High",
  description:
    "Late blight is a destructive disease that affects tomatoes and potatoes. It's caused by the fungus-like organism Phytophthora infestans and can rapidly destroy entire crops if left untreated.",
  symptoms: [
    "Dark, water-soaked spots on leaves",
    "White fuzzy growth on leaf undersides",
    "Brown lesions on stems",
    "Fruit rot with dark, sunken areas",
    "Rapid wilting of affected plants",
  ],
  causes: [
    "High humidity (>90%)",
    "Cool temperatures (15-20°C)",
    "Poor air circulation",
    "Overhead watering",
    "Infected plant debris",
  ],
  treatments: [
    "Apply copper-based fungicides immediately",
    "Remove and destroy infected plant parts",
    "Improve air circulation around plants",
    "Reduce watering frequency",
    "Apply organic neem oil spray",
  ],
  prevention: [
    "Choose resistant varieties",
    "Ensure proper plant spacing",
    "Water at soil level, not on leaves",
    "Remove plant debris regularly",
    "Apply preventive fungicide sprays",
  ],
  affectedCrops: ["Tomato", "Potato", "Eggplant", "Pepper"],
}

export default function DiseaseDetectionPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [detection, setDetection] = useState<DiseaseDetection | null>(null)
  const [showResults, setShowResults] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        setShowResults(false)
        setDetection(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)

    // Simulate API call
    setTimeout(() => {
      setDetection(mockDetection)
      setShowResults(true)
      setIsAnalyzing(false)
    }, 3000)
  }

  const handleCameraCapture = () => {
    // In a real app, this would open the camera
    fileInputRef.current?.click()
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-red-100 text-red-800 border-red-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "High":
        return <AlertTriangle className="h-4 w-4" />
      case "Medium":
        return <AlertTriangle className="h-4 w-4" />
      case "Low":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Camera className="h-8 w-8 text-primary" />
            <h1 className="text-3xl lg:text-4xl font-bold">Plant Disease Detection</h1>
          </div>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Upload photos of your plants to instantly identify diseases and get treatment recommendations using AI.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Upload className="h-5 w-5 text-primary" />
                    <span>Upload Plant Image</span>
                  </CardTitle>
                  <CardDescription>
                    Take a clear photo of the affected plant leaves or upload an existing image
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Image Upload Area */}
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center space-y-4">
                    {selectedImage ? (
                      <div className="space-y-4">
                        <img
                          src={selectedImage || "/placeholder.svg"}
                          alt="Selected plant"
                          className="max-w-full h-64 object-cover rounded-lg mx-auto"
                        />
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                          <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                            <Upload className="mr-2 h-4 w-4" />
                            Change Image
                          </Button>
                          <Button onClick={handleAnalyze} disabled={isAnalyzing}>
                            {isAnalyzing ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                                Analyzing...
                              </>
                            ) : (
                              <>
                                <Eye className="mr-2 h-4 w-4" />
                                Analyze Disease
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Camera className="h-16 w-16 text-muted-foreground/50 mx-auto" />
                        <div className="space-y-2">
                          <h3 className="text-lg font-semibold">Upload Plant Image</h3>
                          <p className="text-sm text-muted-foreground">
                            Choose an image from your device or take a photo with your camera
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                          <Button onClick={() => fileInputRef.current?.click()}>
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Image
                          </Button>
                          <Button variant="outline" onClick={handleCameraCapture}>
                            <Camera className="mr-2 h-4 w-4" />
                            Take Photo
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    capture="environment"
                  />

                  {/* Tips */}
                  <Alert>
                    <Leaf className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Tips for best results:</strong> Take clear, well-lit photos of affected leaves. Include
                      multiple angles if possible. Avoid blurry or dark images.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* How it Works */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <span>How It Works</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Image Analysis</h4>
                        <p className="text-sm text-muted-foreground">
                          Our AI analyzes leaf patterns, discoloration, and disease symptoms
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Disease Identification</h4>
                        <p className="text-sm text-muted-foreground">
                          Match symptoms against our database of 100+ plant diseases
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Treatment Plan</h4>
                        <p className="text-sm text-muted-foreground">
                          Receive specific treatment and prevention recommendations
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {showResults && detection ? (
                <>
                  {/* Detection Result */}
                  <Card className="border-2 border-primary/20">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center space-x-2">
                          <AlertTriangle className="h-5 w-5 text-primary" />
                          <span>Disease Detected</span>
                        </CardTitle>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="bg-primary/10 text-primary">
                            {detection.confidence}% Confidence
                          </Badge>
                          <Badge className={getSeverityColor(detection.severity)}>
                            {getSeverityIcon(detection.severity)}
                            <span className="ml-1">{detection.severity} Risk</span>
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-primary mb-2">{detection.name}</h3>
                        <p className="text-muted-foreground">{detection.description}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <span className="text-sm font-medium">Affects:</span>
                        {detection.affectedCrops.map((crop, index) => (
                          <Badge key={index} variant="outline">
                            {crop}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Symptoms */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Eye className="h-5 w-5 text-primary" />
                        <span>Symptoms</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {detection.symptoms.map((symptom, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Causes */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <AlertTriangle className="h-5 w-5 text-orange-600" />
                        <span>Common Causes</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {detection.causes.map((cause, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Treatment */}
                  <Card className="border-2 border-green-200">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Leaf className="h-5 w-5 text-green-600" />
                        <span>Treatment Plan</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {detection.treatments.map((treatment, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{treatment}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Prevention */}
                  <Card className="border-2 border-blue-200">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Shield className="h-5 w-5 text-blue-600" />
                        <span>Prevention Tips</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {detection.prevention.map((tip, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <Shield className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card className="border-dashed border-2 border-muted-foreground/25">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <Eye className="h-12 w-12 text-muted-foreground/50" />
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-muted-foreground">No Analysis Yet</h3>
                      <p className="text-sm text-muted-foreground">
                        Upload an image of your plant to get instant disease detection and treatment recommendations.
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
