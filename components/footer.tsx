import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, Star, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="border-b border-background/20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-serif text-3xl font-bold mb-4">Stay Connected with Elite French Tutoring</h3>
            <p className="text-background/80 text-lg mb-8">
              Join our newsletter for one real-life dialogue, one expression, and one verb with translations. Plus, get
              10% off your first order!
            </p>
            <Card className="bg-background/10 border-background/20 max-w-2xl mx-auto">
              <CardContent className="pt-6">
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 text-sm bg-background/10 border border-background/20 rounded-lg text-background placeholder:text-background/60 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-3 text-sm bg-background/10 border border-background/20 rounded-lg text-background placeholder:text-background/60 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    Subscribe & Save 10%
                  </Button>
                </form>
                <p className="text-xs text-background/60 mt-4 text-center">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <Image
                src="/images/logo.png"
                alt="Elite French Tutoring"
                width={280}
                height={100}
                className="h-20 w-auto mb-4 brightness-0 invert"
              />
              <p className="text-background/80 mb-6 text-sm leading-relaxed">
                Premium French language instruction for discerning learners in New York and worldwide. Established 2012.
              </p>

              <div className="space-y-3">
                <div className="flex items-center text-background/80 text-sm">
                  <Phone className="w-4 h-4 mr-2 text-primary" />
                  <a href="tel:(212) 470-2128" className="hover:text-background transition-colors">
                    (212) 470-2128
                  </a>
                </div>
                <div className="flex items-center text-background/80 text-sm">
                  <Mail className="w-4 h-4 mr-2 text-primary" />
                  <a href="mailto:andrei@elitefrenchtutoring.com" className="hover:text-background transition-colors">
                    andrei@elitefrenchtutoring.com
                  </a>
                </div>
                <div className="flex items-start text-background/80 text-sm">
                  <MapPin className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                  <span>
                    253 Parkside Avenue
                    <br />
                    Brooklyn, NY 11226
                  </span>
                </div>
                <div className="flex items-center text-background/80 text-sm">
                  <Clock className="w-4 h-4 mr-2 text-primary" />
                  <span>Mon-Sat: 9AM-8PM</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-serif text-lg font-semibold mb-4">Our Services</h4>
              <ul className="space-y-2 text-background/80 text-sm">
                <li>
                  <Link href="/services/adults" className="hover:text-background transition-colors flex items-center">
                    <CheckCircle className="w-3 h-3 mr-2 text-primary" />
                    Adult French Classes
                  </Link>
                </li>
                <li>
                  <Link href="/services/children" className="hover:text-background transition-colors flex items-center">
                    <CheckCircle className="w-3 h-3 mr-2 text-primary" />
                    French Lessons for Kids
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/corporate"
                    className="hover:text-background transition-colors flex items-center"
                  >
                    <CheckCircle className="w-3 h-3 mr-2 text-primary" />
                    Corporate French Training
                  </Link>
                </li>
                <li>
                  <Link href="/services/online" className="hover:text-background transition-colors flex items-center">
                    <CheckCircle className="w-3 h-3 mr-2 text-primary" />
                    Online French Lessons
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/delf-dalf"
                    className="hover:text-background transition-colors flex items-center"
                  >
                    <CheckCircle className="w-3 h-3 mr-2 text-primary" />
                    DELF DALF Preparation
                  </Link>
                </li>
                <li>
                  <Link href="/services/private" className="hover:text-background transition-colors flex items-center">
                    <CheckCircle className="w-3 h-3 mr-2 text-primary" />
                    Private Tutoring
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-background/80 text-sm">
                <li>
                  <Link href="/about" className="hover:text-background transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about#methodology" className="hover:text-background transition-colors">
                    Our Methodology
                  </Link>
                </li>
                <li>
                  <Link href="/#testimonials" className="hover:text-background transition-colors">
                    Student Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-background transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-background transition-colors">
                    French Learning Blog
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:text-background transition-colors">
                    Free Resources
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-semibold mb-4">What Our Students Say</h4>
              <div className="space-y-4">
                <div className="bg-background/5 rounded-lg p-4 border border-background/10">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-background/80 text-xs mb-2 leading-relaxed">
                    "Extremely professional and fun to work with... our French improved A LOT..."
                  </p>
                  <p className="text-background/60 text-xs">- Gioia G.</p>
                </div>

                <div className="bg-background/5 rounded-lg p-4 border border-background/10">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-background/80 text-xs mb-2 leading-relaxed">
                    "Exceptional tutor... pays great attention to pronunciation... highest recommendation."
                  </p>
                  <p className="text-background/60 text-xs">- Anthony S.</p>
                </div>

                <Link
                  href="/#testimonials"
                  className="inline-flex items-center text-primary hover:text-primary/80 transition-colors text-sm"
                >
                  Read More Reviews →
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 mb-8">
            <div className="text-center">
              <h4 className="font-serif text-lg font-semibold mb-4">Trusted & Accredited</h4>
              <div className="flex flex-wrap justify-center items-center gap-8 text-background/60 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                  <span>Established 2012</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                  <span>1000+ Successful Students</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                  <span>Native French Instructors</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                  <span>Personalized Curriculum</span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright and Legal */}
          <div className="border-t border-background/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-background/80 text-sm">
                <p>&copy; 2025 Elite French Tutoring. All Rights Reserved.</p>
                <p className="text-xs text-background/60 mt-1">
                  Premium French Language Instruction | New York & Worldwide
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-background/80 text-sm">
                <Link href="/contact" className="hover:text-background transition-colors">
                  Contact
                </Link>
                <Link href="/privacy" className="hover:text-background transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-background transition-colors">
                  Terms & Conditions
                </Link>
                <Link href="/sitemap" className="hover:text-background transition-colors">
                  Sitemap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
