'use client'

import { motion } from 'framer-motion'
import { Zap, BarChart3, Users } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
  hover: {
    scale: 1.03,
    transition: { duration: 0.2 },
  },
}

export default function ValueGrid() {
  const values = [
    {
      icon: Zap,
      title: 'Tez kurs yuklash',
      description: '5 daqiqada kursni nashr qiling',
    },
    {
      icon: BarChart3,
      title: 'Tahlil va hisobotlar',
      description: 'Batafsil statistika va savdo tahlili',
    },
    {
      icon: Users,
      title: 'Auditoriya jalb qilish',
      description: 'Maqsadli reklama va targ\'ib qilish',
    },
  ]

  return (
    <section className="py-20 px-4 md:px-8 bg-[#0B0B0F]">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold text-center mb-4 text-white"
        >
          Siz faqat kontent yaratasiz —
          <br />
          qolganini biz qilamiz
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-gray-400 text-center mb-16 text-base md:text-lg max-w-2xl mx-auto"
        >
          Biz texnik asos, xaridorlar trafigi, to\'lov tizimlari va reklama bilan shug\'ullanamiz
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value, idx) => {
            const Icon = value.icon
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover="hover"
                className="bg-[#111111] rounded-2xl p-8 border border-gray-800 hover:border-[#05a44f] transition-colors"
              >
                <div className="bg-[#05a44f]/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-[#05a44f]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
