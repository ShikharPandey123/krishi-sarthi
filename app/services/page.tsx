import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Leaf, Camera, TrendingUp, MapPin, ArrowRight, CheckCircle } from "lucide-react"

const services = [
  {
    title: "Crop Recommendation",
    description: "Get AI-powered crop suggestions based on your soil data, region, and season for optimal yields.",
    icon: Leaf,
    href: "/services/crop-recommendation",
    features: ["Soil analysis", "Climate matching", "Yield prediction", "Profitability analysis"],
    status: "Available",
  },
  {
    title: "Plant Disease Detection",
    description: "Upload photos of your plants to instantly identify diseases and get treatment recommendations.",
    icon: Camera,
    href: "/services/disease-detection",
    features: ["Instant diagnosis", "Treatment plans", "Prevention tips", "Disease database"],
    status: "Available",
  },
  {
    title: "Market Price Analysis",
    description: "Track real-time crop prices across different markets to make informed selling decisions.",
    icon: TrendingUp,
    href: "/services/market-prices",
    features: ["Live pricing", "Price trends", "Market comparison", "Profit calculator"],
    status: "Available",
  },
  {
    title: "Cold Storage Locator",
    description: "Find nearby cold storage facilities to preserve your harvest and reduce post-harvest losses.",
    icon: MapPin,
    href: "/services/cold-storage",
    features: ["Location mapping", "Capacity info", "Contact details", "Booking system"],
    status: "Available",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-3xl lg:text-4xl font-bold text-balance">Our ML-Powered Services</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Comprehensive tools designed to support farmers at every stage of the agricultural process. Each service
            uses advanced machine learning to provide accurate, actionable insights.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
            >
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <div className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    {service.status}
                  </div>
                </div>
                <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <Button className="w-full group-hover:bg-primary/90 transition-colors" asChild>
                  <Link href={service.href}>
                    Try {service.title}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center space-y-6">
          <Card className="max-w-4xl mx-auto border-2">
            <CardHeader>
              <CardTitle className="text-2xl">How Our ML Services Work</CardTitle>
              <CardDescription className="text-base">
                Our platform combines multiple data sources and advanced algorithms to provide accurate recommendations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  <h3 className="font-semibold">Data Collection</h3>
                  <p className="text-sm text-muted-foreground">
                    Input your soil, climate, and location data through our user-friendly forms
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <h3 className="font-semibold">ML Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Our algorithms analyze your data against thousands of successful farming patterns
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-primary font-bold">3</span>
                  </div>
                  <h3 className="font-semibold">Actionable Results</h3>
                  <p className="text-sm text-muted-foreground">
                    Receive personalized recommendations with confidence scores and practical tips
                  </p>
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
