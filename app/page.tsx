"use client"

import { useEffect } from "react"

// Static list of URLs for redirection
const REDIRECT_URLS = [
  "https://www.walmart.com",
  "https://www.wikipedia.org",
  "https://www.github.com",
  "https://www.stackoverflow.com",
  "https://www.reddit.com",
]

const MAX_VISITS = 3
const STORAGE_KEY = "visitCounter"

export default function Home() {
  useEffect(() => {
    // Get current visit count from localStorage
    const storedCount = localStorage.getItem(STORAGE_KEY)
    const currentCount = storedCount ? Number.parseInt(storedCount, 10) : 0

    console.log("[v0] Current visit count:", currentCount)

    // If counter is 0 or hasn't been initialized, start at 1
    if (currentCount === 0) {
      console.log("[v0] First visit detected, initializing counter to 1")
      localStorage.setItem(STORAGE_KEY, "1")

      // Redirect to random URL
      const randomUrl = REDIRECT_URLS[Math.floor(Math.random() * REDIRECT_URLS.length)]
      console.log("[v0] Redirecting to:", randomUrl)
      window.location.href = randomUrl
      return
    }

    // If counter is less than max, increment and redirect
    if (currentCount < MAX_VISITS) {
      const newCount = currentCount + 1
      console.log("[v0] Incrementing counter to:", newCount)
      localStorage.setItem(STORAGE_KEY, newCount.toString())

      // Redirect to random URL
      const randomUrl = REDIRECT_URLS[Math.floor(Math.random() * REDIRECT_URLS.length)]
      console.log("[v0] Redirecting to:", randomUrl)
      window.location.href = randomUrl
      return
    }

    // If counter has reached max, reset to 0 and show blank page
    if (currentCount >= MAX_VISITS) {
      console.log("[v0] Max visits reached, resetting counter to 0")
      localStorage.setItem(STORAGE_KEY, "0")
      // Don't redirect, just show the blank page
    }
  }, [])

  return <main className="min-h-screen bg-background">{/* Blank page - no visible content */}</main>
}
