import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Globe, BookOpen, Heart, Star, CheckCircle, Phone, Sparkles, ArrowRight } from "lucide-react"

export default function AboutPage() {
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
                <Heart className="w-4 h-4 mr-2" />
                Passionate About French Education Since 2012
              </div>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-8 text-balance animate-slide-up">
              About <span className="gradient-text">Elite French Tutoring</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed animate-fade-in delay-300">
              Elite French Tutoring is a specialist language learning company with a passion for helping learners of all
              abilities speak with confidence and clarity. We believe that learning French should be an enriching,
              personalized journey that opens doors to new opportunities.
            </p>

            <div className="animate-scale-in delay-500">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-10 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
              >
                Start Your Journey Today
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Founded in 2012, Elite French Tutoring emerged from a simple yet powerful vision: to make French
                  language learning accessible, effective, and enjoyable for everyone. What started as a small tutoring
                  service in New York has grown into a premier language education company serving students worldwide.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our journey began when our founder recognized the gap between traditional classroom learning and the
                  personalized attention students truly needed to master French. By focusing on individual learning
                  styles and creating customized curricula, we've helped over 1,000 students achieve their French
                  language goals.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we continue to innovate in language education, combining time-tested pedagogical methods with
                  modern technology to deliver exceptional results for our students.
                </p>
              </div>
              <div className="animate-fade-in delay-200">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-serif font-bold gradient-text mb-2">2012</div>
                      <p className="text-sm text-muted-foreground">Year Founded</p>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-serif font-bold gradient-text mb-2">1000+</div>
                      <p className="text-sm text-muted-foreground">Students Taught</p>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-serif font-bold gradient-text mb-2">15+</div>
                      <p className="text-sm text-muted-foreground">Expert Tutors</p>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-serif font-bold gradient-text mb-2">8</div>
                      <p className="text-sm text-muted-foreground">Programs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distinguished Clientele Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6 animate-fade-in">
              Distinguished Clientele
            </h2>
            <p className="text-xl text-muted-foreground mb-12 animate-fade-in delay-200">
              Trusted by professionals, executives, and leaders across New York and beyond
            </p>

            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20 rounded-2xl p-8 mb-12 animate-fade-in delay-300">
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our clients have included a <strong className="text-foreground">District Attorney for Manhattan</strong>
                , <strong className="text-foreground">CEOs</strong>, the author of several{" "}
                <strong className="text-foreground">New York Times best sellers</strong>,{" "}
                <strong className="text-foreground">Ivy League professors</strong>,{" "}
                <strong className="text-foreground">medical doctors</strong>, a successful{" "}
                <strong className="text-foreground">New York restaurateur and chef</strong>, representatives of{" "}
                <strong className="text-foreground">foreign Missions to the United Nations</strong>, and many others.
              </p>
              <p className="text-muted-foreground">
                This diverse group of accomplished professionals chose Elite French Tutoring because they recognized the
                value of personalized, high-quality language instruction that fits their demanding schedules and
                ambitious goals.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 animate-fade-in delay-500">
              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift bg-background/50 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">Business Leaders</h3>
                  <p className="text-muted-foreground text-sm">
                    CEOs, executives, and entrepreneurs expanding their global reach
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift bg-background/50 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">Academics</h3>
                  <p className="text-muted-foreground text-sm">
                    Professors, researchers, and authors enhancing their scholarly pursuits
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift bg-background/50 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">Diplomats</h3>
                  <p className="text-muted-foreground text-sm">International representatives and UN mission members</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Our Teaching Philosophy</h2>
              <p className="text-xl text-muted-foreground">
                Personalized learning that adapts to your unique style and goals
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h3 className="font-serif text-3xl font-bold text-foreground mb-6">Your French Tutor Really Cares</h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Our French courses are designed to adapt to your ever-improving skills so you're tested and extended
                  during every session, led by experienced native French teachers. It's all part of delivering an
                  immersive learning experience that allows you to enjoy the process while making clear improvements.
                </p>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  We believe that effective language learning happens when instruction is tailored to the individual.
                  That's why every lesson is customized to your learning style, pace, and specific objectives.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Personalized Curriculum</h4>
                      <p className="text-muted-foreground text-sm">
                        Every lesson plan is tailored to your specific goals and learning style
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
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Flexible Scheduling</h4>
                      <p className="text-muted-foreground text-sm">
                        Online and in-person options that fit your busy professional schedule
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Immersive Experience</h4>
                      <p className="text-muted-foreground text-sm">
                        Cultural context and real-world applications in every lesson
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="animate-fade-in delay-200">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
                  <h4 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">
                    What Makes Us Different
                  </h4>
                  <div className="space-y-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground">Small Class Sizes</h5>
                        <p className="text-muted-foreground text-sm">Maximum attention for optimal learning</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <Star className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground">Proven Results</h5>
                        <p className="text-muted-foreground text-sm">Track record of student success since 2012</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <Heart className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground">Passionate Teachers</h5>
                        <p className="text-muted-foreground text-sm">Educators who truly care about your progress</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6 animate-fade-in">Our Values</h2>
            <p className="text-xl text-muted-foreground mb-12 animate-fade-in delay-200">
              The principles that guide everything we do
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in delay-300 bg-background/50 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-4">Excellence</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We maintain the highest standards in everything we do, from curriculum design to instructor
                    selection, ensuring our students receive world-class French education.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in delay-400 bg-background/50 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-4">Personalization</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every student is unique, and so is their learning journey. We create customized programs that adapt
                    to individual goals, schedules, and learning preferences.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in delay-500 bg-background/50 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-4">Sustainability</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We're passionate supporters of green causes and eco-friendly initiatives. We believe in making a
                    positive impact on both our students and the environment.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in delay-600 bg-background/50 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-4">Accessibility</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Quality French education should be accessible to everyone. We offer flexible online and in-person
                    options to serve students worldwide.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="animate-fade-in delay-700">
              <p className="text-lg text-muted-foreground mb-8">
                By taking a focused and customized approach to learning, we give you everything you need to excel at any
                age. Just what you'd expect from a team of specialists who have helped thousands of people master French
                since 2012.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">Ready to Begin Your French Journey?</h2>
          <p className="text-xl mb-8">Join the distinguished professionals who trust Elite French Tutoring</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Schedule Free Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call (212) 470-2128
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
