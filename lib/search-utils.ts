import { createClient } from "@/lib/supabase/client"

export interface Property {
  id: string
  title: string
  price: number
  property_type: string
  location: string
  description: string | null
  bedrooms: number | null
  bathrooms: number | null
  area_sqft: number | null
  images: string[] | null
  phone_number: string | null
  is_available: boolean
  created_at: string
  user_id: string
}

export const searchProperties = async (query: string, location?: string): Promise<Property[]> => {
  const supabase = createClient()

  let searchQuery = supabase
    .from("properties")
    .select("*")
    .eq("is_available", true)
    .order("created_at", { ascending: false })

  // Search in title, description, and location
  if (query && query.trim() !== "") {
    searchQuery = searchQuery.or(
      `title.ilike.%${query}%,description.ilike.%${query}%,location.ilike.%${query}%,property_type.ilike.%${query}%`,
    )
  }

  // Additional location filter if provided
  if (location && location.trim() !== "") {
    searchQuery = searchQuery.ilike("location", `%${location}%`)
  }

  const { data, error } = await searchQuery.limit(50)

  if (error) {
    console.error("Search error:", error)
    return []
  }

  return data || []
}

export const saveSearchHistory = async (query: string, location?: string): Promise<void> => {
  const supabase = createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return

  // Don't save empty queries
  if (!query || query.trim() === "" || query === "what property do you need") return

  try {
    await supabase.from("search_history").insert({
      user_id: user.id,
      search_query: query.trim(),
      search_location: location?.trim() || null,
    })
  } catch (error) {
    console.error("Error saving search history:", error)
  }
}

export const formatPrice = (price: number): string => {
  return `₦${price.toLocaleString()}`
}

export const getPropertyTypeColor = (type: string): string => {
  switch (type.toLowerCase()) {
    case "apartment":
      return "bg-blue-100 text-blue-800"
    case "house":
      return "bg-green-100 text-green-800"
    case "hotel":
      return "bg-purple-100 text-purple-800"
    case "office":
      return "bg-orange-100 text-orange-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}
