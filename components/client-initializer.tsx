"use client"

import { useEffect } from "react"
import { initializeDefaultData } from "@/utils/localStorage"

export function ClientInitializer() {
  useEffect(() => {
    // Initialize default data on client side
    initializeDefaultData()
  }, [])

  return null
}
