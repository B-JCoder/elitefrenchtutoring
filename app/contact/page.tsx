import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, Sparkles, ArrowRight, MessageCircle, Calendar, Users } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-background via-card to-background overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary font-medium text-sm mb-6">
                <MessageCircle className="w-4 h-4 mr-2" />
                Ready to Start Your French Journey?
              </div>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-8 text-balance animate-slide-up">
              Begin Your <span className="gradient-text">French Journey</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed animate-fade-in delay-300">
              Contact us today to schedule your personalized consultation and discover how Elite French Tutoring can
              help you achieve your language learning goals.
            </p>

            <div className="animate-scale-in delay-500">
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-6 inline-block backdrop-blur-sm mb-8">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  <p className="text-primary font-semibold text-xl">You Qualify for a FREE Consultation!</p>
                </div>
                <p className="text-sm text-muted-foreground">Limited spots available this month</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="animate-fade-in">
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Get in Touch</h2>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                      <a
                        href="tel:(212) 470-2128"
                        className="text-muted-foreground hover:text-primary transition-colors text-lg"
                      >
                        (212) 470-2128
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">Call for immediate assistance</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <a
                        href="mailto:andrei@elitefrenchtutoring.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        andrei@elitefrenchtutoring.com
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">We respond within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Address</h3>
                      <p className="text-muted-foreground">253 Parkside Avenue</p>
                      <p className="text-muted-foreground">Brooklyn, NY 11226</p>
                      <p className="text-sm text-muted-foreground mt-1">In-person lessons available</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Hours</h3>
                      <p className="text-muted-foreground">Monday - Saturday: 9AM - 8PM</p>
                      <p className="text-muted-foreground">Sunday: By appointment</p>
                      <p className="text-sm text-muted-foreground mt-1">Flexible scheduling available</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/20">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-4">Quick Response Guarantee</h3>
                  <p className="text-muted-foreground mb-4">
                    We understand that starting your French learning journey is exciting! That's why we guarantee:
                  </p>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Phone calls answered within 2 rings during business hours
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Email responses within 24 hours
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Free consultation scheduled within 48 hours
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact Form */}
              <div className="animate-fade-in delay-200">
                <Card className="border-border shadow-xl">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl">Schedule Your Free Consultation</CardTitle>
                    <CardDescription className="text-base">
                      Book your complimentary consultation to discuss your French learning goals and get a personalized
                      learning plan.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">First Name *</label>
                          <input
                            type="text"
                            required
                            className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                            placeholder="Your first name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">Last Name *</label>
                          <input
                            type="text"
                            required
                            className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                            placeholder="Your last name"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">Email Address *</label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                          placeholder="your.email@example.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">Phone Number</label>
                        <input
                          type="tel"
                          className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                          placeholder="(555) 123-4567"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">Learning Goals</label>
                        <select className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring transition-colors">
                          <option value="">Select your primary goal</option>
                          <option value="business">Business/Professional French</option>
                          <option value="travel">Travel Preparation</option>
                          <option value="academic">Academic/School Support</option>
                          <option value="personal">Personal Enrichment</option>
                          <option value="exam">DELF/DALF Exam Preparation</option>
                          <option value="children">French for Children</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">Current French Level</label>
                        <select className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring transition-colors">
                          <option value="">Select your level</option>
                          <option value="beginner">Complete Beginner</option>
                          <option value="elementary">Elementary (A1-A2)</option>
                          <option value="intermediate">Intermediate (B1-B2)</option>
                          <option value="advanced">Advanced (C1-C2)</option>
                          <option value="unsure">Not Sure</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">
                          Preferred Learning Format
                        </label>
                        <select className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring transition-colors">
                          <option value="">Select format</option>
                          <option value="online">Online Lessons</option>
                          <option value="in-person">In-Person (NYC/DC)</option>
                          <option value="hybrid">Hybrid (Both)</option>
                          <option value="flexible">Flexible</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">Additional Information</label>
                        <textarea
                          rows={4}
                          className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring transition-colors resize-none"
                          placeholder="Tell us more about your French learning goals, timeline, or any specific requirements..."
                        />
                      </div>

                      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                        <div className="flex items-start">
                          <Calendar className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-foreground mb-1">What Happens Next?</h4>
                            <p className="text-muted-foreground text-sm">
                              After submitting this form, we'll contact you within 24 hours to schedule your free
                              20-minute consultation at a time that works for you.
                            </p>
                          </div>
                        </div>
                      </div>

                      <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Schedule My Free Consultation
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        By submitting this form, you agree to receive communications from Elite French Tutoring. We
                        respect your privacy and will never share your information.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Why Choose Elite French Tutoring?</h2>
            <p className="text-xl text-muted-foreground">
              Join hundreds of satisfied students who have achieved their French learning goals with us
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-4">Distinguished Clientele</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Trusted by CEOs, District Attorneys, NYT bestselling authors, Ivy League professors, and UN mission
                  representatives.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-4">Proven Results</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Over 1,000 successful students since 2012, with personalized curricula that deliver faster results
                  than traditional methods.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-4">Flexible & Convenient</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Online and in-person options with scheduling that fits your busy lifestyle. Learn from anywhere in the
                  world.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">Ready to Start Speaking French?</h2>
          <p className="text-xl mb-8">Don't wait - your French learning journey begins with one conversation</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now: (212) 470-2128
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Send Us a Message
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
