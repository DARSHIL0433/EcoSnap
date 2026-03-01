'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const floatingAnimationDelayed = {
  initial: { y: 0 },
  animate: {
    y: [10, -10, 10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 2
    }
  }
};

export function HeroSection() {
  const avatars = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA7E3eBv_EqvS_je0tGvUhiue-j7Q9dbx-NKZZGAoUO0ZX1-6ivzKKagGRaij8Bm5yZ7d-_TftlL9CKMWB2ZOkfe6GjiZYZgiI73ZTFW1X0mdRmBt8fN54TLp4LiQYr_RInTYff0oOjw0e184aOyUQmCCZgjCxce9bvtAQgjft3usU467GIuTRbhh09YTdFMaKePBWTbJPkW1psdie4MG5NuVZyvghGJ6Ay1zG4s3ZjCA3FUYt6SFeZXqDXppaSxA-AHpm-D6YK5ng',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCBzG7Nh2wdyCT3kxThNfi9iLzkOYLlYkoVw5_0x4u2bR0WfC2Vn0rwoivE_WkaTYspQYC5pH9t3jrp0WrCdZod_kjg4uzxqPk3drKmMK7YtDTdBT7ruIwBuBQ4XBqXvXdq2GQZAZVIHzIvaURo0xW9XsQqoOv34px_ZVHlYeWh9_p_FYh-jZXk2-5UbM7Y6s7uA868w026zeRlez8e0SXISeaxurFkSiRjE775gUcwBLqHKKhoQweJfPMvjFlEwgeFnMHTYVFzDuo',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC9j1YnCJoS9m2g1f6hhT9QohOGaj0aPD6v8SDOqSJCfheQ4XuZ3FnY3DqW8oRyNh-e92Lnt4Yso7kgDkSUAlo3x_6DVsZCnSdQANL2DWqsCGeuHwu9fLfFObpLjsQ7wfhk2J9OIMfQfyQIhRD8fn9O7uBHX5PfGAc2OjguIEK1xo_bpMmdKQLC2NFb88jiBNQZaewo-2ID4nmkrQOi9VKhQbbFVkQmjdAotT3bfczmjuXVhEc_lZRl6xkbHz0l28EeF8X4QnQAW04',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBddBdnfgjNCPqqXy1rQRDpBSWCrw855zgwM7ntLf8-bbeUgEOFGzJ7lJ-bUnf6K8Ei1unr7FX882lVn6jgrGVF8sxze0VFGb-p-qkT_QmOY_pP0xhUb7afIvykGfTS4jCDko7QCGPJGmGz43rmC4_i_4stFmoWrMoeid2DIddGQE54JXdKTVNUt_UMJVVHcRRfgjIr-PCwkse5rcBB8FoXApsKKNyr0GguxX_uH7VkZZtrEQ36cXOfIpbZDnWiocndokl826LwkqI',
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center pt-12 bg-background dark:bg-ecosnap-forest">
      {/* Background Texture & Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.15] bg-forest-texture z-0 hidden dark:block" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background dark:from-ecosnap-forest dark:to-ecosnap-forest z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ecosnap-green/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <h1 className="font-headline text-6xl md:text-7xl lg:text-8xl font-normal text-foreground leading-[1.1] tracking-tight mb-8">
              Small Snaps.<br />
              <span className="text-ecosnap-green">Global Impact.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground dark:text-ecosnap-text-muted leading-relaxed max-w-xl mb-10">
              Discover the environmental impact of everyday products in seconds. 
              Scan items, get instant eco-scores, compare sustainable alternatives, 
              and make smarter choices for a better planet.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12 items-center">
              <Link 
                href="/dashboard" 
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary-gradient px-8 py-4 text-lg font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-xl shadow-pink-950/40"
              >
                Start Scanning <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                href="/#how-it-works" 
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-background dark:bg-white/5 px-8 py-4 text-lg font-semibold text-foreground dark:text-white backdrop-blur-md transition-all hover:bg-muted dark:hover:bg-white/10"
              >
                How It Works
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {avatars.map((src, i) => (
                  <Avatar key={i} className="h-10 w-10 border-2 border-background dark:border-ecosnap-forest shadow-lg">
                    <AvatarImage src={src} />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <p className="text-sm font-medium text-muted-foreground dark:text-ecosnap-text-muted">
                <span className="text-ecosnap-green font-bold">500+</span> Eco Warriors Making a Difference
              </p>
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center items-center h-[600px]"
          >
            
            {/* Soft background glow for the sphere */}
            <div className="absolute w-[600px] h-[600px] bg-ecosnap-green/10 rounded-full blur-[100px] -z-10"></div>

            {/* Central Iridescent Sphere */}
            <motion.div
              variants={floatingAnimation}
              initial="initial"
              animate="animate"
              className="absolute w-[450px] h-[450px] md:w-[550px] md:h-[550px] rounded-full overflow-hidden ring-1 ring-border dark:ring-white/10 shadow-2xl"
            >
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA024-gNGjVWtg34iC0xp4txI4mSXUtzXR47VbxmxsgAAUNHM9yAOewhHd7oG6l71ZkEn8HxRnXy-NnNkGynaYpBb-e2er3EvKzANaFTJ7g4fojBLbFGdMzDxx9y9wzcHzVjRGQDzlkMFXOKoqW0nz4f0Yxv_wd96euOz2rfkNxb22N90dUMmZKPPB3HIJHrXpuHnrTsSTdgWtDUCk_CD0mm9qefQn3KibbkhBmIIg9nRG_WcdE3hPtf2MXbWDsXtwkGRkxKeDHUVg"
                alt="Eco Visual Sphere"
                fill
                className="object-cover"
                unoptimized
              />
            </motion.div>

            {/* Floating Card: Eco Score */}
            <motion.div
              variants={floatingAnimationDelayed}
              initial="initial"
              animate="animate"
              className="absolute top-10 -right-4 md:right-0 z-20"
            >
              <div className="w-52 p-5 rounded-3xl border border-border dark:border-white/10 bg-card/80 dark:bg-white/5 backdrop-blur-xl shadow-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-ecosnap-green/20 text-ecosnap-green">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <span className="font-bold text-foreground dark:text-white">Eco Score</span>
                </div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-xl font-bold text-foreground dark:text-white">Green</span>
                  <span className="text-ecosnap-green text-lg">🌿</span>
                </div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground dark:text-ecosnap-text-muted mb-2 font-bold">Carbon Impact</div>
                <div className="flex gap-1">
                  {[1, 2, 3].map(i => <div key={i} className="w-3 h-3 rounded-full bg-ecosnap-green shadow-[0_0_8px_rgba(76,175,80,0.5)]" />)}
                  {[4, 5].map(i => <div key={i} className="w-3 h-3 rounded-full bg-muted dark:bg-white/20" />)}
                </div>
              </div>
            </motion.div>

            {/* Floating Card: AI Suggestion Status */}
            <motion.div
              variants={floatingAnimation}
              initial="initial"
              animate="animate"
              className="absolute bottom-20 -left-10 z-20"
            >
              <div className="px-6 py-4 rounded-2xl border border-border dark:border-white/10 bg-card/80 dark:bg-white/5 backdrop-blur-xl shadow-2xl flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-ecosnap-pink/20 text-ecosnap-pink">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground dark:text-white">AI Suggestion Ready</div>
                  <div className="text-xs text-muted-foreground dark:text-ecosnap-text-muted">Analyzing product sustainability...</div>
                </div>
              </div>
            </motion.div>

            {/* Floating Card: AI Chat Bubble Preview */}
            <motion.div
              variants={floatingAnimationDelayed}
              initial="initial"
              animate="animate"
              className="absolute -bottom-4 right-4 md:right-10 z-20"
            >
              <div className="w-72 md:w-80 p-6 rounded-[32px] border border-border dark:border-white/10 bg-card/90 dark:bg-white/5 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-10 w-10 border-2 border-border dark:border-white/10 shadow-sm bg-pink-900/30">
                    <AvatarImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhuqFNAol96mYMzShp31nADARys6tJVylsHYhRyuqFv1_t7ERkgsey4GV2W-zTQV0VYLDftCK8WdR_2MQWusM9Cc0rkSKTa_Iilbvxp_RRHM8XpEMKz_DkMYJr60HwWu4EZ2TtTxrP1zqExVWGQrTRIFhKFaqruYNtoa6Z4VqxKYDCMaKZC88Dn54wjmNTKvp51Bxklx4UPb3FXeHqExphl_ZJ0Y80ghQipOHM9TF9RxyI-bOtgkv1zc1BL4He8ctBj3dhrGz18D8" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <p className="text-sm font-medium text-foreground dark:text-white/90 leading-tight">User: Is this product eco-friendly?</p>
                </div>
                <div className="flex gap-3">
                  <Sparkles className="h-[18px] w-[18px] text-ecosnap-purple shrink-0 mt-1" />
                  <p className="text-sm text-muted-foreground dark:text-ecosnap-text-muted">
                    <span className="font-bold text-foreground dark:text-white">Ecosnap AI:</span> Checking carbon footprint & packaging impact...
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Icon Accent */}
            <div className="absolute top-1/4 left-1/4 p-2.5 rounded-xl bg-card/80 dark:bg-white/5 backdrop-blur-xl border border-border dark:border-white/10 text-ecosnap-pink shadow-lg z-20">
              <Sparkles className="h-6 w-6" />
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
