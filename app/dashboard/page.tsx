"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import { Truck, BarChart3, Package, Users, Droplets, Flower2, Leaf, Calendar, TrendingUp, Award } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const metrics = [
    { label: "Pickups Completed", value: 127, icon: Truck, color: "text-blue-600" },
    { label: "Liters of Milk Collected", value: 2450, suffix: "L", icon: Droplets, color: "text-cyan-600" },
    { label: "Kg of Flowers Recycled", value: 1850, suffix: "kg", icon: Flower2, color: "text-pink-600" },
    { label: "Products Created", value: 89, icon: Package, color: "text-green-600" },
    { label: "Jobs Supported", value: 23, icon: Users, color: "text-purple-600" },
    { label: "Carbon Saved", value: 340, suffix: "kg", icon: Leaf, color: "text-emerald-600" },
  ]

  const quickActions = [
    {
      title: "Book Collection",
      description: "Schedule a new waste collection pickup",
      icon: Calendar,
      href: "/#temple-registration",
      color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
    },
    {
      title: "View Impact",
      description: "See detailed environmental impact metrics",
      icon: BarChart3,
      href: "/impact",
      color: "bg-green-50 hover:bg-green-100 border-green-200",
    },
    {
      title: "Manage Products",
      description: "Browse and manage sustainable products",
      icon: Package,
      href: "/products",
      color: "bg-amber-50 hover:bg-amber-100 border-amber-200",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-4xl font-serif font-bold mb-2 text-balance">Dashboard</h1>
            <p className="text-xl text-muted-foreground">Track your environmental impact and manage collections</p>
          </motion.div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="backdrop-blur-sm bg-card/90 border-border/50 hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                        <p className="text-2xl font-bold">
                          {metric.value.toLocaleString()}
                          {metric.suffix}
                        </p>
                      </div>
                      <div className={`p-3 rounded-full bg-muted/50 ${metric.color}`}>
                        <metric.icon className="h-6 w-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-serif font-bold mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quickActions.map((action, index) => (
                <Link key={index} href={action.href}>
                  <Card className={`h-full cursor-pointer transition-all duration-300 hover:shadow-lg ${action.color}`}>
                    <CardContent className="p-6 text-center">
                      <div className="flex justify-center mb-4">
                        <div className="p-4 rounded-full bg-white/50 shadow-sm">
                          <action.icon className="h-8 w-8 text-foreground" />
                        </div>
                      </div>
                      <h3 className="text-lg font-serif font-semibold mb-2">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="backdrop-blur-sm bg-card/90 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Your latest contributions to sustainability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      action: "Collection completed",
                      location: "Shree Ganesh Temple",
                      time: "2 hours ago",
                      icon: Truck,
                    },
                    { action: "Products created", details: "15 incense stick packs", time: "1 day ago", icon: Package },
                    { action: "Impact milestone", details: "1000kg flowers recycled", time: "3 days ago", icon: Award },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/30">
                      <div className="p-2 rounded-full bg-accent/20">
                        <activity.icon className="h-4 w-4 text-accent" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        {activity.location && <p className="text-sm text-muted-foreground">{activity.location}</p>}
                        {activity.details && <p className="text-sm text-muted-foreground">{activity.details}</p>}
                      </div>
                      <span className="text-sm text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
