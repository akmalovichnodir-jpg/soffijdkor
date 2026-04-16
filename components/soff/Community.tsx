'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export default function Community() {
  const [activeCount] = useState(27)

  return (
    <section className="py-20 px-4 md:px-8 bg-[#0B0B0F]">
      <motion.div
        className="max-w-5xl mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
      >
        {/* Live counter badge */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-5 py-2">
            <motion.div
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-green-500 rounded-full"
            />
            <span className="text-green-400 text-sm font-semibold">
              Hozir 10 ta faol ijodkor qo'shilgan
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h2
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-4xl md:text-5xl font-bold text-white leading-tight text-center mb-4"
        >
          Boshqa ijodkorlar bilan{' '}
          <span className="text-[#05a44f]">tezroq o&apos;sing</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-gray-400 text-lg md:text-xl text-center max-w-2xl mx-auto mb-12"
        >
          Savol bering. Tajriba oling. Daromadni oshiring
        </motion.p>

        {/* Feature badges */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex flex-wrap gap-3 justify-center mb-10"
        >
          {[
            { icon: '👥', label: 'Ijodkorlar jamiyati' },
            { icon: '💬', label: 'Har kuni jonli savol-javoblar' },
            { icon: '🚀', label: 'Tajribali ijodkorlar' },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-[#05a44f]/40 transition-colors rounded-full px-5 py-2.5 text-sm text-gray-300"
            >
              <span>{badge.icon}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex flex-col items-center gap-4"
        >
          <Button
            size="lg"
            className="bg-[#05a44f] hover:bg-[#048d44] text-white font-semibold rounded-lg px-12 h-16 text-xl shadow-xl shadow-[#05a44f]/20 transition-all hover:scale-105"
            onClick={() => window.open('https://t.me/soff_moderator', '_blank')}
          >
            Guruhga qo&apos;shilish
          </Button>
          <p className="text-gray-500 text-base">
            🔒 10+ ijodkor allaqachon qo'shilgan
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
