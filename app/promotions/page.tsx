"use client"

import { ArrowLeft, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function PromotionsPage() {
  const router = useRouter()
  const [promoCode, setPromoCode] = useState("")

  const handlePromoSubmit = () => {
    if (promoCode.trim()) {
      console.log("Applying promo code:", promoCode)
      // This could validate the promo code and apply discounts
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center p-4 border-b">
        <Button variant="ghost" size="icon" onClick={() => router.push("/")} className="hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Promotions</h1>

        {/* Promo Code Entry */}
        <div className="flex items-center gap-3 mb-8">
          <Tag className="w-6 h-6 text-gray-400" />
          <div className="flex-1">
            <Input
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="border-0 text-lg placeholder:text-gray-400 focus-visible:ring-0 px-0"
            />
          </div>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center mt-32">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
            <Tag className="w-8 h-8 text-gray-400" />
          </div>

          <p className="text-gray-500 text-center max-w-sm">Your promotions will appear here</p>

          {promoCode && (
            <Button onClick={handlePromoSubmit} className="mt-6 bg-green-600 hover:bg-green-700">
              Apply Promo Code
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
