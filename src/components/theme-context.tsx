"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

type ThemeContextValue = {
  isDark: boolean
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export function ThemeProviderSimple({ children }: { children: React.ReactNode }) {
  // Single boolean to store dark/light mode
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return true
    const stored = localStorage.getItem("isDark")
    if (stored !== null) return stored === "true"
    // default to dark as requested
    return true
  })

  // Reflect mode to <html> class and persist
  useEffect(() => {
    const root = document.documentElement
    if (isDark) root.classList.add("dark")
    else root.classList.remove("dark")
    localStorage.setItem("isDark", String(isDark))
  }, [isDark])

  const toggle = () => setIsDark((d) => !d)

  return <ThemeContext.Provider value={{ isDark, toggle }}>{children}</ThemeContext.Provider>
}

export function useThemeSimple() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useThemeSimple must be used within ThemeProviderSimple")
  return ctx
}
