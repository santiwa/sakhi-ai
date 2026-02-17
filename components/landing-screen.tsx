"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Leaf, Heart, Sparkles } from "lucide-react"

interface LandingScreenProps {
  onStart: () => void
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-lavender-light px-4 py-12">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-lavender-accent/40 blur-3xl" />
        <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-lavender/20 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 h-40 w-40 rounded-full bg-lavender-accent/30 blur-2xl" />
      </div>

      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        {/* Lotus illustration */}
        <div className="mb-8 flex items-center justify-center">
          <div className="relative h-48 w-48 md:h-56 md:w-56 overflow-hidden rounded-full border-4 border-lavender-accent/50 shadow-lg">
            <Image
              src="/images/lotus-hero.jpg"
              alt="Lotus flower illustration representing wellness and nourishment"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Feature badges */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-lavender-dark shadow-sm">
            <Leaf className="h-3.5 w-3.5 text-lavender" />
            Ayurveda-inspired
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-lavender-dark shadow-sm">
            <Heart className="h-3.5 w-3.5 text-lavender" />
            Women-first
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-lavender-dark shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-lavender" />
            AI-powered
          </span>
        </div>

        {/* Title */}
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-lavender-deep md:text-5xl lg:text-6xl text-balance">
          NourishYou Sakhi
        </h1>

        {/* Subtitle */}
        <p className="mb-10 max-w-md text-lg leading-relaxed text-muted-foreground md:text-xl text-pretty">
          Personalized Indian nutrition guidance for every stage of womanhood.
        </p>

        {/* CTA Button */}
        <Button
          onClick={onStart}
          size="lg"
          className="rounded-full bg-lavender px-10 py-6 text-base font-semibold text-card shadow-lg transition-all hover:bg-lavender-dark hover:shadow-xl focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2 md:text-lg"
        >
          Create my meal plan
        </Button>

        {/* Subtle subtext */}
        <p className="mt-6 text-sm text-muted-foreground">
          No sign-up required. 100% free.
        </p>
      </div>
    </main>
  )
}
