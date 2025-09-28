"use client"

import type React from "react"
import { motion } from "framer-motion"
import { cn } from "../../lib/utils"

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glass?: boolean
}

const Card: React.FC<CardProps> = ({ children, className, hover = false, glass = false }) => {
  const baseClasses = "rounded-lg border bg-card text-card-foreground shadow-sm"
  const glassClasses = glass ? "glass" : ""

  return (
    <motion.div
      className={cn(baseClasses, glassClasses, className)}
      whileHover={hover ? { y: -4, scale: 1.02 } : undefined}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}

const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)}>{children}</div>
)

const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <h3 className={cn("text-2xl font-semibold leading-none tracking-tight", className)}>{children}</h3>
)

const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <p className={cn("text-sm text-muted-foreground", className)}>{children}</p>
)

const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("p-6 pt-0", className)}>{children}</div>
)

const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("flex items-center p-6 pt-0", className)}>{children}</div>
)

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
