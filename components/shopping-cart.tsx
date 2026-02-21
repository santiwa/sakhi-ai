"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { toast } from "sonner"
import type { CartItem } from "@/lib/meal-data"

interface ShoppingCartProps {
  items: CartItem[]
  onBack: () => void
  onClear: () => void
}

export function ShoppingCart({ items, onBack, onClear }: ShoppingCartProps) {
  const groupedBySection = items.reduce(
    (acc, item) => {
      if (!acc[item.section]) {
        acc[item.section] = []
      }
      acc[item.section].push(item)
      return acc
    },
    {} as Record<string, CartItem[]>
  )

  const handleOpenBlinkit = () => {
    const query = items
      .map((i) => `${i.quantity}${i.unit} ${i.ingredient}`)
      .join(", ")
    window.open(`https://blinkit.com/s?q=${encodeURIComponent(query)}`)
    toast.success("Opening Blinkit...")
  }

  const handleOpenZepto = () => {
    const query = items
      .map((i) => `${i.quantity}${i.unit} ${i.ingredient}`)
      .join(", ")
    window.open(`https://www.zeptonow.com/search?q=${encodeURIComponent(query)}`)
    toast.success("Opening Zepto...")
  }

  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8">
      <div className="mx-auto max-w-2xl">
        {/* Back button */}
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Shopping List
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {items.length} item{items.length !== 1 ? "s" : ""} in your list
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl bg-card p-8 text-center">
            <p className="text-muted-foreground">Your shopping list is empty</p>
            <Button onClick={onBack} className="mt-4 rounded-lg">
              Add items
            </Button>
          </div>
        ) : (
          <>
            {/* Items Grouped by Section */}
            <div className="space-y-6 mb-8">
              {Object.entries(groupedBySection).map(([section, sectionItems]) => (
                <div key={section} className="rounded-2xl bg-card p-6">
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                    {section}
                  </h3>
                  <ul className="space-y-2">
                    {sectionItems.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-foreground">{item.ingredient}</span>
                        <span className="font-semibold text-lavender">
                          {item.quantity} {item.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <Button
                onClick={handleOpenBlinkit}
                className="w-full gap-2 rounded-xl bg-yellow-500 py-6 font-bold text-white hover:bg-yellow-600"
              >
                <ExternalLink className="h-4 w-4" />
                Buy on Blinkit
              </Button>
              <Button
                onClick={handleOpenZepto}
                className="w-full gap-2 rounded-xl bg-blue-600 py-6 font-bold text-white hover:bg-blue-700"
              >
                <ExternalLink className="h-4 w-4" />
                Buy on Zepto
              </Button>
              <Button
                variant="outline"
                onClick={onClear}
                className="w-full rounded-xl py-5"
              >
                Clear List
              </Button>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
