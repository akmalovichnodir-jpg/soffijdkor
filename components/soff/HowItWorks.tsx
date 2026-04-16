'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Upload, Zap, TrendingUp, Globe, CreditCard } from 'lucide-react'

// Animations
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      when: 'beforeChildren',
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function HowItWorks() {
  const steps = [
    {
      icon: CheckCircle2,
      title: "Kontent yarating",
      description: 'Video, audio yoki post yuklang',
    },
    {
      icon: Upload,
      title: 'Narx yoki obuna qo‘ying',
      description: 'Eksklyuziv kontentni pullik qiling',
    },
    {
      icon: Zap,
      title: 'Daromad oling',
      description: 'Muhlislaringizdan doimiy daromad',
    },
  ]


  return (
    <section id="how-it-works" className="py-20 px-4 md:px-8 bg-[#0B0B0F]">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Siz boshlaysiz — biz qolganini qilamiz
          </h2>
          <p className="text-gray-400 text-base md:text-lg">
            Eksklyuziv kontent yarating va o&apos;z auditoriyangizni daromadga aylantiring
          </p>
        </div>

        {/* STEP CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={`step-${idx}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="bg-[#111111] rounded-2xl p-6 border border-gray-800 hover:border-[#05a44f] transition-colors cursor-pointer flex flex-col"
              >
                <div className="bg-[#05a44f]/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-[#05a44f]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-base">{step.description}</p>
              </motion.div>
            )
          })}
        </div>

      </motion.div>
    </section >
  )
}
