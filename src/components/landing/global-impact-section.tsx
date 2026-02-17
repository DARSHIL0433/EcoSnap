'use client';

import GlobalImpactGraph from './global-impact-graph';
import { motion } from 'framer-motion';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export function GlobalImpactSection() {
  return (
    <motion.section 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.2 }}
      className="py-24 relative overflow-hidden"
    >
        <div className="absolute inset-0 aurora-background opacity-50 -z-10" />
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeIn} className="text-center md:text-left">
                <h2 className="font-headline text-4xl font-bold">Join a global movement.</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Our community is growing, and so is our positive impact. Every scan contributes to a global database for sustainability.
                </p>
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                    <motion.div variants={fadeIn}>
                        <p className="text-5xl font-bold text-gradient-green">5,200+</p>
                        <p className="text-muted-foreground mt-2">products scanned</p>
                    </motion.div>
                    <motion.div variants={fadeIn}>
                        <p className="text-5xl font-bold text-gradient-green">1,800+</p>
                        <p className="text-muted-foreground mt-2">eco alternatives chosen</p>
                    </motion.div>
                    <motion.div variants={fadeIn}>
                        <p className="text-5xl font-bold text-gradient-green">12</p>
                        <p className="text-muted-foreground mt-2">cities participating</p>
                    </motion.div>
                </div>
            </motion.div>
            <motion.div variants={fadeIn} className="flex justify-center items-center">
                <GlobalImpactGraph />
            </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
