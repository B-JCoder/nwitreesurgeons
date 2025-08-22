"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, CheckCircle, TreePine, Scissors, Trash2, Menu, X, Users } from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const handlePhoneCall = () => {
    window.location.href = "tel:219-427-2476"
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    alert("Thank you for your request! We will contact you soon.")
  }

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Job application submission logic would go here
    alert("Thank you for your application! We will review it and get back to you.")
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center space-x-4">
              <img src="/images/nwi-logo.png" alt="NWI Tree Surgeons Logo" className="h-10 md:h-12 w-auto" />
            </div>

            <nav className="hidden lg:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("jobs")}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
              >
                Jobs
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
              >
                Contact
              </button>
            </nav>

            <div className="hidden md:flex items-center space-x-4 lg:space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-600" />
                <span className="font-medium">219-427-2476</span>
              </div>
              <div className="hidden lg:flex items-center space-x-2">
                <Mail className="h-4 w-4 text-green-600" />
                <span>nwitreesurgeons@gmail.com</span>
              </div>
            </div>

            <button
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors px-2 py-1 text-left"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors px-2 py-1 text-left"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors px-2 py-1 text-left"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("jobs")}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors px-2 py-1 text-left"
                >
                  Jobs
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors px-2 py-1 text-left"
                >
                  Contact
                </button>
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex items-center space-x-2 px-2">
                    <Phone className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-sm">219-427-2476</span>
                  </div>
                  <div className="flex items-center space-x-2 px-2">
                    <Mail className="h-4 w-4 text-green-600" />
                    <span className="text-sm">nwitreesurgeons@gmail.com</span>
                  </div>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url(/images/nwi-hero.jpg)" }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            NWI TREE SURGEONS LLC
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 font-medium px-4">
            North West Indiana's Neighborhood Arborist!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white px-6 md:px-8 py-3 text-base md:text-lg"
              onClick={handlePhoneCall}
            >
              <Phone className="mr-2 h-5 w-5" />
              Call 219-427-2476
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black px-6 md:px-8 py-3 bg-transparent text-base md:text-lg"
              onClick={() => scrollToSection("contact")}
            >
              Schedule Free Estimate
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 px-4">Our Services</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              Professional tree care services with decades of experience and certified expertise
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card className="text-center p-4 md:p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-4 md:pt-6">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Scissors className="h-7 w-7 md:h-8 md:w-8 text-green-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-3">Tree Trimming</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  Professional pruning and trimming to maintain healthy, beautiful trees
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-4 md:p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-4 md:pt-6">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="h-7 w-7 md:h-8 md:w-8 text-green-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-3">Tree Removal</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  Safe and efficient removal of dangerous or unwanted trees
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-4 md:p-6 hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
              <CardContent className="pt-4 md:pt-6">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TreePine className="h-7 w-7 md:h-8 md:w-8 text-green-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-3">Lot Clearing</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  Complete land clearing services for residential and commercial properties
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Credentials */}
          <div className="mt-8 md:mt-12 bg-white rounded-lg p-6 md:p-8 shadow-sm">
            <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-center">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="font-medium text-sm md:text-base">Licensed, Bonded & Insured</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="font-medium text-sm md:text-base">ISA Certified Arborist</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="font-medium text-sm md:text-base">Decades of Experience</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="font-medium text-sm md:text-base">Safety First Priority</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="inline-block bg-green-600 text-white px-4 md:px-6 py-3 rounded-lg font-semibold text-base md:text-lg">
                  FREE ESTIMATES
                </div>
                <p className="text-gray-600 mt-2 text-sm md:text-base">Call today to schedule!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="/images/nwi-about.jpg"
                alt="Professional arborist with chainsaw"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
                About NWI Tree Surgeons
              </h2>
              <h3 className="text-lg md:text-xl font-semibold text-green-600 mb-4">Committed to Excellence</h3>
              <div className="space-y-4 text-gray-600 leading-relaxed text-sm md:text-base">
                <p>
                  NWI Tree Surgeons located in Crown Point, Indiana is a tree service company dedicated to providing the
                  highest level of customer satisfaction!
                </p>
                <p>
                  Our highly trained team members have spent decades developing their skills and expertise and make
                  safety our number one priority.
                </p>
                <p>
                  We are licensed, bonded & insured proudly serving North West Indiana! Call today and schedule a free
                  estimate with one of our certified arborists.
                </p>
              </div>
              <div className="mt-6 flex items-center space-x-2 text-gray-700">
                <MapPin className="h-5 w-5 text-green-600" />
                <span className="font-medium text-sm md:text-base">Crown Point, Indiana</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section id="jobs" className="py-12 md:py-16 lg:py-20 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <Users className="h-7 w-7 md:h-8 md:w-8 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 px-4">
              Come Work With Us
            </h2>
            <h3 className="text-lg md:text-xl font-semibold text-green-600 mb-4">Join the Team</h3>
            <div className="max-w-3xl mx-auto space-y-4 text-gray-600 leading-relaxed text-sm md:text-base px-4">
              <p>
                NWI Tree Surgeons LLC is now hiring professional tree climbing arborists & ground men to join our team.
              </p>
              <p>
                Our goal as a company is to find people who have a passion for trees and share in our common goal of
                offering the highest quality tree care in North West Indiana.
              </p>
              <p>
                All employees who decide to join our team will be paid a living wage. We work to satisfy our clients and
                it shows in the beauty and care we put into our work.
              </p>
            </div>
          </div>

          <Card className="p-4 md:p-8">
            <CardContent className="pt-0">
              <form className="space-y-4 md:space-y-6" onSubmit={handleJobSubmit}>
                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <Input id="firstName" type="text" required className="w-full" placeholder="Enter your first name" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <Input id="lastName" type="text" required className="w-full" placeholder="Enter your last name" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="jobEmail" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input id="jobEmail" type="email" required className="w-full" placeholder="Enter your email" />
                  </div>
                  <div>
                    <label htmlFor="jobPhone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone *
                    </label>
                    <Input id="jobPhone" type="tel" required className="w-full" placeholder="Enter your phone" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-2">
                      Position *
                    </label>
                    <Select required>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="I'm applying for" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tree-climber">Tree Climbing Arborist</SelectItem>
                        <SelectItem value="ground-crew">Ground Crew Member</SelectItem>
                        <SelectItem value="equipment-operator">Equipment Operator</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Available Start Date *
                    </label>
                    <Input id="startDate" type="date" required className="w-full" />
                  </div>
                </div>

                <div>
                  <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-2">
                    Resume
                  </label>
                  <Input
                    id="resume"
                    type="url"
                    className="w-full"
                    placeholder="Add a link to your resume (Google Drive, Dropbox, etc.)"
                  />
                </div>

                <div className="text-center">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white px-8 md:px-12 py-3"
                  >
                    Submit Application
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 px-4">
              Schedule Estimate
            </h2>
            <p className="text-base md:text-lg text-gray-600 px-4">
              Do you have a project in mind? Get in touch today to ensure you get the job done well.
            </p>
          </div>

          <Card className="p-4 md:p-8">
            <CardContent className="pt-0">
              <form className="space-y-4 md:space-y-6" onSubmit={handleContactSubmit}>
                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <Input id="name" type="text" required className="w-full" placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input id="email" type="email" required className="w-full" placeholder="your.email@example.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <Input id="phone" type="tel" required className="w-full" placeholder="(219) 427-2476" />
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <Input id="address" type="text" className="w-full" placeholder="Your property address" />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Details *
                  </label>
                  <Textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full"
                    placeholder="Please describe your tree service needs..."
                  />
                </div>

                <div className="text-center">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white px-8 md:px-12 py-3"
                  >
                    Send Request
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <img
                src="/images/nwi-logo.png"
                alt="NWI Tree Surgeons Logo"
                className="h-12 md:h-16 w-auto mb-4 brightness-0 invert"
              />
              <p className="text-gray-300 text-sm md:text-base">
                North West Indiana's trusted neighborhood arborist, committed to excellence and safety.
              </p>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-300 text-sm md:text-base">
                <li>Tree Trimming</li>
                <li>Tree Removal</li>
                <li>Lot Clearing</li>
                <li>Emergency Tree Service</li>
              </ul>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-3 text-gray-300 text-sm md:text-base">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>219-427-2476</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>nwitreesurgeons@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Crown Point, Indiana</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-gray-400 text-sm md:text-base">
            <p>&copy; 2024 NWI Tree Surgeons LLC. All rights reserved. Licensed, Bonded & Insured.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
