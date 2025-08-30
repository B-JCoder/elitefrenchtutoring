import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, Award, Globe, Monitor, GraduationCap, CheckCircle, Sparkles, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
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
                <Sparkles className="w-4 h-4 mr-2" />
                Comprehensive French Learning Solutions
              </div>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-8 text-balance animate-slide-up">
              Our <span className="gradient-text">French Classes</span> Accelerate Learning
            </h1>

            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed animate-fade-in delay-300">
              Discover our comprehensive range of French language programs designed to meet the unique needs of every
              learner, from children to corporate executives.
            </p>

            <div className="animate-scale-in delay-500">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-10 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
              >
                Schedule Free Consultation
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Tailored Programs for Every Learner</h2>
            <p className="text-xl text-muted-foreground">Choose the program that best fits your goals and schedule</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in bg-background/50 backdrop-blur-sm group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-serif text-2xl">Adult French Classes</CardTitle>
                <CardDescription>Professional development and personal enrichment</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  Customized French courses for working professionals, retirees, and adult learners seeking to expand
                  their horizons.
                </p>
                <Link href="/services/adults">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in delay-200 bg-background/50 backdrop-blur-sm group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-serif text-2xl">French for Children</CardTitle>
                <CardDescription>K1-12 students building language foundations</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  Engaging and age-appropriate French lessons that make learning fun while building strong language
                  foundations.
                </p>
                <Link href="/services/children">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in delay-400 bg-background/50 backdrop-blur-sm group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-serif text-2xl">Corporate Training</CardTitle>
                <CardDescription>Business French for companies and teams</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  Professional French training programs designed to enhance your team's global communication
                  capabilities.
                </p>
                <Link href="/services/corporate">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in delay-600 bg-background/50 backdrop-blur-sm group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Globe className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-serif text-2xl">Online French Lessons</CardTitle>
                <CardDescription>Flexible virtual learning worldwide</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  High-quality French instruction delivered online with the same personalized attention as in-person
                  classes.
                </p>
                <Link href="/services/online">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in delay-800 bg-background/50 backdrop-blur-sm group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-serif text-2xl">DELF/DALF Prep</CardTitle>
                <CardDescription>Official French certification preparation</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  Comprehensive preparation for DELF and DALF examinations with proven success strategies.
                </p>
                <Link href="/services/delf-dalf">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in delay-1000 bg-background/50 backdrop-blur-sm group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Monitor className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-serif text-2xl">Private Tutoring</CardTitle>
                <CardDescription>One-on-one personalized instruction</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  Completely customized French lessons tailored to your specific goals, schedule, and learning style.
                </p>
                <Link href="/services/private">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Why Choose Elite French Tutoring?</h2>
              <p className="text-xl text-muted-foreground">
                Experience the difference that personalized, professional French instruction makes
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="animate-fade-in">
                <h3 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Learn Faster with a Truly Elite Approach
                </h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  At Elite French Tutoring, we specialize in delivering fully customized French tutoring and language
                  classes to learners of all ages and abilities. Whether you're based in New York, Washington D.C., or
                  anywhere else in the world, we offer a learning experience unlike any other.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Flexible Online Learning</h4>
                      <p className="text-muted-foreground text-sm">
                        Perfect for those seeking French tutoring delivered anywhere in the world at times to suit you
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Personally Paced Sessions</h4>
                      <p className="text-muted-foreground text-sm">
                        Allow you to achieve results faster than you can believe
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Private Sessions</h4>
                      <p className="text-muted-foreground text-sm">
                        Available in-home for learners in New York and Washington D.C.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Native French Instructors</h4>
                      <p className="text-muted-foreground text-sm">
                        Learn from experienced teachers who bring authentic French culture to every lesson
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-8 py-3"
                >
                  Get Started Today
                </Button>
              </div>

              <div className="animate-fade-in delay-200">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
                  <h4 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">
                    Free Consultation Includes:
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground">Listen to your goals</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground">Gauge your proficiency level</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground">Understand how you learn best</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground">Record your preferred schedule</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground">Create a personalized learning plan</span>
                    </div>
                  </div>
                  <div className="mt-8 text-center">
                    <p className="text-primary font-semibold text-lg mb-4">All in just 10-20 minutes!</p>
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Book Your Free Consultation
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">Ready to Start Learning French?</h2>
          <p className="text-xl mb-2">Contact Us to Schedule a Call or Request More Information</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-8">
            <a href="tel:(212) 470-2128" className="text-3xl font-bold text-white hover:scale-105 transition-transform">
              (212) 470-2128
            </a>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
            >
              Schedule Free Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
