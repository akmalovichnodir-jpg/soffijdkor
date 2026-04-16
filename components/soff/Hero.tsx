'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import CreatorGrid from './CreatorGrid'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const pulseVariants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-[100dvh] bg-[#0B0B0F] pt-32 pb-12 md:pt-28 md:pb-0 px-4 md:px-8 flex items-center justify-center overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center h-full"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Left Content */}
        <motion.div variants={containerVariants} className="space-y-8">
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6"
          >
            Eksklyuziv kontent yarating — daromad qiling
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-xl"
          >
            Video, audio, post yoki fayllaringizni muhlislaringizga pullik taqdim eting. Obuna yoki bir martalik to‘lov orqali daromad oling.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
            <motion.div
              variants={pulseVariants}
              initial="initial"
              animate="animate"
            >
              <Button
                size="lg"
                className="bg-[#05a44f] hover:bg-[#048d44] text-white font-semibold rounded-lg w-full sm:w-auto"
                onClick={() => window.location.href = 'https://creator.soff.uz/auth/register'}
              >
                Ijodkor sifatida boshlash
              </Button>
            </motion.div>
            <Button
              size="lg"
              variant="outline"
              className="border-[#05a44f] text-[#05a44f] hover:bg-[#05a44f]/10 rounded-lg w-full sm:w-auto"
              onClick={() => window.open('https://t.me/soff_dev', '_blank')}
            >
              Ijodkorlar guruhiga qo‘shilish
            </Button>
          </motion.div>

          <motion.p variants={itemVariants} className="text-sm text-gray-500 pt-2">
            ✓ 10+ ijodkor allaqachon daromad qilmoqda
          </motion.p>
        </motion.div>

        {/* Right Content - Creator Grid */}
        <div className="w-full">
          <CreatorGrid />
        </div>
      </motion.div>
    </section>
  )
}
