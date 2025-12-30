import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

function TimelineProgress({ unitTitle, currentCard, totalCards, color = 'forest' }) {
    const { scrollYProgress } = useScroll()
    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    const colorClasses = {
        forest: 'bg-earth-forest',
        ocean: 'bg-earth-ocean',
        brown: 'bg-earth-brown',
    }

    const bgColor = colorClasses[color] || colorClasses.forest

    return (
        <div className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-4">
            {/* Progress bar container */}
            <div className="relative w-1 h-48 bg-dark-tertiary rounded-full overflow-hidden">
                <motion.div
                    className={`absolute bottom-0 left-0 right-0 ${bgColor} rounded-full origin-bottom`}
                    style={{ scaleY, height: '100%' }}
                />
            </div>

            {/* Unit label */}
            <div className="writing-mode-vertical text-xs font-medium text-gray-400 tracking-wider uppercase">
                <span className={`${bgColor.replace('bg-', 'text-')}`}>{unitTitle}</span>
            </div>

            <style jsx>{`
        .writing-mode-vertical {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          transform: rotate(180deg);
        }
      `}</style>
        </div>
    )
}

export default TimelineProgress
