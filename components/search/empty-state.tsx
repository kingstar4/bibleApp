"use client"
import { BookAnimation } from "@/components/animations/book-animation"

export function EmptyState() {
  return (
    <div className="text-center py-16 animate-in fade-in duration-500 space-y-6">
      <div className="flex justify-center">
        <BookAnimation className="w-20 h-20" />
      </div>

      <h3 className="text-lg font-semibold text-foreground">No Saved Verses Yet</h3>
      <p className="text-muted-foreground max-w-sm mx-auto">
        Start searching for Bible verses and save your favorites here. Your saved verses will appear in this collection.
      </p>
    </div>
  )
}
