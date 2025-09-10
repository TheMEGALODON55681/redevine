"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import { Droplets, Flower2, Users, Leaf, Factory, Recycle, TreePine, Award } from "lucide-react"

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

export default function ImpactPage() {
  const primaryStats = [
    { label: "Liters of Milk Saved", value: 50000, suffix: "L", icon: Droplets, color: "text-blue-600" },
    { label: "Kg of Flowers Recycled", value: 25000, suffix: "kg", icon: Flower2, color: "text-pink-600" },
    { label: "Jobs Created", value: 150, suffix: "+", icon: Users, color: "text-purple-600" },
    { label: "Carbon Footprint Reduced", value: 75, suffix: "%", icon: Leaf, color: "text-green-600" },
  ]

  const secondaryStats = [
    { label: "Temples Partnered", value: 89, icon: Award, color: "text-amber-600" },
    { label: "Products Manufactured", value: 12500, icon: Factory, color: "text-indigo-600" },
    { label: "Waste Diverted from Landfills", value: 95, suffix: "%", icon: Recycle, color: "text-emerald-600" },
    { label: "Trees Equivalent Saved", value: 340, icon: TreePine, color: "text-teal-600" },
  ]

  const milestones = [
    {
      year: "2024",
      title: "Launch Year",
      description: "Started operations with 5 temples in Mumbai",
      achievements: ["First 1000kg flowers recycled", "10 jobs created", "5 product lines launched"],
    },
    {
      year: "2023",
      title: "Expansion Phase",
      description: "Scaled to 50+ temples across Maharashtra",
      achievements: ["25,000L milk waste processed", "100+ jobs created", "Carbon neutral operations"],
    },
    {
      year: "2022",
      title: "Innovation Year",
      description: "Developed advanced processing techniques",
      achievements: [
        "Patent for flower-to-incense process",
        "Biogas technology integration",
        "Award for sustainability",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-primary via-accent to-chart-3 bg-clip-text text-transparent text-balance">
              Environmental Impact
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Real-time metrics of our sustainability efforts and positive change
            </p>
          </motion.div>

          {/* Primary Impact Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {primaryStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center backdrop-blur-sm bg-card/90 border-border/50 hover:shadow-xl transition-all duration-300 shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent"></div>
                  <CardContent className="p-8 relative">
                    <div className="flex justify-center mb-6">
                      <div className="p-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 shadow-lg">
                        <stat.icon className={`h-8 w-8 ${stat.color}`} />
                      </div>
                    </div>
                    <div className="text-4xl font-bold text-accent mb-3 font-serif">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-muted-foreground font-medium text-balance">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Secondary Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-serif font-bold text-center mb-8">Additional Impact Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {secondaryStats.map((stat, index) => (
                <Card
                  key={index}
                  className="backdrop-blur-sm bg-card/90 border-border/50 hover:shadow-lg transition-all"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold">
                          <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                        </p>
                      </div>
                      <div className={`p-3 rounded-full bg-muted/50 ${stat.color}`}>
                        <stat.icon className="h-6 w-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Milestones Timeline */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Journey</h2>
            <div className="max-w-4xl mx-auto">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative flex items-start mb-12 last:mb-0"
                >
                  {/* Timeline line */}
                  {index < milestones.length - 1 && (
                    <div className="absolute left-8 top-20 w-0.5 h-24 bg-gradient-to-b from-accent/50 to-primary/30"></div>
                  )}

                  {/* Year badge */}
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shadow-xl border border-border/20 relative z-10">
                    <span className="text-sm font-bold text-accent">{milestone.year}</span>
                  </div>

                  {/* Content */}
                  <Card className="ml-8 flex-1 backdrop-blur-sm bg-card/90 border-border/50 shadow-lg">
                    <CardHeader>
                      <CardTitle className="font-serif">{milestone.title}</CardTitle>
                      <CardDescription>{milestone.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {milestone.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 rounded-full bg-accent"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
