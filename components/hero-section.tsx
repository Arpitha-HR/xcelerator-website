"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Calculate zoom-out effect based on scroll
  const scale = Math.max(0.5, 1 - scrollY * 0.001)
  const opacity = Math.max(0, 1 - scrollY * 0.003)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with subtle pattern */}
      <div
        className="absolute inset-0 bg-background"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.02) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.01) 0%, transparent 50%)
          `,
        }}
      />

      {/* Main content with zoom effect */}
      <div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{
          transform: `scale(${scale})`,
          opacity: opacity,
        }}
      >
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <span className="text-muted-foreground text-sm font-mono tracking-wider uppercase">
            {"Education • Technology • Transformation"}
          </span>
        </div>

        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-balance mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          Tools That Enable
          <br />
          <span className="font-normal">Future Learning</span>
        </h1>

        <p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          Transforming education through innovative SaaS solutions that enable personalized learning, community
          collaboration, and scalable knowledge discovery for the modern world.
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center animate-fade-in-up"
        style={{
          animationDelay: "1s",
          opacity: Math.max(0, 1 - scrollY * 0.01),
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-mono tracking-wider uppercase text-muted-foreground">Scroll to Reveal</span>
          <ChevronDown className="w-5 h-5 text-muted-foreground animate-bounce-subtle" />
        </div>
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />
    </section>
  )
}
