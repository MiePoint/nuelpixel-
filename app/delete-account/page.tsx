"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { ArrowLeft, AlertTriangle, Mail, Clock, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import type { User } from "@supabase/supabase-js"

export default function DeleteAccountPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        router.push("/auth/login")
        return
      }
      setUser(user)
    }

    getUser()
  }, [supabase, router])

  const handleDeleteRequest = async () => {
    if (!email || !user) return

    if (email !== user.email) {
      setError("Email address doesn't match your account email")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.from("account_deletion_requests").insert({
        user_id: user.id,
        email: user.email!,
        status: "pending",
      })

      if (error) throw error

      setIsSubmitted(true)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="flex items-center gap-4 p-4">
            <Button variant="ghost" size="icon" onClick={() => router.push("/")} className="hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">Delete Account</h1>
          </div>
        </div>

        <div className="p-4 max-w-md mx-auto mt-8">
          <Card className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Request Submitted</h2>
            <p className="text-gray-600 mb-6">
              We've received your account deletion request. Your account and all associated data will be permanently
              deleted in 30 days.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">30-Day Grace Period</span>
              </div>
              <p className="text-sm text-blue-800">
                Changed your mind? Contact our support team within 30 days to cancel this request.
              </p>
            </div>
            <Button onClick={() => router.push("/support")} className="w-full mb-3">
              Contact Support
            </Button>
            <Button variant="outline" onClick={() => router.push("/")} className="w-full">
              Back to Home
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="flex items-center gap-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => router.push("/")} className="hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold text-gray-900">Delete Account</h1>
        </div>
      </div>

      <div className="p-4 max-w-md mx-auto mt-8">
        {/* Warning Card */}
        <Card className="p-6 mb-6 border-red-200 bg-red-50">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h2 className="text-lg font-semibold text-red-900">Account Deletion</h2>
          </div>
          <p className="text-red-800 mb-4">
            This action will permanently delete your account and all associated data including:
          </p>
          <ul className="text-sm text-red-700 space-y-1 mb-4">
            <li>• Profile information</li>
            <li>• Saved properties and favorites</li>
            <li>• Search history</li>
            <li>• Property listings you've added</li>
            <li>• All account activity</li>
          </ul>
          <p className="text-sm text-red-800 font-medium">This action cannot be undone after 30 days.</p>
        </Card>

        {/* Delete Form */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Confirm Account Deletion</h3>
          <p className="text-gray-600 mb-6">
            Enter your email address to confirm you want to delete your account. Your data will be permanently removed
            after 30 days.
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder={user.email || "Enter your email address"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
              />
            </div>

            {error && <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg">{error}</div>}

            <Button
              onClick={handleDeleteRequest}
              disabled={!email || isLoading}
              className="w-full bg-red-600 hover:bg-red-700"
            >
              {isLoading ? "Processing..." : "Send Delete Request"}
            </Button>

            <Button variant="outline" onClick={() => router.push("/")} className="w-full">
              Cancel
            </Button>
          </div>
        </Card>

        {/* Support Info */}
        <Card className="p-4 mt-6 bg-blue-50 border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Phone className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Need Help?</span>
          </div>
          <p className="text-sm text-blue-800">
            Contact our support team if you have questions about account deletion or need assistance.
          </p>
          <Button variant="link" onClick={() => router.push("/support")} className="text-blue-600 p-0 h-auto mt-2">
            Contact Support →
          </Button>
        </Card>
      </div>
    </div>
  )
}
