"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import Navbar from "@/components/navbar"
import { Search, ShoppingCart, Star, Leaf } from "lucide-react"

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const products = [
    {
      id: 1,
      name: "Sacred Incense Sticks",
      description: "Handcrafted from recycled temple flowers with traditional fragrances",
      price: "₹299",
      originalPrice: "₹399",
      image: "/incense-sticks-made-from-flowers.jpg",
      category: "Aromatics",
      rating: 4.8,
      reviews: 124,
      inStock: true,
    },
    {
      id: 2,
      name: "Temple Bloom Perfume",
      description: "Natural fragrance extracted from sacred temple flowers",
      price: "₹599",
      originalPrice: "₹799",
      image: "/natural-perfume-bottle-with-flowers.jpg",
      category: "Fragrance",
      rating: 4.9,
      reviews: 89,
      inStock: true,
    },
    {
      id: 3,
      name: "Eco Mosquito Repellent",
      description: "Chemical-free protection using natural temple waste extracts",
      price: "₹199",
      originalPrice: "₹249",
      image: "/natural-mosquito-repellent-spray.jpg",
      category: "Protection",
      rating: 4.7,
      reviews: 156,
      inStock: true,
    },
    {
      id: 4,
      name: "Biogas Energy Kit",
      description: "Complete clean energy solution from organic temple waste",
      price: "₹2,999",
      originalPrice: "₹3,499",
      image: "/biogas-energy-kit-sustainable.jpg",
      category: "Energy",
      rating: 4.6,
      reviews: 43,
      inStock: false,
    },
    {
      id: 5,
      name: "Lactic Acid Solution",
      description: "Pure lactic acid derived from temple milk waste",
      price: "₹399",
      originalPrice: "₹499",
      image: "/lactic-acid-bottle-laboratory.jpg",
      category: "Industrial",
      rating: 4.5,
      reviews: 67,
      inStock: true,
    },
    {
      id: 6,
      name: "Sacred Compost",
      description: "Nutrient-rich organic fertilizer from temple flower waste",
      price: "₹149",
      originalPrice: "₹199",
      image: "/organic-compost-soil-bag.jpg",
      category: "Agriculture",
      rating: 4.8,
      reviews: 203,
      inStock: true,
    },
  ]

  const categories = ["all", "Aromatics", "Fragrance", "Protection", "Energy", "Industrial", "Agriculture"]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-primary via-accent to-chart-3 bg-clip-text text-transparent text-balance">
              Sacred Products Store
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Sustainable products crafted with reverence from temple offerings
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background/50 backdrop-blur-sm"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? "bg-amber-800 hover:bg-amber-900 text-white"
                        : "border-accent text-accent hover:bg-accent/10"
                    }
                  >
                    {category === "all" ? "All Products" : category}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full backdrop-blur-sm bg-card/90 border-border/50 overflow-hidden group-hover:shadow-2xl transition-all duration-300 shadow-lg">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-2 right-2 bg-accent/90 text-accent-foreground shadow-md">
                      {product.category}
                    </Badge>
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Badge variant="secondary" className="bg-red-100 text-red-800">
                          Out of Stock
                        </Badge>
                      </div>
                    )}
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        <Leaf className="h-3 w-3 mr-1" />
                        Eco-Friendly
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif font-semibold mb-2">{product.name}</h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{product.description}</p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-accent">{product.price}</span>
                        <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                      </div>
                      <Button
                        size="sm"
                        disabled={!product.inStock}
                        className="bg-amber-800 hover:bg-amber-900 text-white shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        {product.inStock ? "Add to Cart" : "Notify Me"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <p className="text-xl text-muted-foreground">No products found matching your criteria.</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
