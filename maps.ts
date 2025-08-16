'use client'
import { useEffect, useRef } from 'react'
type MarkerLike = { position: google.maps.LatLngLiteral, title?: string, url?: string }
export function useGoogleMaps(containerId: string, center: google.maps.LatLngLiteral, markers: MarkerLike[] = []){
  const mapRef = useRef<google.maps.Map | null>(null)
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
    if(!key) return
    const existing = document.getElementById('gmaps-sdk')
    const url = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places`
    function init(){
      const el = document.getElementById(containerId) as HTMLElement | null
      if(!el) return
      const m = new google.maps.Map(el, { center, zoom: 12, mapTypeControl: false, streetViewControl: false })
      markers.forEach((mk) => {
        const marker = new google.maps.Marker({ map: m, position: mk.position, title: mk.title })
        if(mk.url){ marker.addListener('click', () => window.location.href = mk.url!) }
      })
      mapRef.current = m
    }
    if(!existing){ const s=document.createElement('script'); s.id='gmaps-sdk'; s.src=url; s.async=true; s.defer=true; s.onload=init; document.body.appendChild(s) } else { init() }
  }, [containerId, JSON.stringify(center), JSON.stringify(markers)])
  return mapRef
}
