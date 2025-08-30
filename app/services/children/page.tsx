import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Phone, Sparkles, ArrowRight, BookOpen, Users, Star, Heart } from "lucide-react"
import Image from "next/image"

export default function ChildrenFrenchPage() {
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
              <div className="order-2 md:order-1 animate-fade-in">
                <div className="bg-card p-8 rounded-2xl shadow-xl">
                  <Image
                    src="/children-learning-french-in-engaging-classroom-env.png"
                    alt="French Classes for Children - Engaging learning environment"
                    width={500}
                    height={400}
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>

              <div className="order-1 md:order-2 animate-fade-in delay-200">
                <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary font-medium text-sm mb-6">
                  <BookOpen className="w-4 h-4 mr-2" />
                  K1-12 French Education
                </div>

                <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                  Empower the Next Generation with <span className="gradient-text">French Classes For Children</span>
                </h1>

                <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                  Ready to give your children the best?
                </p>

                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  No matter where your child is within grades K1-12, learning a second language is a skill that can set
                  them up for the rest of their life. Not only is it great for comprehension, confidence and
                  concentration, taking a French course is also rewarding and enjoyable.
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
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Children */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Why French for Children?</h2>
            <p className="text-xl text-muted-foreground">
              Give your child the gift of bilingualism and all the cognitive, academic, and social benefits it brings
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Academic Excellence</h3>
                <p className="text-muted-foreground text-sm">
                  Bilingual children often outperform monolingual peers in standardized tests and problem-solving
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Social Skills</h3>
                <p className="text-muted-foreground text-sm">
                  Learning French enhances communication skills and cultural awareness from an early age
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Confidence Building</h3>
                <p className="text-muted-foreground text-sm">
                  Mastering a second language builds self-esteem and confidence in young learners
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Cognitive Development</h3>
                <p className="text-muted-foreground text-sm">
                  Language learning enhances memory, multitasking abilities, and creative thinking
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Age-Appropriate Programs */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Age-Appropriate French Programs</h2>
              <p className="text-xl text-muted-foreground">
                Tailored curriculum designed specifically for each developmental stage
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift">
                <CardContent className="pt-8 pb-6">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">K-2</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold mb-3">Early Elementary</h3>
                  </div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Songs, games, and storytelling
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Basic vocabulary and phrases
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Interactive play-based learning
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Cultural activities and crafts
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift">
                <CardContent className="pt-8 pb-6">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">3-8</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold mb-3">Elementary</h3>
                  </div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Reading and writing fundamentals
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Grammar introduction
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Conversation practice
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      French culture exploration
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-xl transition-all duration-300 hover-lift">
                <CardContent className="pt-8 pb-6">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">9-12</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold mb-3">Middle & High School</h3>
                  </div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Advanced grammar and syntax
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Literature and composition
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      Exam preparation (AP, DELF)
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      College readiness
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Free Assessment */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Free Assessment for Your Child</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Your French tutor will do all of the following online for FREE in as little as 10 minutes:
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Listen to your child's learning goals</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Gauge their current French proficiency</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Understand their learning style</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Record preferred schedule</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">Create an age-appropriate learning plan</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Book Free Assessment
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    Learn About Our Teaching Methods
                  </Button>
                </div>
              </div>

              <div className="animate-fade-in delay-200">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">
                    What Parents Love About Our Program:
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-background/50 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Engaging & Fun</h4>
                      <p className="text-muted-foreground text-sm">
                        Interactive lessons that keep children excited about learning French
                      </p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Flexible Scheduling</h4>
                      <p className="text-muted-foreground text-sm">
                        Lessons that fit around school schedules and family activities
                      </p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Progress Tracking</h4>
                      <p className="text-muted-foreground text-sm">
                        Regular updates on your child's progress and achievements
                      </p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Native Speakers</h4>
                      <p className="text-muted-foreground text-sm">
                        Authentic pronunciation and cultural insights from native French teachers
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
          <h2 className="font-serif text-4xl font-bold mb-4">Give Your Child the Gift of French</h2>
          <p className="text-xl mb-8">Start their bilingual journey today with a free assessment</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
            >
              Schedule Free Assessment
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
