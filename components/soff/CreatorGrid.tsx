'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const creators = [
  {
    id: 1,
    name: 'Zufarbek',
    image: '/creators/creator-1.jpg',
    shape: 'rounded-3xl',
    position: 'left-top',
    category: 'Frontend dasturchi',
  },
  {
    id: 2,
    name: 'Alisher',
    image: '/creators/creator-2.jpg',
    shape: 'rounded-3xl',
    position: 'right-top',
    category: 'Backend dasturchi',
  },
  {
    id: 3,
    name: 'O\'zbekona',
    image: '/creators/creator-3.jpg',
    shape: 'rounded-2xl',
    position: 'left-middle',
    category: 'CISCO',
  },
  {
    id: 4,
    name: 'Mehribon',
    image: '/creators/creator-4.jpg',
    shape: 'rounded-3xl',
    position: 'right-middle',
    category: 'Marketolog',
  },
]

export default function CreatorGrid() {
  const leftColumn = creators.filter((c) => c.position.startsWith('left'))
  const rightColumn = creators.filter((c) => c.position.startsWith('right'))

  // Duplicate items to create infinite scroll effect
  const duplicatedLeft = [...leftColumn, ...leftColumn, ...leftColumn, ...leftColumn]
  const duplicatedRight = [...rightColumn, ...rightColumn, ...rightColumn, ...rightColumn]

  return (
    <div
      className="grid grid-cols-2 gap-4 max-w-sm md:max-w-md mx-auto h-[80vh] min-h-[500px] overflow-hidden relative"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
      }}
    >
      {/* Left Column - Scrolling Up */}
      <motion.div
        className="space-y-4 flex flex-col pt-4"
        animate={{
          y: ['0%', '-50%'],
        }}
        transition={{
          repeat: Infinity,
          repeatType: 'loop',
          duration: 200,
          ease: 'linear',
        }}
      >
        {duplicatedLeft.map((creator, index) => (
          <div
            key={`left-${creator.id}-${index}`}
            className="group cursor-pointer shrink-0"
          >
            <div className="relative h-48 md:h-56 overflow-hidden mb-2">
              <Image
                src={creator.image}
                alt={creator.name}
                fill
                className={`object-cover w-full h-full ${creator.shape} group-hover:scale-105 transition-transform duration-300`}
              />
            </div>
            <div className="text-center">
              <p className="text-sm md:text-base font-semibold text-white">{creator.name}</p>
              <p className="text-xs md:text-sm font-medium text-[#05a44f]">
                {creator.category}
              </p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Right Column - Scrolling Down */}
      <motion.div
        className="space-y-4 flex flex-col pt-12 md:pt-20"
        animate={{
          y: ['-50%', '0%'],
        }}
        transition={{
          repeat: Infinity,
          repeatType: 'loop',
          duration: 250,
          ease: 'linear',
        }}
      >
        {duplicatedRight.map((creator, index) => (
          <div
            key={`right-${creator.id}-${index}`}
            className="group cursor-pointer shrink-0"
          >
            <div className="relative h-48 md:h-56 overflow-hidden mb-2">
              <Image
                src={creator.image}
                alt={creator.name}
                fill
                className={`object-cover w-full h-full ${creator.shape} group-hover:scale-105 transition-transform duration-300`}
              />
            </div>
            <div className="text-center">
              <p className="text-sm md:text-base font-semibold text-white">{creator.name}</p>
              <p className="text-xs md:text-sm font-medium text-[#05a44f]">
                {creator.category}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
