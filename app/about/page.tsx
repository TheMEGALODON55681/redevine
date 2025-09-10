"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import { Heart, Target, Eye, Users, Leaf, Globe } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Reverence",
      description: "Honoring the sacred nature of temple offerings while transforming them sustainably",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Creating a circular economy that benefits both environment and communities",
    },
    {
      icon: Users,
      title: "Community",
      description: "Empowering local communities through meaningful employment and skill development",
    },
    {
      icon: Globe,
      title: "Innovation",
      description: "Pioneering eco-friendly technologies that respect tradition while embracing progress",
    },
  ]

  const team = [
    {
      name: "Priya Sharma",
      role: "Founder & CEO",
      description: "Environmental engineer with 10+ years in sustainable waste management",
      image: "/indian-woman-ceo-environmental-engineer.jpg",
    },
    {
      name: "Rajesh Kumar",
      role: "Head of Operations",
      description: "Former temple administrator with deep understanding of religious practices",
      image: "/indian-man-operations-manager-temple.jpg",
    },
    {
      name: "Dr. Meera Patel",
      role: "Chief Technology Officer",
      description: "Biotechnology expert specializing in organic waste processing",
      image: "/indian-woman-scientist-biotechnology.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-primary via-accent to-chart-3 bg-clip-text text-transparent text-balance">
              About Redivine
            </h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Bridging ancient wisdom with modern sustainability to create a better tomorrow
            </p>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-16"
          >
            <Card className="backdrop-blur-sm bg-card/90 border-border/50 shadow-xl">
              <CardContent className="p-12 text-center">
                <Target className="h-16 w-16 text-accent mx-auto mb-6" />
                <h2 className="text-3xl font-serif font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto text-pretty">
                  To transform temple waste into valuable, sustainable products while preserving the sanctity of
                  religious practices. We believe that environmental stewardship and spiritual reverence can coexist,
                  creating a model for sustainable development that honors both tradition and innovation.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Vision Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <Card className="backdrop-blur-sm bg-card/90 border-border/50 shadow-xl">
              <CardContent className="p-12 text-center">
                <Eye className="h-16 w-16 text-accent mx-auto mb-6" />
                <h2 className="text-3xl font-serif font-bold mb-6">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto text-pretty">
                  To become India's leading platform for sacred waste transformation, expanding to every temple across
                  the nation. We envision a future where no temple offering goes to waste, where every flower and drop
                  of milk contributes to environmental healing and community prosperity.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full backdrop-blur-sm bg-card/90 border-border/50 hover:shadow-xl transition-all duration-300 shadow-lg text-center">
                    <CardContent className="p-8">
                      <div className="flex justify-center mb-6">
                        <div className="p-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 shadow-lg">
                          <value.icon className="h-8 w-8 text-accent" />
                        </div>
                      </div>
                      <h3 className="text-xl font-serif font-semibold mb-4">{value.title}</h3>
                      <p className="text-muted-foreground text-pretty">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-serif font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Redivine was born from a simple observation: thousands of temples across India generate enormous
                    amounts of organic waste daily, yet this sacred material often ends up in landfills, contributing to
                    environmental degradation.
                  </p>
                  <p>
                    Our founder, Priya Sharma, witnessed this firsthand during her visits to temples in Mumbai. She
                    realized that with proper processing, these offerings could be transformed into valuable products
                    while maintaining their spiritual significance.
                  </p>
                  <p>
                    Starting with just five temples in 2024, we've grown into a movement that combines ancient wisdom
                    with modern technology, creating sustainable solutions that honor both our environment and our
                    traditions.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/temple-flowers-waste-recycling-sustainable.jpg"
                  alt="Temple waste transformation process"
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </motion.div>

          {/* Team Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <h2 className="text-3xl font-serif font-bold text-center mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="backdrop-blur-sm bg-card/90 border-border/50 hover:shadow-xl transition-all duration-300 shadow-lg text-center">
                    <CardContent className="p-8">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-24 h-24 rounded-full mx-auto mb-6 object-cover shadow-lg"
                      />
                      <h3 className="text-xl font-serif font-semibold mb-2">{member.name}</h3>
                      <p className="text-accent font-medium mb-4">{member.role}</p>
                      <p className="text-sm text-muted-foreground text-pretty">{member.description}</p>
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
