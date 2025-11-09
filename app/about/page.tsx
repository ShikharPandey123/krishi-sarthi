import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Users, Target, Award, TrendingUp, Shield } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "AI-Powered Recommendations",
    description:
      "Advanced machine learning algorithms analyze soil, climate, and market data to provide personalized crop recommendations.",
  },
  {
    icon: TrendingUp,
    title: "Real-Time Market Data",
    description: "Access live market prices and trends across multiple regions to make informed selling decisions.",
  },
  {
    icon: Shield,
    title: "Disease Detection",
    description:
      "Instant plant disease identification using computer vision technology with treatment recommendations.",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Connect with fellow farmers and agricultural experts for knowledge sharing and support.",
  },
]

const stats = [
  { number: "50,000+", label: "Farmers Served" },
  { number: "95%", label: "Accuracy Rate" },
  { number: "30%", label: "Yield Increase" },
  { number: "24/7", label: "Support Available" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-3xl lg:text-4xl font-bold text-balance">About Krishi Sarthi</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Empowering farmers with cutting-edge technology to increase productivity, reduce losses, and make
            data-driven decisions for sustainable agriculture.
          </p>
        </div>

        {/* Mission Section */}
        <div className="max-w-4xl mx-auto space-y-16">
          <Card className="border-2 border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center space-x-2">
                <Target className="h-6 w-6 text-primary" />
                <span>Our Mission</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                To revolutionize agriculture by making advanced technology accessible to every farmer, helping them
                optimize their operations, increase yields, and build sustainable farming practices for future
                generations.
              </p>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-center">What We Offer</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span>{feature.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-center">Our Impact</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Technology */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center space-x-2">
                <Award className="h-6 w-6 text-primary" />
                <span>Our Technology</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Krishi Sarthi leverages state-of-the-art machine learning models trained on vast datasets of
                agricultural information. Our platform combines:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                  <span>Computer vision for plant disease detection and crop monitoring</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                  <span>Predictive analytics for crop recommendation and yield forecasting</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                  <span>Real-time data integration from weather and market sources</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                  <span>Mobile-first design for accessibility in rural areas</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Team */}
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-bold">Built by Farmers, for Farmers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Our team combines agricultural expertise with cutting-edge technology. We understand the challenges
              farmers face because we've lived them. Every feature is designed with real farming needs in mind.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
