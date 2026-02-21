"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { X, Plus } from "lucide-react"
import type { Recipe } from "@/lib/meal-data"

interface DessertModalProps {
  onAddDessert: (dessert: Recipe) => void
  onSkip: () => void
}

const DESSERTS: Recipe[] = [
  {
    id: "dessert-1",
    name: "Jaggery Ladoo",
    image: "/images/jaggery_ladoo.jpg",
    mealType: "dessert",
    servings: 1,
    prepTime: 10,
    cookTime: 10,
    note: "Golden sweetness made with jaggery and peanuts",
    benefits: ["Energy boost", "Iron-rich"],
    tags: ["Sweet", "Traditional"],
    ingredients: [],
    steps: [],
    tips: [],
    nutrition: { calories: 120, protein: 3, calcium: 30, iron: 1, magnesium: 15, potassium: 80, fiber: 1 },
  },
  {
    id: "dessert-2",
    name: "Ragi Halwa",
    image: "/images/ragi_halwa.jpg",
    mealType: "dessert",
    servings: 1,
    prepTime: 5,
    cookTime: 20,
    note: "Creamy millet pudding with cardamom and nuts",
    benefits: ["Calcium-rich", "Warming"],
    tags: ["Creamy", "Traditional"],
    ingredients: [],
    steps: [],
    tips: [],
    nutrition: { calories: 140, protein: 2, calcium: 100, iron: 1.5, magnesium: 25, potassium: 100, fiber: 2 },
  },
  {
    id: "dessert-3",
    name: "Kheer",
    image: "/images/kheer.jpg",
    mealType: "dessert",
    servings: 1,
    prepTime: 5,
    cookTime: 25,
    note: "Delicate rice pudding infused with cardamom",
    benefits: ["Soothing", "Calcium-rich"],
    tags: ["Creamy", "Festive"],
    ingredients: [],
    steps: [],
    tips: [],
    nutrition: { calories: 130, protein: 2.5, calcium: 90, iron: 0.5, magnesium: 12, potassium: 70, fiber: 1 },
  },
  {
    id: "dessert-4",
    name: "Date Nut Bite",
    image: "/images/date_nut_bite.jpg",
    mealType: "dessert",
    servings: 1,
    prepTime: 15,
    cookTime: 0,
    note: "Energy-packed bites with dates and nuts",
    benefits: ["Quick energy", "No-cook"],
    tags: ["Healthy", "Energy"],
    ingredients: [],
    steps: [],
    tips: [],
    nutrition: { calories: 110, protein: 2, calcium: 20, iron: 1, magnesium: 30, potassium: 120, fiber: 2 },
  },
  {
    id: "dessert-5",
    name: "Til Ladoo",
    image: "/images/til_ladoo.jpg",
    mealType: "dessert",
    servings: 1,
    prepTime: 10,
    cookTime: 5,
    note: "Sesame seed balls with jaggery warmth",
    benefits: ["Calcium boost", "Warming"],
    tags: ["Sesame", "Traditional"],
    ingredients: [],
    steps: [],
    tips: [],
    nutrition: { calories: 125, protein: 3, calcium: 110, iron: 1.2, magnesium: 35, potassium: 90, fiber: 1.5 },
  },
]

export function DessertModal({ onAddDessert, onSkip }: DessertModalProps) {
  const [selectedDessert, setSelectedDessert] = useState<string | null>(null)

  const handleAddDessert = (dessert: Recipe) => {
    onAddDessert(dessert)
    setSelectedDessert(dessert.id)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/40">
      <div className="w-full animate-in slide-in-from-bottom rounded-t-3xl bg-card p-6 shadow-2xl md:max-w-2xl md:rounded-3xl md:mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Add a small sweet treat?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pairs well with your meal (optional)
            </p>
          </div>
          <button
            onClick={onSkip}
            className="rounded-full p-1.5 hover:bg-muted"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Desserts Scroll */}
        <div className="mb-6 flex gap-3 overflow-x-auto pb-2">
          {DESSERTS.map((dessert) => (
            <button
              key={dessert.id}
              onClick={() => handleAddDessert(dessert)}
              className="flex-shrink-0 w-24 md:w-28"
            >
              <div className="relative h-24 md:h-28 overflow-hidden rounded-xl border-2 transition-all hover:border-lavender"
                style={{
                  borderColor: selectedDessert === dessert.id ? "rgb(200, 162, 200)" : "rgb(230, 216, 243)",
                }}>
                <Image
                  src={dessert.image}
                  alt={dessert.name}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-foreground line-clamp-2 text-center">
                {dessert.name}
              </p>
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            onClick={onSkip}
            variant="outline"
            size="lg"
            className="flex-1 rounded-full border-lavender/40 text-foreground hover:border-lavender hover:bg-lavender-accent/10"
          >
            Skip
          </Button>
          <Button
            onClick={() => {
              const selected = DESSERTS.find((d) => d.id === selectedDessert)
              if (selected) {
                onAddDessert(selected)
              }
            }}
            disabled={!selectedDessert}
            size="lg"
            className="flex-1 gap-2 rounded-full bg-lavender text-card hover:bg-lavender-dark disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            Add dessert
          </Button>
        </div>
      </div>
    </div>
  )
}
