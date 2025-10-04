"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { ArrowLeft, Clock, Search, Trash2, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import type { User } from "@supabase/supabase-js"

interface SearchHistoryItem {
  id: string
  search_query: string
  search_location: string | null
  created_at: string
}

export default function SearchHistoryPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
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
      await fetchSearchHistory(user.id)
    }

    getUser()
  }, [supabase, router])

  const fetchSearchHistory = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("search_history")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(50)

      if (error) throw error

      setSearchHistory(data || [])
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const clearAllHistory = async () => {
    if (!user) return

    try {
      const { error } = await supabase.from("search_history").delete().eq("user_id", user.id)

      if (error) throw error

      setSearchHistory([])
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    }
  }

  const deleteSearchItem = async (itemId: string) => {
    try {
      const { error } = await supabase.from("search_history").delete().eq("id", itemId)

      if (error) throw error

      setSearchHistory((prev) => prev.filter((item) => item.id !== itemId))
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`
    if (diffInHours < 168)
      return `${Math.floor(diffInHours / 24)} day${Math.floor(diffInHours / 24) > 1 ? "s" : ""} ago`
    return date.toLocaleDateString()
  }

  const handleSearchAgain = (query: string) => {
    router.push(`/?search=${encodeURIComponent(query)}`)
  }

  if (!user || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div>Loading...</div>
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
          <h1 className="text-xl font-semibold text-gray-900">Search History</h1>
        </div>
      </div>

      <div className="p-4">
        {error && <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg mb-4">{error}</div>}

        {searchHistory.length > 0 ? (
          <div className="space-y-4">
            {/* Clear All Button */}
            <div className="flex justify-end">
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 hover:text-red-700 bg-transparent"
                onClick={clearAllHistory}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            </div>

            {/* Search History Items */}
            {searchHistory.map((item) => (
              <Card
                key={item.id}
                className="p-4 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleSearchAgain(item.search_query)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Search className="w-4 h-4 text-gray-500" />
                      <h3 className="font-medium text-gray-900">{item.search_query}</h3>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatTimestamp(item.created_at)}</span>
                      </div>
                      {item.search_location && (
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{item.search_location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-400 hover:text-red-600"
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteSearchItem(item.id)
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Search History</h3>
            <p className="text-gray-600 mb-6">Your recent searches will appear here</p>
            <Button onClick={() => router.push("/")} className="bg-teal-600 hover:bg-teal-700">
              Start Searching
            </Button>
          </div>
        )}

        {/* Recent Suggestions */}
        {searchHistory.length > 0 && (
          <Card className="mt-8 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Searches</h3>
            <div className="flex flex-wrap gap-2">
              {["Apartment Lagos", "Hotel Victoria Island", "Duplex Lekki", "Office Space", "Short Stay"].map((tag) => (
                <Button
                  key={tag}
                  variant="outline"
                  size="sm"
                  className="text-sm bg-transparent"
                  onClick={() => handleSearchAgain(tag)}
                >
                  {tag}
                </Button>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
