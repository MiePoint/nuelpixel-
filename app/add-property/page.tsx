"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { ArrowLeft, Upload, Camera, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import type { User } from "@supabase/supabase-js"

export default function AddPropertyPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [images, setImages] = useState<string[]>([])
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  // Form data
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    propertyType: "",
    location: "",
    bedrooms: "",
    bathrooms: "",
    areaSqft: "",
    phoneNumber: "",
  })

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

  const addImage = () => {
    const houseImages = [
      `/images/house-exterior-1.jpg`,
      `/images/house-exterior-2.jpg`,
      `/images/living-room-1.jpg`,
      `/images/bedroom-1.jpg`,
      `/images/kitchen-1.jpg`,
      `/images/bathroom-1.jpg`,
      `/images/garden-1.jpg`,
      `/images/dining-room-1.jpg`,
      `/images/home-office-1.jpg`,
      `/images/balcony-1.jpg`,
    ]
    const randomHouseImage = houseImages[images.length % houseImages.length]
    setImages([...images, randomHouseImage])
  }

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
    if (selectedImage === images[index]) {
      setSelectedImage(null)
    }
  }

  const selectImage = (image: string) => {
    setSelectedImage(image)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setIsLoading(true)
    setError(null)

    try {
      // Validate required fields
      if (!formData.title || !formData.price || !formData.propertyType || !formData.location) {
        throw new Error("Please fill in all required fields")
      }

      const { error } = await supabase.from("properties").insert({
        user_id: user.id,
        title: formData.title,
        description: formData.description,
        price: Number.parseFloat(formData.price),
        property_type: formData.propertyType,
        location: formData.location,
        bedrooms: formData.bedrooms ? Number.parseInt(formData.bedrooms) : null,
        bathrooms: formData.bathrooms ? Number.parseInt(formData.bathrooms) : null,
        area_sqft: formData.areaSqft ? Number.parseInt(formData.areaSqft) : null,
        images: images,
        phone_number: formData.phoneNumber,
        is_available: true,
      })

      if (error) throw error

      setSuccess(true)
      setTimeout(() => {
        router.push("/properties")
      }, 2000)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Property Added Successfully!</h2>
          <p className="text-gray-600 mb-4">Your property has been added and is now available for viewing.</p>
          <Button onClick={() => router.push("/properties")} className="w-full">
            View My Properties
          </Button>
        </Card>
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
          <h1 className="text-xl font-semibold text-gray-900">Add Property</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-6">
        {/* Property Type */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Type</h3>
          <div className="grid grid-cols-3 gap-3">
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-600 rounded"></div>
              </div>
              <span className="text-sm">For Sale</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-green-600 rounded"></div>
              </div>
              <span className="text-sm">For Rent</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-purple-600 rounded"></div>
              </div>
              <span className="text-sm">Short Stay</span>
            </Button>
          </div>
        </Card>

        {/* Basic Information */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Property Title *</Label>
              <Input
                id="title"
                placeholder="Enter property title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your property"
                rows={4}
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Property Type *</Label>
                <Select
                  value={formData.propertyType}
                  onValueChange={(value) => handleInputChange("propertyType", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Apartment">Apartment</SelectItem>
                    <SelectItem value="House">House</SelectItem>
                    <SelectItem value="Hotel">Hotel</SelectItem>
                    <SelectItem value="Office">Office</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="price">Price (₦) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="0"
                  value={formData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Location */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Location</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                placeholder="Enter location (e.g., Victoria Island, Lagos)"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                required
              />
            </div>
          </div>
        </Card>

        {/* Property Details */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Select value={formData.bedrooms} onValueChange={(value) => handleInputChange("bedrooms", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Studio</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="bathrooms">Bathrooms</Label>
              <Select value={formData.bathrooms} onValueChange={(value) => handleInputChange("bathrooms", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="area">Area (sq ft)</Label>
              <Input
                id="area"
                type="number"
                placeholder="0"
                value={formData.areaSqft}
                onChange={(e) => handleInputChange("areaSqft", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+234 xxx xxx xxxx"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Property Images */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Images</h3>
          <div className="space-y-4">
            {/* Selected Image Preview */}
            {selectedImage && (
              <div className="mb-4">
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Selected Image Preview</Label>
                <div className="relative">
                  <img
                    src={selectedImage || "/placeholder.svg"}
                    alt="Selected property image"
                    className="w-full h-64 object-cover rounded-lg border-2 border-teal-500"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => setSelectedImage(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {images.length > 0 && (
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">
                  Property Images (Click to preview)
                </Label>
                <div className="grid grid-cols-2 gap-4">
                  {images.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`Property ${index + 1}`}
                        className={`w-full h-32 object-cover rounded-lg cursor-pointer transition-all ${
                          selectedImage === image ? "ring-2 ring-teal-500" : "hover:opacity-80"
                        }`}
                        onClick={() => selectImage(image)}
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 w-6 h-6"
                        onClick={() => removeImage(index)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <Button
              type="button"
              variant="outline"
              className="w-full h-32 border-dashed bg-transparent"
              onClick={addImage}
            >
              <div className="flex flex-col items-center gap-2">
                <Camera className="w-8 h-8 text-gray-400" />
                <span className="text-gray-600">Add Photos</span>
                <span className="text-sm text-gray-500">Upload up to 10 images</span>
              </div>
            </Button>
          </div>
        </Card>

        {/* Contact Information */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="contact-name">Contact Name</Label>
              <Input id="contact-name" placeholder="Your name" />
            </div>
            <div>
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </Label>
              <Input id="phone" type="tel" placeholder="+234 xxx xxx xxxx" />
            </div>
            <div>
              <Label htmlFor="whatsapp">WhatsApp Number (Optional)</Label>
              <Input id="whatsapp" type="tel" placeholder="+234 xxx xxx xxxx" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="your@email.com" />
            </div>
          </div>
        </Card>

        {error && <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg">{error}</div>}

        {/* Submit Button */}
        <div className="pb-6">
          <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 h-12" disabled={isLoading}>
            <Upload className="w-4 h-4 mr-2" />
            {isLoading ? "Adding Property..." : "Add Property"}
          </Button>
          <p className="text-sm text-gray-600 text-center mt-2">
            Your property will be available immediately after submission
          </p>
        </div>
      </form>
    </div>
  )
}
