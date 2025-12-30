import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function UnitHeader({ unitNumber, title, subtitle, color = 'forest', totalCards }) {
    const navigate = useNavigate()

    const colorClasses = {
        forest: {
            gradient: 'from-earth-forest/20 to-transparent',
            accent: 'text-earth-forest',
            border: 'border-earth-forest',
        },
        ocean: {
            gradient: 'from-earth-ocean/20 to-transparent',
            accent: 'text-earth-ocean',
            border: 'border-earth-ocean',
        },
        brown: {
            gradient: 'from-earth-brown/20 to-transparent',
            accent: 'text-earth-sand',
            border: 'border-earth-brown',
        },
    }

    const colors = colorClasses[color] || colorClasses.forest

    return (
        <section className={`min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b ${colors.gradient}`}>
            <div className="text-center max-w-4xl mx-auto">
                {/* Unit Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${colors.border}/30 bg-dark-secondary/50 mb-8`}
                >
                    <span className={`text-sm font-semibold ${colors.accent}`}>Unit {unitNumber}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-sm text-gray-400">{totalCards} concepts</span>
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
                >
                    {title}
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg sm:text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
                >
                    {subtitle}
                </motion.p>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col items-center gap-2 text-gray-500"
                >
                    <span className="text-sm">Scroll to explore</span>
                    <motion.svg
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </motion.svg>
                </motion.div>

                {/* Back button */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    onClick={() => navigate('/')}
                    className="mt-8 text-sm text-gray-500 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Home
                </motion.button>
            </div>
        </section>
    )
}

export default UnitHeader
