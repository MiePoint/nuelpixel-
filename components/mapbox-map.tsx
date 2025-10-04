"use client"

import { useEffect, useRef } from "react"

// Define the property interface for map markers
interface Property {
  id: string
  name: string
  price: number
  location: string
  coordinates: [number, number] // [longitude, latitude]
}

interface MapboxMapProps {
  properties: Property[]
  onPropertyClick?: (property: Property) => void
}

export default function MapboxMap({ properties, onPropertyClick }: MapboxMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)

  useEffect(() => {
    const loadMapbox = () => {
      // Check if Mapbox is already loaded
      if (window.mapboxgl) {
        initializeMap()
        return
      }

      // Load CSS
      const cssLink = document.createElement("link")
      cssLink.href = "https://api.mapbox.com/mapbox-gl-js/v3.15.0/mapbox-gl.css"
      cssLink.rel = "stylesheet"
      document.head.appendChild(cssLink)

      // Load JS
      const script = document.createElement("script")
      script.src = "https://api.mapbox.com/mapbox-gl-js/v3.15.0/mapbox-gl.js"
      script.onload = initializeMap
      document.head.appendChild(script)
    }

    const initializeMap = () => {
      if (!mapContainerRef.current || mapRef.current) return

      const token = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
      console.log("[v0] Environment token check:", token ? "FOUND" : "NOT FOUND")
      console.log("[v0] Token starts with:", token ? token.substring(0, 10) + "..." : "undefined")

      window.mapboxgl.accessToken = token || ""

      console.log("[v0] Creating map with navigation-day-v1 style")

      mapRef.current = new window.mapboxgl.Map({
        container: mapContainerRef.current,
        style: "mapbox://styles/mapbox/navigation-day-v1",
        center: [3.3792, 6.5244], // Lagos coordinates
        zoom: 10,
      })

      // Add navigation controls
      mapRef.current.addControl(new window.mapboxgl.NavigationControl(), "top-right")

      mapRef.current.on("load", () => {
        console.log("[v0] Map loaded successfully with navigation-day-v1 style!")

        // Add property markers
        properties.forEach((property) => {
          const markerElement = document.createElement("div")
          markerElement.style.cssText = `
            background-color: #2563eb;
            color: white;
            padding: 8px 12px;
            border-radius: 8px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
            white-space: nowrap;
          `
          markerElement.innerHTML = `₦${property.price.toLocaleString()}`

          markerElement.addEventListener("click", () => {
            if (onPropertyClick) {
              onPropertyClick(property)
            }
          })

          new window.mapboxgl.Marker(markerElement).setLngLat(property.coordinates).addTo(mapRef.current)
        })
      })

      mapRef.current.on("error", (e: any) => {
        console.error("[v0] Mapbox error:", e)
      })
    }

    loadMapbox()

    // Cleanup function
    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, []) // Empty dependency array - only run once

  return <div ref={mapContainerRef} style={{ width: "100%", height: "100%" }} />
}

declare global {
  interface Window {
    mapboxgl: any
  }
}
