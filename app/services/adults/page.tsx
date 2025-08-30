import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Phone, Sparkles, ArrowRight, Users, Clock, Globe, Award } from "lucide-react"
import Image from "next/image"

export default function AdultFrenchPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-background via-card to-background overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary font-medium text-sm mb-6">
                  <Users className="w-4 h-4 mr-2" />
                  Professional French Education
                </div>

                <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                  Open New Doors With <span className="gradient-text">Adult French Classes</span>
                </h1>

                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  At Elite French Tutoring we specialize in delivering fully customized French courses to adult learners
                  of all abilities. Whether you're based in New York, Washington D.C. or anywhere else in the world, we
                  offer a learning experience unlike any other.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-8 py-3 group"
                  >
                    Schedule Free Consultation
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call (212) 470-2128
                  </Button>
                </div>
              </div>

              <div className="animate-fade-in delay-200">
                <div className="bg-card p-8 rounded-2xl shadow-xl">
                  <Image
                    src="/professional-adult-learning-french-with-tutor-in-e.png"
                    alt="Adult French Classes - Professional learning environment"
                    width={500}
                    height={400}
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Time to Broaden Your Horizons?</h2>
            <p className="text-xl text-muted-foreground">
              Discover how our adult French classes can transform your personal and professional opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Career Advancement</h3>
                <p className="text-muted-foreground text-sm">
                  Enhance your professional profile with French language skills valued by global employers
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Cultural Enrichment</h3>
                <p className="text-muted-foreground text-sm">
                  Immerse yourself in French culture, literature, and arts through authentic language learning
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Flexible Schedule</h3>
                <p className="text-muted-foreground text-sm">
                  Learn at your own pace with scheduling that accommodates your busy professional life
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Personalized Approach</h3>
                <p className="text-muted-foreground text-sm">
                  Customized curriculum designed specifically for adult learning styles and goals
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Free Consultation Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                  Your French Tutor Will Do All of This for FREE
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  In as little as 10 minutes, your French tutor will provide a comprehensive assessment and personalized
                  learning plan:
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Listen to your personal and professional goals</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Gauge your current French proficiency level</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Get to know how you learn most effectively</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Record your preferred time and date for lessons</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Create a customized learning roadmap</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Book Free Consultation
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    Learn More About Our Approach
                  </Button>
                </div>
              </div>

              <div className="animate-fade-in delay-200">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">
                    Perfect for Adult Learners Who Want:
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-background/50 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Professional Development</h4>
                      <p className="text-muted-foreground text-sm">
                        Enhance your career prospects with French language skills for international business
                      </p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Travel Preparation</h4>
                      <p className="text-muted-foreground text-sm">
                        Prepare for trips to France, Canada, or other French-speaking destinations
                      </p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Personal Enrichment</h4>
                      <p className="text-muted-foreground text-sm">
                        Explore French literature, cinema, and culture through authentic language learning
                      </p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Academic Goals</h4>
                      <p className="text-muted-foreground text-sm">
                        Prepare for French proficiency exams or university-level French courses
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">Ready to Transform Your Future?</h2>
          <p className="text-xl mb-8">Join hundreds of professionals who have advanced their careers with French</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
            >
              Schedule Your Free Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Today: (212) 470-2128
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
