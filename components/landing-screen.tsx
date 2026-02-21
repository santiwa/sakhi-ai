"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Leaf, Heart, Sparkles, ChefHat, ShoppingBag, UtensilsCrossed, Apple } from "lucide-react"

interface LandingScreenProps {
  onStart: () => void
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  const exampleMeals = [
    {
      name: "Ragi Vegetable Chilla",
      tags: ["High calcium", "Iron-rich"],
      image: "/images/ragi-chilla-authentic.jpg",
    },
    {
      name: "Palak Chana Bowl",
      tags: ["PCOS-friendly", "High protein"],
      image: "/images/palak-chana-authentic.jpg",
    },
    {
      name: "Methi Thepla with Curd",
      tags: ["Hormone support", "Energy boost"],
      image: "/images/methi-thepla.jpg",
    },
  ]

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden bg-lavender-light px-4 py-8 md:py-12">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-lavender-accent/40 blur-3xl" />
        <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-lavender/20 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 h-40 w-40 rounded-full bg-lavender-accent/30 blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
        {/* Lotus illustration */}
        <div className="mb-8 flex items-center justify-center w-full">
          <div className="relative h-40 w-40 md:h-48 md:w-48 overflow-hidden rounded-full border-4 border-lavender-accent/50 shadow-lg">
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
        <div className="mb-3 flex w-full justify-center">
          <h1 className="max-w-2xl text-center text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-lavender-deep text-balance leading-tight">
            Personalized Indian meals for your body, hormones & health goals.
          </h1>
        </div>

        {/* Sub-headline */}
        <div className="mb-10 flex w-full justify-center">
          <p className="max-w-2xl text-center text-base md:text-lg leading-relaxed text-muted-foreground text-pretty">
            Built for women across every life stage — from PCOS and thyroid care to pregnancy, postpartum, perimenopause and menopause.
          </p>
        </div>

        {/* Meal Preview Section */}
        <div className="mb-12 w-full max-w-3xl">
          <h2 className="mb-5 text-center text-lg font-semibold text-lavender-deep">
            See how Sakhi personalizes your meals
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-2 md:justify-center md:overflow-visible">
            {exampleMeals.map((meal, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-52 rounded-2xl border border-lavender-accent/60 bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-40 w-full overflow-hidden bg-lavender-accent/20 rounded-t-xl">
                  <Image
                    src={meal.image}
                    alt={meal.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="font-semibold text-sm text-foreground mb-2 line-clamp-2">
                    {meal.name}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {meal.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="inline-block rounded-full bg-lavender-accent/50 px-2.5 py-1 text-xs font-medium text-lavender-deep"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Strip */}
        <div className="mb-12 w-full max-w-3xl grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex flex-col items-center gap-2 text-center p-3 rounded-xl bg-lavender-accent/20">
            <Apple className="h-6 w-6 text-lavender" />
            <p className="text-xs md:text-sm font-medium text-foreground">Personalized nutrition</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center p-3 rounded-xl bg-lavender-accent/20">
            <ChefHat className="h-6 w-6 text-lavender" />
            <p className="text-xs md:text-sm font-medium text-foreground">Guided recipes</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center p-3 rounded-xl bg-lavender-accent/20">
            <ShoppingBag className="h-6 w-6 text-lavender" />
            <p className="text-xs md:text-sm font-medium text-foreground">Buy instantly</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center p-3 rounded-xl bg-lavender-accent/20">
            <UtensilsCrossed className="h-6 w-6 text-lavender" />
            <p className="text-xs md:text-sm font-medium text-foreground">Order nearby</p>
          </div>
        </div>

        {/* CTA Button with context */}
        <div className="flex flex-col items-center gap-4 w-full max-w-sm">
          <Button
            onClick={onStart}
            size="lg"
            className="w-full rounded-full bg-lavender px-10 py-6 text-base font-semibold text-card shadow-lg transition-all hover:bg-lavender-dark hover:shadow-xl focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2 md:text-lg"
          >
            Create my personalized meal plan
          </Button>
          <p className="text-xs md:text-sm text-muted-foreground text-center">
            Takes ~60 seconds
          </p>
        </div>

        {/* Subtle subtext */}
        <p className="mt-8 text-xs md:text-sm text-muted-foreground">
          No sign-up required. 100% free.
        </p>
      </div>
    </main>
  )
}
