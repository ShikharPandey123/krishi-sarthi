import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WeatherWidget } from "@/components/weather-widget"
import { Leaf, Camera, TrendingUp, MapPin, ArrowRight, CheckCircle } from "lucide-react"

const services = [
  {
    title: "Crop Recommendation",
    description: "Get AI-powered crop suggestions based on your soil data, region, and season for optimal yields.",
    icon: Leaf,
    href: "/services/crop-recommendation",
    features: ["Soil analysis", "Climate matching", "Yield prediction"],
  },
  {
    title: "Plant Disease Detection",
    description: "Upload photos of your plants to instantly identify diseases and get treatment recommendations.",
    icon: Camera,
    href: "/services/disease-detection",
    features: ["Instant diagnosis", "Treatment plans", "Prevention tips"],
  },
  {
    title: "Market Price Analysis",
    description: "Track real-time crop prices across different markets to make informed selling decisions.",
    icon: TrendingUp,
    href: "/services/market-prices",
    features: ["Live pricing", "Price trends", "Market comparison"],
  },
  {
    title: "Cold Storage Locator",
    description: "Find nearby cold storage facilities to preserve your harvest and reduce post-harvest losses.",
    icon: MapPin,
    href: "/services/cold-storage",
    features: ["Location mapping", "Capacity info", "Contact details"],
  },
]

const benefits = [
  "Increase crop yields by up to 30%",
  "Reduce disease-related losses",
  "Optimize fertilizer usage",
  "Access real-time market data",
  "Connect with storage facilities",
  "Make data-driven decisions",
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-background to-secondary/5" />
        <div className="container relative px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance">
                Smart ML Solutions for <span className="text-primary">Modern Farmers</span>
              </h1>
              <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
                Harness the power of machine learning to optimize your farming operations, increase yields, and make
                data-driven decisions at every stage of farming.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/services">
                  Explore Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl font-bold text-balance">Why Choose Krishi Sarthi?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3 text-left">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our ML-Powered Services</h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Comprehensive tools designed to support farmers at every stage of the agricultural process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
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
        </div>
      </section>

      {/* Weather Widget Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <WeatherWidget />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Transform Your Farming?</h2>
            <p className="text-xl text-muted-foreground text-balance">
              Join thousands of farmers who are already using our ML-powered tools to increase productivity and make
              smarter farming decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/services">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
                <Link href="/contact">Contact Support</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
