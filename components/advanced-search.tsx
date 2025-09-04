"use client"

import { useState } from "react"
import { Search, ChevronDown, ChevronUp, Tag, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { getAllTags, getAllAttributeKeys, getAttributeValues } from "@/data/products"

export type SearchFilters = {
  query: string
  tags: string[]
  attributes: Record<string, string[]>
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void
  initialFilters?: SearchFilters
}

export function AdvancedSearch({ onSearch, initialFilters }: AdvancedSearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState(initialFilters?.query || "")
  const [selectedTags, setSelectedTags] = useState<string[]>(initialFilters?.tags || [])
  const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string[]>>(
    initialFilters?.attributes || {},
  )

  const allTags = getAllTags()
  const attributeKeys = getAllAttributeKeys()

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const handleAttributeChange = (key: string, value: string) => {
    setSelectedAttributes((prev) => {
      const current = prev[key] || []

      // If value is already selected, remove it, otherwise add it
      const updated = current.includes(value) ? current.filter((v) => v !== value) : [...current, value]

      return {
        ...prev,
        [key]: updated,
      }
    })
  }

  const handleSearch = () => {
    onSearch({
      query: searchQuery,
      tags: selectedTags,
      attributes: selectedAttributes,
    })
  }

  const handleClearFilters = () => {
    setSearchQuery("")
    setSelectedTags([])
    setSelectedAttributes({})

    onSearch({
      query: "",
      tags: [],
      attributes: {},
    })
  }

  const hasActiveFilters =
    searchQuery || selectedTags.length > 0 || Object.values(selectedAttributes).some((values) => values.length > 0)

  return (
    <div className="w-full space-y-4 border rounded-lg p-4">
      <div className="flex flex-col space-y-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            className="w-full bg-background pl-8 pr-20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <Button size="sm" className="absolute right-1 top-1 h-8" onClick={handleSearch}>
            Search
          </Button>
        </div>

        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <div className="flex items-center justify-between">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="p-0">
                {isOpen ? <ChevronUp className="h-4 w-4 mr-1" /> : <ChevronDown className="h-4 w-4 mr-1" />}
                <span>Advanced Search</span>
              </Button>
            </CollapsibleTrigger>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={handleClearFilters} className="h-8 px-2">
                <X className="h-4 w-4 mr-1" />
                Clear filters
              </Button>
            )}
          </div>

          <CollapsibleContent className="mt-4 space-y-4">
            {/* Tags Section */}
            <div>
              <h3 className="text-sm font-medium mb-2 flex items-center">
                <Tag className="h-4 w-4 mr-1" />
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant={selectedTags.includes(tag) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/90 transition-colors"
                    onClick={() => handleTagToggle(tag)}
                  >
                    {tag}
                    {selectedTags.includes(tag) && <X className="ml-1 h-3 w-3" />}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Attributes Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Attributes</h3>

              {attributeKeys.map((key) => (
                <div key={key} className="space-y-2">
                  <h4 className="text-xs font-medium text-muted-foreground">{key}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {getAttributeValues(key).map((value) => {
                      const isSelected = selectedAttributes[key]?.includes(value) || false

                      return (
                        <div key={`${key}-${value}`} className="flex items-center space-x-2">
                          <Checkbox
                            id={`${key}-${value}`}
                            checked={isSelected}
                            onCheckedChange={() => handleAttributeChange(key, value)}
                          />
                          <Label htmlFor={`${key}-${value}`} className="text-sm font-normal">
                            {value}
                          </Label>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={handleSearch} className="w-full">
              Apply Filters
            </Button>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 pt-2">
          {selectedTags.map((tag) => (
            <Badge key={tag} variant="secondary" className="flex items-center gap-1">
              {tag}
              <X className="h-3 w-3 cursor-pointer" onClick={() => handleTagToggle(tag)} />
            </Badge>
          ))}

          {Object.entries(selectedAttributes).map(([key, values]) =>
            values.map((value) => (
              <Badge key={`${key}-${value}`} variant="secondary" className="flex items-center gap-1">
                {key}: {value}
                <X className="h-3 w-3 cursor-pointer" onClick={() => handleAttributeChange(key, value)} />
              </Badge>
            )),
          )}
        </div>
      )}
    </div>
  )
}
