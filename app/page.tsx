import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Zap, Globe, Smartphone, Shield } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src="/logo.svg" alt="Oakridge & Co" className="h-10 w-auto" />
              <span className="text-2xl font-bold text-gray-900">Oakridge & Co</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">
                About
              </Link>
              <Link href="#services" className="text-gray-600 hover:text-gray-900 transition-colors">
                Services
              </Link>
              <Link href="#expertise" className="text-gray-600 hover:text-gray-900 transition-colors">
                Expertise
              </Link>
              <Link href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                Contact
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <Badge variant="outline" className="mb-6 text-emerald-700 border-emerald-200">
              Investment & Consulting Excellence
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Accelerating Innovation in <span className="text-emerald-600">Deep Tech</span> &{" "}
              <span className="text-emerald-600">Digital Transformation</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We partner with visionary companies at the intersection of deep technology, web3, telecommunications, and
              inclusive innovation to drive meaningful digital transformation and sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Bridging Capital and Expertise</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Oakridge & Co uniquely combines strategic investment with deep technical consulting expertise. We don't
              just fund innovation—we actively participate in building the future of technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Dual Approach</h3>
              <p className="text-gray-600 mb-6">
                As both investors and consultants, we bring a unique perspective to the technology landscape. Our team
                combines decades of operational experience with deep technical knowledge across emerging technology
                sectors.
              </p>
            </div>
            <div className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-6 w-6 text-emerald-600" />
                    <CardTitle className="text-xl">Strategic Investment</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Funding breakthrough technologies with long-term vision and strategic partnerships.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Users className="h-6 w-6 text-emerald-600" />
                    <CardTitle className="text-xl">Expert Consulting</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Hands-on guidance for digital transformation initiatives and technology strategy.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Investment & Consulting Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer comprehensive support across the entire technology lifecycle, from early-stage investment to
              enterprise digital transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-8 w-8 text-emerald-600" />
                  <CardTitle className="text-2xl">Strategic Investment</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base">
                  We invest in breakthrough technologies and visionary teams building the future of digital innovation.
                </CardDescription>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span>Seed to Series B funding</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span>Strategic partnerships and market access</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span>Board advisory and governance</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span>Exit strategy planning</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8 text-emerald-600" />
                  <CardTitle className="text-2xl">Digital Consulting</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base">
                  Expert guidance for enterprises navigating complex digital transformation challenges.
                </CardDescription>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span>Technology strategy and roadmapping</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span>Digital transformation planning</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span>Innovation lab development</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span>Technical due diligence</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section id="expertise" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Areas of Expertise</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Deep domain knowledge across the most transformative technology sectors shaping our future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <Zap className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle className="text-xl">Deep Tech</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  AI/ML, quantum computing, advanced materials, biotechnology, and breakthrough scientific innovations.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <Globe className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle className="text-xl">Web3 & Blockchain</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Decentralized technologies, DeFi, NFTs, DAOs, and the next generation of internet infrastructure.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <Smartphone className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle className="text-xl">Telecommunications</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  5G/6G networks, edge computing, IoT infrastructure, and next-generation connectivity solutions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle className="text-xl">Inclusive Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Accessibility solutions, digital equity initiatives, and technologies that bridge societal gaps.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Vision?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Whether you're seeking investment or consulting expertise, we're here to help you navigate the complex
              landscape of emerging technologies.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">For Entrepreneurs</CardTitle>
                  <CardDescription className="text-gray-300">
                    Seeking investment or strategic partnership
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Submit Your Pitch</Button>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">For Enterprises</CardTitle>
                  <CardDescription className="text-gray-300">
                    Looking for digital transformation consulting
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Schedule Consultation</Button>
                </CardContent>
              </Card>
            </div>

            <div className="border-t border-gray-700 pt-8">
              <div className="grid md:grid-cols-2 gap-8 text-center">
                <div>
                  <h4 className="font-semibold mb-2">Email</h4>
                  <p className="text-gray-300">transform@oakridge.partners</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Location</h4>
                  <p className="text-gray-300">Zug, Switzerland</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <img src="/logo.svg" alt="Oakridge & Co" className="h-6 w-auto" />
              <span className="text-lg font-semibold text-white">Oakridge & Co</span>
            </div>
            <div className="text-sm">© 2024 Oakridge & Co. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
