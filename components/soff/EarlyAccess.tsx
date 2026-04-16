'use client'

import Image from 'next/image'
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


export default function EarlyAccess() {
  return (
    <section className="py-20 px-4 md:px-8 bg-[#0B0B0F]">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-[#05a44f] to-[#06bc5a] rounded-3xl p-6 md:p-16 text-white relative overflow-hidden"
        >
          {/* Background effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10"></div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center -space-x-3 mb-5"
          >
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-[#05a44f] overflow-hidden relative">
                <Image
                  src={`/creators/creator-${i}.jpg`}
                  alt={`Creator ${i}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-bold text-center mb-5"
          >
            Top ijodkorlar qatoriga qo&apos;shiling
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="text-center text-lg md:text-xl opacity-90 mb-6 flex flex-col gap-1"
          >
            <p>600K+ auditoriya sizni kutmoqda</p>
            <p>10+ ijodkor allaqachon daromad qilmoqda</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-5"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="bg-white text-[#05a44f] hover:bg-gray-100 font-semibold rounded-lg px-8 w-full sm:w-auto"
                onClick={() => window.location.href = 'https://creator.soff.uz/auth/register'}
              >
                Hozir boshlash
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
