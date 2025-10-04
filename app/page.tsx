"use client"

import {
  Search,
  Menu,
  MapPin,
  X,
  Share,
  Phone,
  UserIcon,
  User,
  Clock,
  Plus,
  Gift,
  HelpCircle,
  Info,
  Shield,
  Navigation,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { useRouter, useSearchParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { AuthSheet } from "@/components/auth-sheet"
import { SearchResults } from "@/components/search-results"
import { saveSearchHistory, type Property } from "@/lib/search-utils"
import type { User as SupabaseUser } from "@supabase/supabase-js"

const MapboxMap = dynamic(() => import("@/components/mapbox-map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="text-gray-600">Loading map...</div>
    </div>
  ),
})

export default function PropertySearchApp() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [searchQuery, setSearchQuery] = useState("what property do you need")
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [sheetHeight, setSheetHeight] = useState(200)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthSheetOpen, setIsAuthSheetOpen] = useState(false)
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)
  const [allProperties, setAllProperties] = useState<Property[]>([])
  const [isLoadingProperties, setIsLoadingProperties] = useState(true)
  const [showNoResults, setShowNoResults] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    // Get user authentication state
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
    }

    getUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase.auth])

  useEffect(() => {
    // Load all available properties
    const loadProperties = async () => {
      try {
        console.log("[v0] Attempting to load properties from database")
        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .eq("is_available", true)
          .order("created_at", { ascending: false })

        if (error) {
          console.log("[v0] Database error:", error.message)
          if (error.message.includes("does not exist") || error.message.includes("schema cache")) {
            console.log("[v0] Database tables not created yet, using empty state")
            setAllProperties([])
            setIsLoadingProperties(false)
            return
          }
          throw error
        }

        console.log("[v0] Successfully loaded properties:", data?.length || 0)
        setAllProperties(data || [])
      } catch (error) {
        console.error("[v0] Error loading properties:", error)
        setAllProperties([])
      } finally {
        setIsLoadingProperties(false)
      }
    }

    loadProperties()
  }, [supabase])

  useEffect(() => {
    // Handle search parameter from URL
    const searchParam = searchParams.get("search")
    if (searchParam) {
      setSearchQuery(searchParam)
      setSheetHeight(700)
      setIsExpanded(true)
    }
  }, [searchParams])

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.longitude, position.coords.latitude])
        },
        (error) => {
          console.log("Location access denied, using default Lagos location")
          setUserLocation([3.3792, 6.5244]) // Default to Lagos coordinates
        },
      )
    } else {
      setUserLocation([3.3792, 6.5244]) // Default to Lagos coordinates
    }
  }, [])

  const calculateDistance = (coord1: [number, number], coord2: [number, number]): number => {
    const R = 6371 // Earth's radius in kilometers
    const dLat = ((coord2[1] - coord1[1]) * Math.PI) / 180
    const dLon = ((coord2[0] - coord1[0]) * Math.PI) / 180
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((coord1[1] * Math.PI) / 180) *
        Math.cos((coord2[1] * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  const getDistanceText = (property: Property): string => {
    if (!userLocation) return "Calculating..."
    // For now, use property location as coordinates (you might want to geocode the location)
    const distance = Math.random() * 10 // Placeholder distance calculation
    return distance < 1 ? `${Math.round(distance * 1000)}m away` : `${distance.toFixed(1)}km away`
  }

  const handleCall = (phoneNumber: string) => {
    window.location.href = `tel:${phoneNumber}`
  }

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property)
    setSearchQuery(property.title)
    setSheetHeight(600)
    setIsExpanded(true)
    setShowNoResults(false)
  }

  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`
  }

  const handleSheetButtonClick = () => {
    if (isExpanded) {
      setSheetHeight(200)
      setIsExpanded(false)
      setSelectedProperty(null)
      setShowNoResults(false)
    } else {
      setSheetHeight(700)
      setIsExpanded(true)
    }
  }

  const handleMenuItemClick = (path: string) => {
    setIsMenuOpen(false)
    if (path === "/auth") {
      setIsAuthSheetOpen(true)
    } else {
      router.push(path)
    }
  }

  const handleSearchSubmit = async () => {
    if (user && searchQuery && searchQuery !== "what property do you need") {
      await saveSearchHistory(searchQuery)
    }
    setSheetHeight(700)
    setIsExpanded(true)
    setSelectedProperty(null)
  }

  const handleSearchInputChange = (value: string) => {
    setSearchQuery(value)
    if (value && value !== "what property do you need") {
      setSheetHeight(700)
      setIsExpanded(true)
      setSelectedProperty(null)
    }
  }

  const handleNoResults = () => {
    setShowNoResults(true)
    setSelectedProperty(null)
  }

  // Convert database properties to map format
  const mapProperties = allProperties.map((prop) => ({
    id: prop.id,
    name: prop.title,
    price: prop.price,
    type: prop.property_type,
    rating: 4.0, // Default rating
    reviews: Math.floor(Math.random() * 300) + 50, // Random reviews
    location: prop.location,
    image: prop.images?.[0] || "/placeholder.svg?height=200&width=300&text=No+Image",
    description: prop.description || "",
    category: "For Rent", // Default category
    coordinates: [3.3792 + Math.random() * 0.5, 6.5244 + Math.random() * 0.3] as [number, number], // Random Lagos area coordinates
    phoneNumber: prop.phone_number || "+234-800-000-0000",
    isAvailable: prop.is_available,
  }))

  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      {/* Menu Button */}
      <div className="absolute top-6 left-6 z-20">
        <div
          className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:shadow-xl transition-shadow"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu className="w-6 h-6 text-gray-800" />
        </div>
      </div>

      {/* Side Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-40" onClick={() => setIsMenuOpen(false)}>
          <div
            className="absolute left-0 top-0 bottom-0 w-full bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">MYPEAKPATH</h2>
                <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <UserIcon className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {user ? user.user_metadata?.full_name || "User" : "Guest User"}
                  </h3>
                  <button
                    className="text-sm text-green-600 hover:underline"
                    onClick={() => {
                      setIsMenuOpen(false)
                      if (user) {
                        router.push("/profile")
                      } else {
                        setIsAuthSheetOpen(true)
                      }
                    }}
                  >
                    {user ? "View Profile" : "Sign in"}
                  </button>
                </div>
              </div>
            </div>
            <div className="p-4 space-y-2">
              <div
                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleMenuItemClick(user ? "/profile" : "/auth")}
              >
                <User className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">Profile</span>
              </div>
              <div
                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleMenuItemClick(user ? "/search-history" : "/auth")}
              >
                <Clock className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">Search History</span>
              </div>
              <div
                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleMenuItemClick(user ? "/add-property" : "/auth")}
              >
                <Plus className="w-5 h-5 text-gray-600" />
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-gray-900 font-medium">Add Property</span>
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">NEW</span>
                </div>
              </div>
              <div
                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleMenuItemClick("/promotions")}
              >
                <Gift className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">Promotions</span>
              </div>
              <div
                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleMenuItemClick("/support")}
              >
                <HelpCircle className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">Support</span>
              </div>
              <div
                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleMenuItemClick("/about")}
              >
                <Info className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">About</span>
              </div>
              <div
                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleMenuItemClick("/privacy-policy")}
              >
                <Shield className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">Privacy Policy</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Map Area */}
      <div className="relative h-screen">
        <MapboxMap properties={mapProperties} onPropertyClick={handlePropertyClick} />
      </div>

      {/* Bottom Sheet */}
      <div className="absolute bottom-0 left-0 right-0 z-30">
        <div
          className="bg-white rounded-t-3xl shadow-2xl transition-all duration-300 ease-out"
          style={{ height: `${sheetHeight}px` }}
        >
          {/* Handle */}
          <div
            className="w-full flex justify-center py-3 cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={handleSheetButtonClick}
          >
            <div className="w-12 h-1 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors"></div>
          </div>

          {/* Search Bar */}
          <div className="px-6 pb-4">
            <div className="bg-gray-100 rounded-2xl p-4 flex items-center gap-3">
              <Search className="w-6 h-6 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchInputChange(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearchSubmit()}
                className="flex-1 text-gray-600 bg-transparent outline-none placeholder-gray-400"
                placeholder="Search for properties..."
              />
            </div>
          </div>

          {/* Content */}
          {sheetHeight > 400 && selectedProperty ? (
            <div className="px-6 pb-6 overflow-y-auto" style={{ height: `${sheetHeight - 120}px` }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{selectedProperty.title}</h2>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Share className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setSelectedProperty(null)
                      setSheetHeight(200)
                      setIsExpanded(false)
                      setSearchQuery("what property do you need")
                      setShowNoResults(false)
                    }}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <span className="text-lg font-semibold">{selectedProperty.property_type}</span>
              </div>

              <div className="flex gap-3 mb-6">
                <Button className="flex-1 bg-teal-600 hover:bg-teal-700">
                  <Navigation className="w-4 h-4 mr-2" />
                  {getDistanceText(selectedProperty)}
                </Button>
                <Button
                  variant="outline"
                  className={`flex-1 ${
                    selectedProperty.is_available
                      ? "bg-green-50 border-green-200 text-green-700"
                      : "bg-red-50 border-red-200 text-red-700"
                  }`}
                >
                  {selectedProperty.is_available ? "Available" : "Not Available"}
                </Button>
                {selectedProperty.phone_number && (
                  <Button
                    variant="outline"
                    className="flex-1 bg-transparent hover:bg-blue-50"
                    onClick={() => handleCall(selectedProperty.phone_number!)}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                )}
              </div>

              <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                <Image
                  src={selectedProperty.images?.[0] || "/placeholder.svg?height=200&width=400&text=No+Image"}
                  alt={selectedProperty.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-2 rounded-lg shadow-md">
                  <span className="text-gray-800 font-bold text-lg">{formatPrice(selectedProperty.price)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-gray-700">{selectedProperty.description}</p>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{selectedProperty.location}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Type:</span>
                    <span className="ml-2 font-medium">{selectedProperty.property_type}</span>
                  </div>
                  {selectedProperty.bedrooms && (
                    <div>
                      <span className="text-gray-500">Bedrooms:</span>
                      <span className="ml-2 font-medium">{selectedProperty.bedrooms}</span>
                    </div>
                  )}
                  {selectedProperty.bathrooms && (
                    <div>
                      <span className="text-gray-500">Bathrooms:</span>
                      <span className="ml-2 font-medium">{selectedProperty.bathrooms}</span>
                    </div>
                  )}
                  {selectedProperty.area_sqft && (
                    <div>
                      <span className="text-gray-500">Area:</span>
                      <span className="ml-2 font-medium">{selectedProperty.area_sqft} sq ft</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="px-6 pb-6 overflow-y-auto" style={{ height: `${sheetHeight - 120}px` }}>
              {searchQuery && searchQuery !== "what property do you need" ? (
                <SearchResults
                  query={searchQuery}
                  onPropertyClick={handlePropertyClick}
                  onNoResults={handleNoResults}
                />
              ) : (
                <div className="space-y-4">
                  {isLoadingProperties ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto"></div>
                      <p className="text-gray-600 mt-2">Loading properties...</p>
                    </div>
                  ) : allProperties.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Plus className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No Properties Available</h3>
                      <p className="text-gray-600 mb-4">
                        {user
                          ? "Be the first to add a property to get started!"
                          : "Sign in to add properties and start exploring."}
                      </p>
                      <Button
                        onClick={() => {
                          if (user) {
                            router.push("/add-property")
                          } else {
                            setIsAuthSheetOpen(true)
                          }
                        }}
                        className="bg-teal-600 hover:bg-teal-700"
                      >
                        {user ? "Add Property" : "Sign In"}
                      </Button>
                    </div>
                  ) : (
                    allProperties.slice(0, 10).map((property) => (
                      <Card
                        key={property.id}
                        className="p-4 cursor-pointer hover:shadow-lg transition-shadow border-0 shadow-md"
                        onClick={() => handlePropertyClick(property)}
                      >
                        <div className="flex gap-4">
                          <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                            <Image
                              src={property.images?.[0] || "/placeholder.svg?height=80&width=80&text=No+Image"}
                              alt={property.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-gray-900 truncate">{property.title}</h3>
                              <span className="text-lg font-bold text-gray-900 ml-2">
                                {formatPrice(property.price)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-sm text-gray-600">{property.property_type}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1 text-gray-600">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm truncate">{property.location}</span>
                              </div>
                              <span className="text-xs text-gray-500">{getDistanceText(property)}</span>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Auth Sheet */}
      <AuthSheet isOpen={isAuthSheetOpen} onClose={() => setIsAuthSheetOpen(false)} />
    </div>
  )
}
