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
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function Stats() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-[#0B0B0F]">
      <motion.div
        className="max-w-5xl mx-auto flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 lg:gap-24 w-full">
          {/* Primary Stat (Center on Desktop, Top on Mobile) */}
          <motion.div variants={itemVariants} className="text-center order-1 md:order-2">
            <div className="text-6xl md:text-7xl lg:text-[80px] font-bold text-[#05a44f] leading-none mb-2 drop-shadow-lg">
              600K+
            </div>
            <p className="text-gray-300 text-lg md:text-xl font-medium">
              sizni kutayotgan auditoriya
            </p>
          </motion.div>

          {/* Secondary Stat 1 */}
          <motion.div variants={itemVariants} className="text-center order-2 md:order-1">
            <div className="text-4xl md:text-5xl font-bold text-[#05a44f] mb-2 leading-none">
              10+
            </div>
            <p className="text-gray-400 text-base md:text-lg">faol ijodkor</p>
          </motion.div>

          {/* Secondary Stat 2 */}
          <motion.div variants={itemVariants} className="text-center order-3 md:order-3">
            <div className="text-4xl md:text-5xl font-bold text-[#05a44f] mb-2 leading-none">
              50+
            </div>
            <p className="text-gray-400 text-base md:text-lg">yaratilgan kontent</p>
          </motion.div>
        </div>

        {/* Supporting text */}
        <motion.p
          variants={itemVariants}
          className="text-gray-500 text-sm md:text-base mt-16 mb-8 text-center opacity-80"
        >
          Siz kontent yaratasiz — ular sotib oladi
        </motion.p>

        <motion.div variants={itemVariants} className="flex justify-center w-full">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto"
          >
            <Button
              size="lg"
              className="bg-[#05a44f] hover:bg-[#048d44] text-white font-semibold rounded-lg px-8 h-14 text-lg w-full sm:w-auto shadow-lg shadow-[#05a44f]/20"
              onClick={() => window.location.href = 'https://creator.soff.uz/auth/register'}
            >
              Ijodkor sifatida boshlash
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
