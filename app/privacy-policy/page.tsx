"use client"

import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function PrivacyPolicyPage() {
  const router = useRouter()

  const sections = [
    {
      icon: Database,
      title: "Information We Collect",
      content: [
        "Personal information you provide when creating an account (name, email, phone number)",
        "Property search preferences and saved listings",
        "Communication records when you contact our support team",
        "Device information and usage analytics to improve our services",
      ],
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: [
        "To provide and improve our property search services",
        "To send you relevant property recommendations and updates",
        "To communicate with you about your account and our services",
        "To ensure platform security and prevent fraudulent activities",
      ],
    },
    {
      icon: Lock,
      title: "Information Sharing",
      content: [
        "We do not sell your personal information to third parties",
        "Property owners may see your contact details when you inquire about their listings",
        "We may share anonymized data for analytics and research purposes",
        "Legal authorities may access information when required by law",
      ],
    },
    {
      icon: Shield,
      title: "Data Security",
      content: [
        "We use industry-standard encryption to protect your data",
        "Regular security audits and updates to our systems",
        "Secure data centers with restricted access controls",
        "Staff training on data protection and privacy best practices",
      ],
    },
    {
      icon: UserCheck,
      title: "Your Rights",
      content: [
        "Access and download your personal data at any time",
        "Request correction of inaccurate information",
        "Delete your account and associated data",
        "Opt-out of marketing communications while keeping your account active",
      ],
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
          <h1 className="text-xl font-semibold text-gray-900">Privacy Policy</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Introduction */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-teal-600" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">Your Privacy Matters</h2>
              <p className="text-sm text-gray-600">Last updated: January 2024</p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed">
            At MYPEAKPATH, we are committed to protecting your privacy and ensuring the security of your personal
            information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our
            property search platform.
          </p>
        </Card>

        {/* Policy Sections */}
        {sections.map((section, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <section.icon className="w-5 h-5 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
            </div>
            <ul className="space-y-2">
              {section.content.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2 text-gray-700">
                  <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}

        {/* Cookies Policy */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Cookies and Tracking</h3>
          </div>
          <div className="space-y-3 text-gray-700">
            <p>
              We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and
              personalize content. You can control cookie settings through your browser preferences.
            </p>
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="text-sm">
                <strong>Essential Cookies:</strong> Required for basic site functionality and cannot be disabled.
              </p>
              <p className="text-sm mt-1">
                <strong>Analytics Cookies:</strong> Help us understand how you use our platform to improve our services.
              </p>
            </div>
          </div>
        </Card>

        {/* Data Retention */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Retention</h3>
          <div className="space-y-3 text-gray-700">
            <p>
              We retain your personal information only as long as necessary to provide our services and comply with
              legal obligations:
            </p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Account information: Until you delete your account</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Search history: 2 years from last activity</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Communication records: 3 years for support purposes</span>
              </li>
            </ul>
          </div>
        </Card>

        {/* Contact Information */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Us About Privacy</h3>
          <p className="text-gray-700 mb-4">
            If you have questions about this Privacy Policy or how we handle your personal information, please contact
            us:
          </p>
          <div className="space-y-2 text-gray-700">
            <p>
              <strong>Email:</strong> privacy@mypeakpath.com
            </p>
            <p>
              <strong>Phone:</strong> +234 xxx xxx xxxx
            </p>
            <p>
              <strong>Address:</strong> Lagos, Nigeria
            </p>
          </div>
        </Card>

        {/* Updates Notice */}
        <Card className="p-6 bg-blue-50">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Policy Updates</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any significant changes via
                email or through our platform. Your continued use of MYPEAKPATH after such changes constitutes
                acceptance of the updated policy.
              </p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 pb-6">
          <Button onClick={() => router.push("/support")} className="flex-1 bg-teal-600 hover:bg-teal-700">
            Contact Support
          </Button>
          <Button onClick={() => router.push("/")} variant="outline" className="flex-1">
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  )
}
