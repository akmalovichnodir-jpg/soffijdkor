'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface CardData {
  icon: string
  title: string
  desc: string
}

interface TabData {
  label: string
  title: string
  cards: CardData[]
  proof: string
  cta: string
}

const tabsData: Record<string, TabData> = {
  videocreators: {
    label: 'Video ijodkorlar',
    title: 'Eksklyuziv videolar orqali daromad',
    cards: [
      { icon: '🎥', title: 'Eksklyuziv videolar orqali daromad', desc: 'Muhlislar uchun video kontent' },
      { icon: '🔓', title: 'Oldindan ko\'rish imkoniyati', desc: 'Eng sodiq muhlislaringizga oldindan ko‘rsatish' },
      { icon: '📈', title: 'Obuna orqali daromad', desc: 'Doimiy daromad modeli' },
    ],
    proof: 'Video ijodkorlar uchun ideal yechim',
    cta: 'Ijodkor sifatida boshlash',
  },
  podcasters: {
    label: 'Podkasterlar',
    title: 'Saralangan qismlarni sotish',
    cards: [
      { icon: '🎙️', title: 'Saralangan qismlarni sotish', desc: 'Faqat obunachilar uchun' },
      { icon: '🎧', title: 'Yopiq auditoriya', desc: 'Eng sodiq tinglovchilar bilan aloqa' },
      { icon: '💰', title: 'Obuna daromadi', desc: 'Har oy doimiy daromad' },
    ],
    proof: 'Podkasterlar Soff Studio’ni tanlamoqda',
    cta: 'Ijodkor sifatida boshlash',
  },
  bloggers: {
    label: 'Blogerlar',
    title: 'Pullik postlar va eksklyuziv maqolalar',
    cards: [
      { icon: '✍️', title: 'Pullik postlar', desc: 'Eksklyuziv maqolalar soting' },
      { icon: '🔒', title: 'Muhlislar bilan yaqin aloqa', desc: 'Yopiq kontent yarating' },
      { icon: '💵', title: 'Kontent monetizatsiya', desc: 'Yozganingizdan daromad oling' },
    ],
    proof: 'Blogerlar uchun yangi daromad manbai',
    cta: 'Ijodkor sifatida boshlash',
  },
  educators: {
    label: 'Ustozlar',
    title: 'Bilimingizni monetizatsiya qiling',
    cards: [
      { icon: '👨‍🏫', title: 'Bilimingizni monetizatsiya qiling', desc: 'Yopiq darslar o‘ting' },
      { icon: '📚', title: 'Eksklyuziv materiallar', desc: 'Faqat obunachilar uchun fayllar' },
      { icon: '🏛️', title: 'Muhlislar bazasidan daromad', desc: 'Doimiy daromad' },
    ],
    proof: 'Ustozlar o‘z bilimlarini pullik qilmoqda',
    cta: 'Ijodkor sifatida boshlash',
  },
  trainers: {
    label: 'Trenerlar',
    title: 'Mashg\'ulot dasturi sotish',
    cards: [
      { icon: '💪', title: 'Mashg\'ulot dasturi sotish', desc: 'Fitness kontent monetizatsiyasi' },
      { icon: '🥗', title: 'Parhez va rejalar', desc: 'Maxfiy yo\'riqnomalar berish' },
      { icon: '🏆', title: 'Shaxsiy brend monetizatsiya', desc: 'Muhlislar orqali daromad' },
    ],
    proof: 'Trenerlar o‘z auditoriyasidan pul ishlamoqda',
    cta: 'Ijodkor sifatida boshlash',
  },
  foryou: {
    label: '🔥 Siz uchun',
    title: "Har qanday kontent sotiladi",
    cards: [
      { icon: '🛒', title: "Har qanday kontent sotiladi", desc: "Video, audio, fayl yoki post — farqi yo‘q" },
      { icon: '🛠️', title: 'Platforma tayyor', desc: 'Siz faqat kontent yaratasiz' },
      { icon: '👀', title: '600K+ auditoriya', desc: 'Sizni kutayotgan mijozlar bor' },
    ],
    proof: "Har kuni yangi ijodkorlar qo'shilmoqda",
    cta: 'Ijodkor sifatida boshlash',
  },
}

// Animation variants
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

const tabContentVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeInOut' },
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.3, ease: 'easeInOut' } }
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, delay: 0.1 }
  },
}

export default function CreatorTypes() {
  const [activeTab, setActiveTab] = useState('foryou')

  const orderedTabKeys = ['videocreators', 'podcasters', 'bloggers', 'educators', 'trainers', 'foryou']

  return (
    <section id="creator-types" className="py-20 px-4 md:px-8 bg-[#0B0B0F]">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="min-h-[100px] flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.h2
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-2xl md:text-4xl font-bold text-white text-center max-w-3xl leading-tight"
            >
              {tabsData[activeTab].title}
            </motion.h2>
          </AnimatePresence>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full flex flex-col items-center"
        >
          <motion.div
            variants={itemVariants}
            className="flex justify-start md:justify-center mb-10 overflow-x-auto w-full max-w-full pb-4 scrollbar-hide"
          >
            <TabsList className="bg-[#111111] border border-gray-800 rounded-xl p-1.5 inline-flex min-w-max">
              {orderedTabKeys.map((key) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="data-[state=active]:bg-[#05a44f] data-[state=active]:text-white rounded-lg px-5 py-2.5 text-sm md:text-base whitespace-nowrap transition-all duration-300"
                >
                  {tabsData[key].label}
                </TabsTrigger>
              ))}
            </TabsList>
          </motion.div>

          <div className="w-full">
            <AnimatePresence mode="wait">
              {orderedTabKeys.map((key) => {
                const tab = tabsData[key]
                if (activeTab !== key) return null

                return (
                  <motion.div
                    key={key}
                    variants={tabContentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="flex flex-col items-center w-full"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 w-full mb-12">
                      {tab.cards.map((card, i) => (
                        <motion.div
                          key={i}
                          variants={cardVariants}
                          initial="hidden"
                          animate="visible"
                          whileHover={{ scale: 1.03 }}
                          className="bg-[#111] rounded-2xl p-6 md:p-8 border border-gray-800 transition-colors hover:border-gray-700 flex flex-col items-start h-full"
                        >
                          <h4 className="text-lg md:text-2xl font-bold text-white mb-3 leading-snug">{card.title}</h4>
                          <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                            {card.desc}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex flex-col items-center w-full">
                      <motion.p
                        className="text-gray-400 text-sm md:text-base mb-6 text-center font-medium"
                      >
                        {tab.proof}
                      </motion.p>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-[#05a44f] text-white font-semibold py-3.5 px-8 rounded-lg text-lg hover:bg-[#048d44] transition-all w-full md:w-auto min-w-[240px] shadow-lg shadow-[#05a44f]/20"
                        onClick={() => window.location.href = 'https://creator.soff.uz/auth/register'}
                      >
                        {tab.cta}
                      </motion.button>
                    </div>

                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </Tabs>
      </motion.div>
    </section>
  )
}
