"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Check, Sparkles } from "lucide-react"
import { useFormik } from "formik"
import * as Yup from "yup"
import Button from "../common/Button"
import toast from "react-hot-toast"

const NewsletterSignup: React.FC = () => {
  const [isSubscribed, setIsSubscribed] = useState(false)

  const formik = useFormik({
    initialValues: {
      email: "",
      preferences: {
        gameUpdates: true,
        deals: true,
        news: false,
      },
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address").required("Email is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        setIsSubscribed(true)
        toast.success("Successfully subscribed to newsletter!", {
          duration: 4000,
          style: {
            background: "rgb(var(--card))",
            color: "rgb(var(--foreground))",
            border: "1px solid rgb(var(--border))",
          },
        })
      } catch (error) {
        toast.error("Failed to subscribe. Please try again.", {
          style: {
            background: "rgb(var(--card))",
            color: "rgb(var(--foreground))",
            border: "1px solid rgb(var(--border))",
          },
        })
      } finally {
        setSubmitting(false)
      }
    },
  })

  if (isSubscribed) {
    return (
      <section className="py-16 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 neon-glow"
            >
              <Check className="w-8 h-8 text-white" />
            </motion.div>

            <h3 className="text-2xl font-bold mb-4">Welcome to the Nexus!</h3>
            <p className="text-muted-foreground mb-6">
              You're now subscribed to our newsletter. Get ready for exclusive deals, early access to new games, and the
              latest gaming news delivered to your inbox.
            </p>

            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Exclusive Deals</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                <span>Early Access</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Gaming News</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Mail className="w-8 h-8 text-primary" />
              <h2 className="text-3xl sm:text-4xl font-bold">
                Stay in the <span className="neon-text">Loop</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get exclusive deals, early access to new releases, and the latest gaming news delivered straight to your
              inbox.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-8"
          >
            <form onSubmit={formik.handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      {...formik.getFieldProps("email")}
                      className={`w-full pl-10 pr-4 py-3 bg-background/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                        formik.touched.email && formik.errors.email ? "border-destructive" : "border-border"
                      }`}
                    />
                  </div>
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-destructive text-sm mt-1">{formik.errors.email}</p>
                  )}
                </div>

                <Button type="submit" size="lg" isLoading={formik.isSubmitting} className="sm:w-auto w-full">
                  <motion.span whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
                    Subscribe Now
                    <Sparkles className="w-4 h-4" />
                  </motion.span>
                </Button>
              </div>

              {/* Preferences */}
              <div className="grid sm:grid-cols-3 gap-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formik.values.preferences.gameUpdates}
                    onChange={(e) => formik.setFieldValue("preferences.gameUpdates", e.target.checked)}
                    className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">Game Updates</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formik.values.preferences.deals}
                    onChange={(e) => formik.setFieldValue("preferences.deals", e.target.checked)}
                    className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">Exclusive Deals</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formik.values.preferences.news}
                    onChange={(e) => formik.setFieldValue("preferences.news", e.target.checked)}
                    className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">Gaming News</span>
                </label>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                By subscribing, you agree to our Privacy Policy and Terms of Service. You can unsubscribe at any time.
              </p>
            </form>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid sm:grid-cols-3 gap-6 mt-12"
          >
            {[
              {
                icon: Sparkles,
                title: "Exclusive Deals",
                description: "Get up to 80% off on selected games before anyone else",
              },
              {
                icon: Mail,
                title: "Early Access",
                description: "Be the first to play new releases and beta versions",
              },
              {
                icon: Check,
                title: "No Spam",
                description: "Only quality content, delivered weekly to your inbox",
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default NewsletterSignup
