"use client"

import { ArrowLeft, MapPin, Award, Target, Heart, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function AboutPage() {
  const router = useRouter()

  const features = [
    {
      icon: MapPin,
      title: "Location-Based Search",
      description: "Find properties using our interactive map and location-based filters",
    },
    {
      icon: Shield,
      title: "Verified Listings",
      description: "All properties are verified to ensure authenticity and quality",
    },
    {
      icon: Zap,
      title: "Instant Notifications",
      description: "Get notified immediately when new properties match your criteria",
    },
    {
      icon: Heart,
      title: "Save Favorites",
      description: "Bookmark properties you love and access them anytime",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="flex items-center gap-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => router.push("/")} className="hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold text-gray-900">About MYPEAKPATH</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Hero Section */}
        <Card className="p-6 bg-gradient-to-r from-teal-50 to-blue-50">
          <div className="text-center">
            <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-white">MP</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">MYPEAKPATH</h2>
            <p className="text-gray-600 leading-relaxed">
              Your trusted partner in finding the perfect property. We connect property seekers with their ideal homes,
              offices, and investment opportunities across Nigeria.
            </p>
          </div>
        </Card>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6 text-teal-600" />
              <h3 className="text-lg font-semibold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To simplify property search and make quality housing accessible to everyone by providing a transparent,
              efficient, and user-friendly platform.
            </p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To become Nigeria's leading property platform, revolutionizing how people discover, evaluate, and secure
              their ideal properties.
            </p>
          </Card>
        </div>

        {/* Features */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Why Choose MYPEAKPATH?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Contact Info */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Get in Touch</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-600" />
              <span className="text-gray-900">Lagos, Nigeria</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-5 h-5 text-gray-600 text-center">📧</span>
              <span className="text-gray-900">contact@mypeakpath.com</span>
            </div>
          </div>
        </Card>

        {/* Account Management */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Management</h3>
          <div className="space-y-3">
            <Button
              variant="outline"
              onClick={() => router.push("/delete-account")}
              className="w-full text-red-600 border-red-200 hover:bg-red-50"
            >
              Delete My Account
            </Button>
            <p className="text-sm text-gray-600">
              Need to delete your account? We'll help you through the process safely with a 30-day grace period.
            </p>
          </div>
        </Card>

        {/* Call to Action */}
        <Card className="p-6 bg-gradient-to-r from-teal-600 to-blue-600 text-white">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">Ready to Find Your Perfect Property?</h3>
            <p className="mb-4 opacity-90">
              Join thousands of satisfied customers who found their ideal homes with us.
            </p>
            <Button onClick={() => router.push("/")} className="bg-white text-teal-600 hover:bg-gray-100">
              Start Your Search
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
