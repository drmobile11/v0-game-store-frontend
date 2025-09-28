"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Zap, Gift, Clock, Trophy } from "lucide-react"
import Button from "../common/Button"

const PromotionalBanners: React.FC = () => {
  const promotions = [
    {
      id: 1,
      title: "Flash Sale",
      subtitle: "Up to 75% OFF",
      description: "Limited time offer on selected games",
      icon: Zap,
      gradient: "from-primary to-accent",
      cta: "Shop Now",
      timeLeft: "2 days left",
    },
    {
      id: 2,
      title: "Free Games",
      subtitle: "Weekly Giveaway",
      description: "Claim your free game this week",
      icon: Gift,
      gradient: "from-accent to-primary",
      cta: "Claim Free",
      timeLeft: "5 days left",
    },
    {
      id: 3,
      title: "Early Access",
      subtitle: "Play First",
      description: "Get exclusive early access to new releases",
      icon: Clock,
      gradient: "from-primary/80 to-accent/80",
      cta: "Join Beta",
      timeLeft: "Limited spots",
    },
  ]

  const achievements = [
    { label: "10M+", value: "Active Players" },
    { label: "50K+", value: "Games Available" },
    { label: "99.9%", value: "Uptime" },
    { label: "24/7", value: "Support" },
  ]

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Promotional Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {promotions.map((promo, index) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="relative group"
            >
              <div className={`glass rounded-2xl p-6 bg-gradient-to-br ${promo.gradient} relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <defs>
                      <pattern
                        id={`pattern-${promo.id}`}
                        x="0"
                        y="0"
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle cx="10" cy="10" r="1" fill="currentColor" />
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill={`url(#pattern-${promo.id})`} />
                  </svg>
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                      <promo.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs text-white/80 bg-white/10 px-2 py-1 rounded-full">{promo.timeLeft}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{promo.title}</h3>
                  <p className="text-2xl font-bold text-white mb-2">{promo.subtitle}</p>
                  <p className="text-white/80 text-sm mb-6">{promo.description}</p>

                  <Button
                    variant="secondary"
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    {promo.cta}
                  </Button>
                </div>

                {/* Hover Effect */}
                <motion.div
                  className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Join the Gaming Revolution</h3>
            <p className="text-muted-foreground">Be part of the world's largest digital gaming community</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-primary mb-2 neon-text">{achievement.label}</div>
                <div className="text-sm text-muted-foreground">{achievement.value}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PromotionalBanners
