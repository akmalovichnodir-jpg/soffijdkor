'use client'

import { motion } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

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

export default function FAQ() {
  const faqs = [
    {
      question: 'Qanday daromad qilaman?',
      answer: 'Siz o\'z narxingizni o\'zingiz belgilab, har bir sotuvdan yoki obunadan daromad qilasiz. To\'lov tizimi xavfsiz va darhol hisoblanadi.',
    },
    {
      question: 'Komissiya bormi?',
      answer: 'Platforma barcha ijodkorlardan 10-15 foiz oralig\'ida komissiya oladi. Bu mablag\' platformani rivojlantirish va texnik xarajatlarni qoplash uchun sarflanadi.',
    },
    {
      question: 'Qanday kontent yuklayman?',
      answer: 'Platformaning oddiy interfeysida video, audio, post yoki fayl yuklab, 5 daqiqada monetizatsiya qilishni boshlashingiz mumkin.',
    },
    {
      question: 'Qachon pul olaman?',
      answer: 'Sotilgan kontent uchun pul darhol hisoblanadi. Istalgan vaqtda pul chiqarib olishingiz mumkin. To\'lov bevosita ijodkorning shaxsiy kartasiga o\'tkaziladi.',
    },
  ]

  return (
    <section id="faq" className="py-20 px-4 md:px-8 bg-[#0B0B0F]">
      <motion.div
        className="max-w-3xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold text-center mb-4 text-white"
        >
          Ko&apos;p so&apos;raladigan savollar
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-gray-400 text-center mb-12"
        >
          Bu yerda eng ko&apos;p so&apos;raladigan savollarga javoblar bor. Qo&apos;shimcha savollaringiz bo&apos;lsa, Telegram guruhimizga yozing.
        </motion.p>

        <motion.div variants={containerVariants}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
              >
                <AccordionItem
                  value={`faq-${idx}`}
                  className="bg-[#111111] border border-gray-800 rounded-xl px-4 py-2 md:px-6 md:py-4"
                >
                  <AccordionTrigger className="text-white hover:text-[#05a44f] font-semibold text-base py-4 md:py-0 text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400 text-base pt-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </motion.div>
    </section>
  )
}
