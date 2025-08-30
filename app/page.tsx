import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  Users,
  Award,
  BookOpen,
  CheckCircle,
  Globe,
  Sparkles,
  ArrowRight,
} from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative py-32 bg-gradient-to-br from-background via-card to-background overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/8 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/8 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-glow"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="animate-fade-in">
              <div className="inline-flex items-center px-6 py-3 glass-card rounded-full text-primary font-medium text-sm mb-8 hover-lift">
                <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
                Premium French Education Since 2012
                <div className="w-2 h-2 bg-primary rounded-full ml-3 animate-pulse"></div>
              </div>
            </div>

            <h1 className="font-serif text-6xl md:text-8xl font-bold text-foreground mb-10 text-balance animate-slide-up text-luxury">
              The Fastest & Most Effective Way to Learn French,
              <span className="gradient-text block mt-4 animate-glow"> Hands Down!</span>
            </h1>

            <div className="space-y-8 mb-16 animate-fade-in delay-300">
              <p className="text-3xl text-muted-foreground font-medium text-luxury">
                Embrace New Opportunities with Exceptional French Tutoring NYC
              </p>
              <p className="text-xl text-muted-foreground text-premium">
                Custom Teaching • Flexible Learning • Accelerated Progress
              </p>

              <div className="glass-card border border-primary/30 rounded-3xl p-8 inline-block backdrop-blur-sm luxury-shadow hover-lift">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse gold-glow"></div>
                  <p className="text-primary font-bold text-2xl gradient-text">You Qualify for a FREE Consultation!</p>
                </div>
                <p className="text-sm text-muted-foreground font-medium">Limited spots available this month</p>
              </div>
            </div>

            <p className="text-2xl text-muted-foreground mb-16 max-w-5xl mx-auto text-pretty leading-relaxed animate-fade-in delay-500 text-luxury">
              Your life-changing language journey starts HERE with expert French tutoring designed to suit your needs,
              whether you are in New York or looking for French lessons near me.
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center mb-12 animate-scale-in delay-700">
              <Button
                size="lg"
                className="btn-luxury bg-gradient-to-r from-primary via-primary to-secondary hover:from-primary/90 hover:via-primary/95 hover:to-secondary/90 text-white font-bold px-12 py-6 text-xl luxury-shadow hover:shadow-2xl transition-all duration-500 hover:scale-105 group gold-glow"
              >
                Book My 20-minute Consultation NOW
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="btn-luxury border-2 border-primary text-primary hover:bg-primary hover:text-white bg-transparent px-12 py-6 text-xl hover:scale-105 transition-all duration-500 group luxury-shadow"
              >
                <Phone className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                Call (212) 470-2128
              </Button>
            </div>

            <div className="text-center space-y-4 animate-fade-in delay-1000">
              <div className="flex items-center justify-center space-x-8 text-base text-muted-foreground">
                <div className="flex items-center glass-effect px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3 animate-pulse"></div>
                  Private Tailored French Tutoring
                </div>
                <div className="flex items-center glass-effect px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-secondary rounded-full mr-3 animate-pulse"></div>
                  NYC Courses
                </div>
              </div>
              <p className="text-base text-muted-foreground font-medium">
                Beginners, Intermediate, Advanced • Established 2012 • 1000+ Successful Students
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="font-serif text-6xl font-bold text-foreground mb-8 text-luxury">
              Tried & Trusted Around the World
            </h2>
            <p className="text-3xl text-muted-foreground text-premium">
              Enjoy Stress-Free Learning with Custom French Classes
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <p className="text-2xl text-muted-foreground mb-16 text-center leading-relaxed animate-fade-in delay-200 text-luxury">
              At Elite French Tutoring, we specialize in delivering fully customized French tutoring NYC and French
              language classes near me to learners of all ages and abilities. Whether you're based in New York,
              Washington D.C., or anywhere else in the world, we offer a learning experience unlike any other.
            </p>

            <div className="grid md:grid-cols-3 gap-10 mb-16">
              <div className="text-center hover-lift animate-fade-in delay-300">
                <div className="glass-card p-8 rounded-3xl luxury-shadow">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl flex items-center justify-center mx-auto mb-8 gold-glow">
                    <Globe className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold mb-6 text-luxury">Flexible Online Learning</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Perfect for those seeking French tutoring and French lessons near me, delivered anywhere in the
                    world at times to suit you.
                  </p>
                </div>
              </div>

              <div className="text-center hover-lift animate-fade-in delay-500">
                <div className="glass-card p-8 rounded-3xl luxury-shadow">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl flex items-center justify-center mx-auto mb-8 gold-glow">
                    <Clock className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold mb-6 text-luxury">Personally Paced Sessions</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Allow you to achieve results faster than you can believe.
                  </p>
                </div>
              </div>

              <div className="text-center hover-lift animate-fade-in delay-700">
                <div className="glass-card p-8 rounded-3xl luxury-shadow">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl flex items-center justify-center mx-auto mb-8 gold-glow">
                    <Users className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold mb-6 text-luxury">Private Sessions</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Available in-home for learners in New York and Washington D.C.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center animate-scale-in delay-1000">
              <Button
                size="lg"
                className="btn-luxury bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold px-12 py-6 text-xl luxury-shadow hover:shadow-2xl transition-all duration-500 hover:scale-105 gold-glow"
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-5xl font-bold text-foreground mb-6">
              Our French Classes Accelerate Learning For:
            </h2>
            <p className="text-xl text-muted-foreground">Tailored programs for every learner</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="border-border hover:shadow-2xl transition-all duration-300 text-center hover-lift animate-fade-in bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8 pb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Users className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">Adults</h3>
                <p className="text-muted-foreground">Professional development and personal enrichment</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 text-center hover-lift animate-fade-in delay-200 bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8 pb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <BookOpen className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">Children</h3>
                <p className="text-muted-foreground">K1-12 students building language foundations</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 text-center hover-lift animate-fade-in delay-400 bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8 pb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">Companies</h3>
                <p className="text-muted-foreground">Corporate training and business French</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 text-center hover-lift animate-fade-in delay-600 bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8 pb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Globe className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">Online</h3>
                <p className="text-muted-foreground">Flexible virtual learning worldwide</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center animate-fade-in delay-800">
            <h3 className="font-serif text-3xl font-bold text-foreground mb-8">
              Learn Faster with a Truly Elite Approach
            </h3>
            <p className="text-xl text-muted-foreground mb-10">
              Contact Us to Schedule a Call or Request More Information:
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="tel:(212) 470-2128"
                className="text-3xl font-bold gradient-text hover:scale-105 transition-transform"
              >
                (212) 470-2128
              </a>
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-10 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Schedule Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 space-y-16">
          {/* Adult French Classes */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                Open New Doors With Adult French Classes
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                At Elite French Tutoring we specialize in delivering fully customized French courses to learners of all
                ages and abilities. Whether you're based in New York, Washington D.C. or anywhere else in the world, we
                offer a learning experience unlike any other.
              </p>
              <div className="space-y-4 mb-6">
                <h4 className="font-semibold text-foreground">Time to Broaden your horizons?</h4>
                <p className="text-muted-foreground">
                  Your French tutor will do all of the following online for FREE in as little as 10 minutes:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Listen to your goals
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Gauge your proficiency
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Get to know how you learn
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Record your preferred time and date
                  </li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Learn More
                </Button>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Schedule a Free Consultation
                </Button>
              </div>
            </div>
            <div className="bg-card p-8 rounded-lg">
              <Image
                src="/professional-adult-learning-french-with-tutor-in-e.png"
                alt="Adult French Classes"
                width={500}
                height={400}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>

          {/* French Classes for Children */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 bg-card p-8 rounded-lg">
              <Image
                src="/children-learning-french-in-engaging-classroom-env.png"
                alt="French Classes for Children"
                width={500}
                height={400}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                Empower the Next Generation with French Classes For Children
              </h2>
              <p className="text-lg text-muted-foreground mb-6">Ready to give your children the best?</p>
              <p className="text-muted-foreground mb-6">
                No matter where your child is within grades K1-12, learning a second language is a skill that can set
                them up for the rest of their life. Not only is it great for comprehension, confidence and
                concentration, taking a French course is also rewarding and enjoyable. Whether a complete beginner or an
                aspiring fluent speaker, we provide the targeted tuition that makes all the difference.
              </p>
              <div className="space-y-4 mb-6">
                <p className="text-muted-foreground">
                  Your French tutor will do all of the following online for FREE in as little as 10 minutes:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Listen to your goals
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Gauge your proficiency
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Get to know how you learn
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Record your preferred time and date
                  </li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Learn More
                </Button>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Schedule a Free Consultation
                </Button>
              </div>
            </div>
          </div>

          {/* Corporate French */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                Grow Your Career with French Classes For Professionals
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Here at Elite French Tutoring we understand the importance of connecting and making the perfect first
                impression. Our professional French courses are designed to help aspirational individuals navigate new
                opportunities in the business and corporate worlds, and all in the shortest possible time.
              </p>
              <p className="text-muted-foreground mb-6">
                Whether private, online or in-person, we will deliver precisely what you need to succeed. When you're
                ready to secure a promotion or widen your skillset, we're always right here.
              </p>
              <div className="space-y-4 mb-6">
                <h4 className="font-semibold text-foreground">Want to improve your prospects?</h4>
                <p className="text-muted-foreground">
                  Your French tutor will do all of the following online for FREE in as little as 10 minutes:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Listen to your professional goals
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Gauge your language proficiency
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Get to know how you learn most efficiently
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Record your preferred time and date
                  </li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Learn More
                </Button>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Boost your career with a click
                </Button>
              </div>
            </div>
            <div className="bg-card p-8 rounded-lg">
              <Image
                src="/business-professionals-learning-french-in-corporat.png"
                alt="Corporate French Classes"
                width={500}
                height={400}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">About Elite French Tutoring</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Elite French Tutoring is a specialist language learning company with a passion for helping learners of all
              abilities speak with confidence and clarity.
            </p>
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 mb-8">
              <p className="text-muted-foreground mb-4">
                Our clients have included a <strong>District Attorney for Manhattan</strong>, <strong>CEOs</strong>, the
                author of several <strong>New York Times best sellers</strong>,<strong> Ivy League professors</strong>,{" "}
                <strong>medical doctors</strong>, a successful <strong>New York restaurateur and chef</strong>,
                representatives of <strong>foreign Missions to the United Nations</strong>, and many others.
              </p>
            </div>
            <p className="text-lg text-muted-foreground">
              By taking a focused and customized approach to learning, we give you everything you need to excel at any
              age. Just what you'd expect from a team of specialists who have helped thousands of people master French
              since 2012.
            </p>
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section id="methodology" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Your New French Tutor Really Cares</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our French courses are designed to adapt to your ever-improving skills so you're tested and extended
              during every session, led by experienced native French teachers. It's all part of delivering an immersive
              learning experience that allows you to enjoy the process while making clear improvements.
            </p>
            <p className="text-muted-foreground">
              And because we care about making a difference in more ways than one, we're also passionate supporters of
              green causes and eco-friendly initiatives. We feel it's the least we can do when giving back has never
              mattered more.
            </p>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-5xl font-bold text-foreground mb-6">Testimonials</h2>
            <p className="text-2xl text-muted-foreground">Discover why professionals choose Elite French Tutoring</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "Élodie is engaging, extremely professional and fun to work with… our French in a month has already
                  improved A LOT… I couldn't be happier… strongly recommend him…"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold">GG</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Gioia Grabos</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "François was excellent… talked politics, culture… exactly what I needed… flexible… smart…"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold">CM</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Carlin Meyer</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "He is an exceptional French tutor… native of France… pays great attention to proper pronunciation…
                  highest recommendation."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold">AS</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Anthony Salvia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "Cyril works with my fourteen year old weekly… excellent tutor… knowledge and grammar improved… very
                  engaging… highly recommend."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold">GW</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Grace Wilson</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "Raphaël… discussing topics from theater, film… makes learning French fun… patient, always on time…
                  highly recommend."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold">TK</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Tamas Koncz</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "Pierre… pushes to challenge you… I've progressed a significant amount… personable…"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold">AB</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Alexa Basciano</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">Unlock Your True Potential</h2>
          <p className="text-xl mb-2">Elite Language Solutions For Everyone</p>
          <p className="text-lg mb-6">Adults | Businesses | Students | Children</p>
          <div className="bg-white/10 rounded-lg p-6 inline-block mb-8">
            <p className="text-xl font-semibold">You qualify for a FREE virtual assessment TODAY</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
            >
              Book NOW, Improve TOMORROW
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

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Begin Your French Journey</h2>
              <p className="text-xl text-muted-foreground">
                Contact us today to schedule your personalized consultation
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-serif text-2xl font-semibold mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-primary mr-3" />
                    <span>(212) 470-2128</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-primary mr-3" />
                    <span>andrei@elitefrenchtutoring.com</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-primary mr-3" />
                    <span>253 Parkside Avenue, Brooklyn, NY 11226</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-primary mr-3" />
                    <span>Monday - Saturday: 9AM - 8PM</span>
                  </div>
                </div>
              </div>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="font-serif">Schedule Consultation</CardTitle>
                  <CardDescription>
                    Book your complimentary consultation to discuss your French learning goals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">First Name</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-border rounded-md bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full px-3 py-2 border border-border rounded-md bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        className="w-full px-3 py-2 border border-border rounded-md bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Message (Optional)</label>
                      <textarea
                        rows={3}
                        className="w-full px-3 py-2 border border-border rounded-md bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Tell us about your French learning goals..."
                      />
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                      Send
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
