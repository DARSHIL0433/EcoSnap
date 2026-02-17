'use client';

import { ScanLine, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <ScanLine className="h-8 w-8 text-primary" />,
    title: 'Scan',
    description: 'Use your camera to scan any product barcode or the product itself.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Analyze',
    description: "Our AI analyzes the product's full lifecycle, from ingredients to disposal.",
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'Improve',
    description: 'Get a clear eco-score and discover sustainable alternatives.',
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export function HowItWorks() {
  return (
    <motion.section 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.2 }}
      className="py-24 bg-secondary/30"
    >
      <div className="container">
        <motion.div variants={fadeIn} className="text-center max-w-2xl mx-auto">
          <h2 className="font-headline text-4xl font-bold">How EcoSnap Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get sustainability insights in three simple steps.
          </p>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              variants={fadeIn}
              className="text-center"
            >
              <div className="flex justify-center mb-6">
                <motion.div 
                  initial={{ y: 0 }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10"
                >
                  {step.icon}
                </motion.div>
              </div>
              <h3 className="font-headline text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
