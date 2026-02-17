'use client'

import React from 'react'
import { motion, type MotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

type AnimatedButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & MotionProps & {
  children?: React.ReactNode
}

export default function AnimatedButton({
  children,
  className,
  ...props
}: AnimatedButtonProps) {
  return (
      <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
              "px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold",
              className
          )}
          {...props}
      >
          {children}
      </motion.button>
  )
}
