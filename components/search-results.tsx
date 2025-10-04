"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone } from "lucide-react"
import Image from "next/image"
import { searchProperties, formatPrice, getPropertyTypeColor, type Property } from "@/lib/search-utils"

interface SearchResultsProps {
  query: string
  onPropertyClick: (property: Property) => void
  onNoResults?: () => void
}

export function SearchResults({ query, onPropertyClick, onNoResults }: SearchResultsProps) {
  const [properties, setProperties] = useState<Property[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const performSearch = async () => {
      if (!query || query.trim() === "" || query === "what property do you need") {
        setProperties([])
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const results = await searchProperties(query)
        setProperties(results)

        if (results.length === 0 && onNoResults) {
          onNoResults()
        }
      } catch (error: unknown) {
        setError(error instanceof Error ? error.message : "An error occurred")
      } finally {
        setIsLoading(false)
      }
    }

    performSearch()
  }, [query, onNoResults])

  const handleCall = (phoneNumber: string, e: React.MouseEvent) => {
    e.stopPropagation()
    window.location.href = `tel:${phoneNumber}`
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-4 animate-pulse">
            <div className="flex gap-4">
              <div className="w-20 h-20 bg-gray-200 rounded-xl"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">Error: {error}</p>
        <Button variant="outline" onClick={() => window.location.reload()} className="mt-4">
          Try Again
        </Button>
      </div>
    )
  }

  if (properties.length === 0 && query && query !== "what property do you need") {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <MapPin className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Properties Found</h3>
        <p className="text-gray-600 mb-6">
          We couldn't find any properties matching "{query}". Try adjusting your search terms.
        </p>
        <div className="space-y-2">
          <p className="text-sm text-gray-500">Try searching for:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {["Apartment", "House", "Hotel", "Office", "Lagos", "Victoria Island"].map((suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                size="sm"
                onClick={() => onPropertyClick({ ...properties[0], title: suggestion } as Property)}
                className="text-xs"
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {properties.map((property) => (
        <Card
          key={property.id}
          className="p-4 cursor-pointer hover:shadow-lg transition-shadow border-0 shadow-md"
          onClick={() => onPropertyClick(property)}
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
                <span className="text-lg font-bold text-gray-900 ml-2">{formatPrice(property.price)}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs px-2 py-1 rounded ${getPropertyTypeColor(property.property_type)}`}>
                  {property.property_type}
                </span>
                {property.is_available ? (
                  <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-800">Available</span>
                ) : (
                  <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-800">Not Available</span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm truncate">{property.location}</span>
                </div>
                {property.phone_number && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => handleCall(property.phone_number!, e)}
                    className="text-xs"
                  >
                    <Phone className="w-3 h-3 mr-1" />
                    Call
                  </Button>
                )}
              </div>
              {(property.bedrooms || property.bathrooms || property.area_sqft) && (
                <div className="flex gap-3 mt-2 text-xs text-gray-600">
                  {property.bedrooms && <span>{property.bedrooms} bed</span>}
                  {property.bathrooms && <span>{property.bathrooms} bath</span>}
                  {property.area_sqft && <span>{property.area_sqft} sq ft</span>}
                </div>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
