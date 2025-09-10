"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/navbar"
import Link from "next/link"
import {
  Leaf,
  Recycle,
  Truck,
  Package,
  Users,
  Droplets,
  Flower2,
  ShoppingBag,
  Phone,
  Mail,
  MapPin,
  Star,
  ArrowRight,
  CheckCircle,
  Sun,
} from "lucide-react"

// Animated Counter Component
function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

function FloatingPetals() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          animate={{
            y: [-20, -120],
            x: [0, Math.random() * 60 - 30],
            rotate: [0, 360],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 3,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: "100%",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-accent/30">
            <path d="M12 2C8 6 8 14 12 22C16 14 16 6 12 2Z" fill="currentColor" opacity="0.6" />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

function GlowingDiya() {
  return (
    <motion.div
      className="absolute top-8 right-8 w-16 h-16"
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.7, 1, 0.7],
      }}
      transition={{
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      <div className="relative">
        <div className="w-16 h-16 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-xl"></div>
        <Sun className="absolute inset-0 m-auto h-8 w-8 text-accent" />
      </div>
    </motion.div>
  )
}

export default function HomePage() {
  const [formData, setFormData] = useState({
    templeName: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    wasteType: "",
    estimatedQuantity: "",
    message: "",
  })

  const products = [
    {
      name: "Sacred Incense Sticks",
      description: "Handcrafted from recycled temple flowers",
      price: "₹299",
      image: "/incense-sticks-made-from-flowers.jpg",
      category: "Aromatics",
    },
    {
      name: "Temple Bloom Perfume",
      description: "Natural fragrance from flower extracts",
      price: "₹599",
      image: "/natural-perfume-bottle-with-flowers.jpg",
      category: "Fragrance",
    },
    {
      name: "Eco Mosquito Repellent",
      description: "Chemical-free protection from nature",
      price: "₹199",
      image: "/natural-mosquito-repellent-spray.jpg",
      category: "Protection",
    },
    {
      name: "Biogas Energy Kit",
      description: "Clean energy from organic waste",
      price: "₹2,999",
      image: "/biogas-energy-kit-sustainable.jpg",
      category: "Energy",
    },
    {
      name: "Lactic Acid Solution",
      description: "Pure lactic acid from milk waste",
      price: "₹399",
      image: "/lactic-acid-bottle-laboratory.jpg",
      category: "Industrial",
    },
    {
      name: "Sacred Compost",
      description: "Nutrient-rich soil from temple waste",
      price: "₹149",
      image: "/organic-compost-soil-bag.jpg",
      category: "Agriculture",
    },
  ]

  const impactStats = [
    { label: "Liters of Milk Saved", value: 50000, suffix: "L", icon: Droplets },
    { label: "Kg of Flowers Recycled", value: 25000, suffix: "kg", icon: Flower2 },
    { label: "Jobs Created", value: 150, suffix: "+", icon: Users },
    { label: "Carbon Footprint Reduced", value: 75, suffix: "%", icon: Leaf },
  ]

  const processSteps = [
    {
      title: "Collection",
      description: "Temples register and we collect waste using dedicated containers",
      icon: Truck,
      color: "from-primary/20 to-primary/5",
    },
    {
      title: "Recycling",
      description: "Advanced processing transforms waste into valuable materials",
      icon: Recycle,
      color: "from-accent/20 to-accent/5",
    },
    {
      title: "Products",
      description: "Creating sustainable products that honor the sacred origin",
      icon: Package,
      color: "from-chart-3/20 to-chart-3/5",
    },
    {
      title: "Employment",
      description: "Creating meaningful jobs in the circular economy",
      icon: Users,
      color: "from-chart-2/20 to-chart-2/5",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <FloatingPetals />
      <GlowingDiya />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-secondary/20">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 bg-gradient-to-r from-primary via-accent to-chart-3 bg-clip-text text-transparent leading-tight text-balance">
              Transforming Temple Waste into Sustainable Products
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed text-pretty">
              Honoring sacred traditions while creating a sustainable future through innovative recycling of temple
              offerings
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button
                  size="lg"
                  className="bg-amber-800 hover:bg-amber-900 text-white shadow-lg hover:shadow-xl transition-all"
                >
                  Explore Products <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-accent text-accent hover:bg-accent/10 bg-background/50 backdrop-blur-sm shadow-md"
                onClick={() => {
                  const element = document.getElementById("temple-registration")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Register Temple
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Waste Collection Booking */}
      <section id="temple-registration" className="py-16 px-4 bg-gradient-to-br from-card/80 to-muted/40">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif font-bold mb-4 text-balance">Temple Waste Collection</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Register your temple for sustainable waste management
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <Card className="backdrop-blur-sm bg-card/90 border-border/50 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                  <Truck className="h-6 w-6 text-accent" />
                  Collection Registration
                </CardTitle>
                <CardDescription>We'll provide dedicated containers and schedule regular pickups</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* ... existing form content ... */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="templeName">Temple Name</Label>
                    <Input
                      id="templeName"
                      placeholder="Enter temple name"
                      value={formData.templeName}
                      onChange={(e) => setFormData({ ...formData, templeName: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactPerson">Contact Person</Label>
                    <Input
                      id="contactPerson"
                      placeholder="Contact person name"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="temple@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="address">Temple Address</Label>
                  <Textarea
                    id="address"
                    placeholder="Complete temple address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="bg-background/50"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="wasteType">Primary Waste Type</Label>
                    <select
                      id="wasteType"
                      className="w-full p-2 border border-border rounded-md bg-background/50"
                      value={formData.wasteType}
                      onChange={(e) => setFormData({ ...formData, wasteType: e.target.value })}
                    >
                      <option value="">Select waste type</option>
                      <option value="flowers">Flowers</option>
                      <option value="milk">Milk</option>
                      <option value="both">Both Flowers & Milk</option>
                      <option value="other">Other Organic Waste</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="estimatedQuantity">Estimated Daily Quantity</Label>
                    <Input
                      id="estimatedQuantity"
                      placeholder="e.g., 10kg flowers, 5L milk"
                      value={formData.estimatedQuantity}
                      onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="message">Additional Information</Label>
                  <Textarea
                    id="message"
                    placeholder="Any special requirements or additional information"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-background/50"
                  />
                </div>
                <Button className="w-full bg-amber-800 hover:bg-amber-900 text-white shadow-lg hover:shadow-xl transition-all">
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Register for Collection
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dedicated Containers Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-background to-secondary/10">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif font-bold mb-4 text-balance">Specialized Collection Containers</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Custom-designed containers for different types of temple waste
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Flower Collection Container",
                description: "Breathable design preserves flower quality during collection",
                image: "/specialized-container-for-flower-collection-temple.jpg",
                features: ["Ventilated design", "Easy loading", "Odor control", "Large capacity"],
              },
              {
                title: "Milk Collection System",
                description: "Temperature-controlled containers for milk waste",
                image: "/milk-collection-container-stainless-steel.jpg",
                features: ["Insulated walls", "Leak-proof", "Easy cleaning", "Food-grade material"],
              },
              {
                title: "Mixed Waste Container",
                description: "Multi-compartment design for various organic waste",
                image: "/multi-compartment-waste-container-organic.jpg",
                features: ["Separate compartments", "Secure locking", "Weather resistant", "Stackable design"],
              },
            ].map((container, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full backdrop-blur-sm bg-card/90 border-border/50 hover:shadow-xl transition-all duration-300 shadow-lg">
                  <CardContent className="p-6">
                    <img
                      src={
                        container.image ||
                        "/placeholder.svg?height=200&width=400&query=temple waste collection container" ||
                        "/placeholder.svg" ||
                        "/placeholder.svg" ||
                        "/placeholder.svg" ||
                        "/placeholder.svg"
                      }
                      alt={container.title}
                      className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                    />
                    <h3 className="text-xl font-serif font-semibold mb-2">{container.title}</h3>
                    <p className="text-muted-foreground mb-4">{container.description}</p>
                    <div className="space-y-2">
                      {container.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-accent" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-card/60 to-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif font-bold mb-4 text-balance">Sacred Products Store</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Sustainable products crafted from temple offerings
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full backdrop-blur-sm bg-card/90 border-border/50 overflow-hidden group-hover:shadow-2xl transition-all duration-300 shadow-lg">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg?height=200&width=400&query=sustainable temple product"}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-2 right-2 bg-accent/90 text-accent-foreground shadow-md">
                      {product.category}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif font-semibold mb-2">{product.name}</h3>
                    <p className="text-muted-foreground mb-4">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-accent">{product.price}</span>
                      <Button
                        size="sm"
                        className="bg-amber-800 hover:bg-amber-900 text-white shadow-md hover:shadow-lg transition-all"
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Dashboard */}
      <section className="py-16 px-4 bg-gradient-to-br from-background to-chart-2/10">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif font-bold mb-4 text-balance">Our Environmental Impact</h2>
            <p className="text-xl text-muted-foreground text-pretty">Real-time metrics of our sustainability efforts</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center backdrop-blur-sm bg-card/90 border-border/50 hover:shadow-xl transition-all duration-300 shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent"></div>
                  <CardContent className="p-6 relative">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 shadow-lg">
                        <stat.icon className="h-8 w-8 text-accent" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-accent mb-2 font-serif">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Process Flow */}
      <section className="py-16 px-4 bg-gradient-to-br from-card/50 to-secondary/20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif font-bold mb-4 text-balance">How Redivine Works</h2>
            <p className="text-xl text-muted-foreground text-pretty">From sacred waste to sustainable products</p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.6,
                  ease: "easeOut",
                }}
                className="relative flex items-start mb-16 last:mb-0"
              >
                {/* Vertical connecting line with gradient */}
                {index < processSteps.length - 1 && (
                  <div className="absolute left-10 top-20 w-1 h-20 bg-gradient-to-b from-accent via-primary/60 to-accent/30 rounded-full shadow-sm"></div>
                )}

                {/* Icon circle with enhanced styling and glow effect */}
                <div className="relative flex-shrink-0">
                  <div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-2xl border-2 border-accent/20 relative z-10 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <step.icon className="h-10 w-10 text-foreground drop-shadow-sm" />
                    {/* Subtle glow effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/30 to-primary/20 animate-pulse opacity-60"></div>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent"></div>
                  </div>

                  {/* Enhanced glow ring */}
                  <div className="absolute inset-0 w-20 h-20 rounded-full bg-gradient-to-br from-accent/20 to-primary/10 blur-md animate-pulse"></div>
                </div>

                {/* Content with enhanced styling */}
                <div className="ml-8 flex-1 group">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.2 }}
                    className="bg-gradient-to-r from-card/80 to-card/60 backdrop-blur-sm rounded-lg p-6 border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <h3 className="text-xl font-serif font-semibold mb-3 text-foreground bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-pretty">{step.description}</p>

                    {/* Decorative accent line */}
                    <div className="mt-4 w-12 h-0.5 bg-gradient-to-r from-accent to-primary rounded-full"></div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-accent/10 to-chart-3/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_var(--accent)_1px,_transparent_1px)] bg-[length:40px_40px]"></div>
        </div>
        <div className="container mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-serif font-bold mb-6 text-balance">Join the Redivine Movement</h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Be part of the sustainable revolution that honors tradition while protecting our planet
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-amber-800 hover:bg-amber-900 text-white shadow-xl hover:shadow-2xl transition-all"
                onClick={() => {
                  const element = document.getElementById("temple-registration")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                <Users className="mr-2 h-5 w-5" />
                Register as Temple
              </Button>
              <Link href="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-accent text-accent hover:bg-accent/10 bg-background/50 backdrop-blur-sm shadow-lg"
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Shop Sustainable Products
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card/80 border-t border-border shadow-inner">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
                Redivine
              </h3>
              <p className="text-muted-foreground mb-4 text-pretty">
                Transforming temple waste into sustainable products while honoring sacred traditions.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center shadow-md">
                  <Star className="h-4 w-4 text-accent" />
                </div>
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center shadow-md">
                  <Leaf className="h-4 w-4 text-accent" />
                </div>
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center shadow-md">
                  <Recycle className="h-4 w-4 text-accent" />
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-serif font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Incense Sticks</li>
                <li>Natural Perfumes</li>
                <li>Mosquito Repellent</li>
                <li>Biogas Kits</li>
                <li>Lactic Acid</li>
                <li>Organic Compost</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Waste Collection</li>
                <li>Container Supply</li>
                <li>Processing</li>
                <li>Product Manufacturing</li>
                <li>Eco Delivery</li>
                <li>Impact Tracking</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>hello@redivine.eco</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Mumbai, Maharashtra</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Redivine. All rights reserved. Made with 💚 for a sustainable future.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
