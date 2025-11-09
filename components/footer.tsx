import Link from "next/link"
import { Leaf, Facebook, Twitter, Instagram, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">Krishi Sarthi</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Smart ML solutions to help farmers at every stage of farming.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link
                href="/services"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Services
              </Link>
              <Link href="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link
                href="/contact"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Services</h3>
            <div className="space-y-2">
              <Link
                href="/services/crop-recommendation"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Crop Recommendation
              </Link>
              <Link
                href="/services/disease-detection"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Disease Detection
              </Link>
              <Link
                href="/services/market-prices"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Market Prices
              </Link>
              <Link
                href="/services/cold-storage"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Cold Storage
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Connect</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">© 2025 Krishi Sarthi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
