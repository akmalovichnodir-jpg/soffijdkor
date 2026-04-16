'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

export default function FinalCTA() {
  return (
    <section className="py-20 px-4 md:px-8 bg-[#0B0B0F] relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#05a44f]/10 rounded-full blur-3xl -z-10"></div>

      <motion.div
        className="max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold text-white mb-4"
        >
          Bugun boshlang
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-2xl md:text-3xl text-gray-300 mb-12"
        >
          Kontentingizni yuklang va daromad qiling
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto"
        >
          Soff Studio’da kontentingizni monetizatsiya qilish bepul. Boshlash uchun ro‘yxatdan o‘ting.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.div
            variants={pulseVariants}
            initial="initial"
            animate="animate"
          >
            <Button
              size="lg"
              className="bg-[#05a44f] hover:bg-[#048d44] text-white font-semibold rounded-lg px-8 h-14 text-lg w-full sm:w-auto"
              onClick={() => window.location.href = 'https://creator.soff.uz/auth/register'}
            >
              Ro'yxatdan o'tish
            </Button>
          </motion.div>
          <Button
            size="lg"
            variant="outline"
            className="border-gray-700 text-white hover:bg-gray-900 font-semibold rounded-lg px-8 h-14 text-lg w-full sm:w-auto"
            onClick={() => window.open('https://t.me/soff_moderator', '_blank')}
          >
            Savollaringiz bormi?
          </Button>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-gray-500 text-sm mt-8"
        >
          10+ ijodkor allaqachon Soff Studio’da daromad qilmoqda. Siz ham ulardan biri bo&apos;lishingiz mumkin.
        </motion.p>
      </motion.div>
    </section>
  )
}
