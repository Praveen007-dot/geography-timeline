import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const units = [
    {
        number: 1,
        title: 'Foundations of Geography',
        description: 'Definition, scope, tools, and fundamental concepts',
        cards: 6,
        color: 'forest',
        path: '/unit-1',
    },
    {
        number: 2,
        title: 'Physical Geography',
        description: 'Landforms, climate, ecosystems, and natural resources',
        cards: 8,
        color: 'ocean',
        path: '/unit-2',
    },
    {
        number: 3,
        title: 'Human Geography',
        description: 'Population, culture, migration, and urbanization',
        cards: 9,
        color: 'brown',
        path: '/unit-3',
    },
]

const colorClasses = {
    forest: {
        bg: 'bg-earth-forest/10',
        border: 'border-earth-forest/30',
        accent: 'text-earth-forest',
        hover: 'hover:border-earth-forest/60 hover:bg-earth-forest/20',
    },
    ocean: {
        bg: 'bg-earth-ocean/10',
        border: 'border-earth-ocean/30',
        accent: 'text-earth-ocean',
        hover: 'hover:border-earth-ocean/60 hover:bg-earth-ocean/20',
    },
    brown: {
        bg: 'bg-earth-brown/10',
        border: 'border-earth-brown/30',
        accent: 'text-earth-sand',
        hover: 'hover:border-earth-brown/60 hover:bg-earth-brown/20',
    },
}

function Home() {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 gradient-earth">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-earth-forest/30 bg-dark-secondary/50 mb-8"
                    >
                        <span className="text-sm text-earth-forest font-medium">APSCHE</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-sm text-gray-400">Semester IV</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-sm text-gray-400">2 Credits</span>
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                    >
                        Introduction to
                        <span className="block text-gradient">Geography</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl sm:text-2xl text-gray-400 mb-4"
                    >
                        Visual Timeline
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto"
                    >
                        Explore geography visually, unit by unit. A comprehensive syllabus-aligned revision tool for fast understanding and exam preparation.
                    </motion.p>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <button
                            onClick={() => navigate('/unit-1')}
                            className="px-8 py-4 bg-earth-forest text-white font-semibold rounded-lg hover:bg-earth-forest/80 transition-colors flex items-center justify-center gap-2"
                        >
                            Start Learning
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </button>
                        <button
                            onClick={() => navigate('/summary')}
                            className="px-8 py-4 border border-dark-border text-gray-300 font-semibold rounded-lg hover:bg-dark-tertiary transition-colors"
                        >
                            Quick Summary
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Units Grid */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-secondary">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                            Course Units
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Three comprehensive units covering the foundations, physical aspects, and human dimensions of geography.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {units.map((unit, index) => {
                            const colors = colorClasses[unit.color]
                            return (
                                <motion.button
                                    key={unit.number}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    onClick={() => navigate(unit.path)}
                                    className={`text-left p-8 rounded-2xl border ${colors.border} ${colors.bg} ${colors.hover} transition-all duration-300 group`}
                                >
                                    <div className={`text-sm font-semibold ${colors.accent} mb-3`}>
                                        Unit {unit.number}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:translate-x-1 transition-transform">
                                        {unit.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm mb-4">
                                        {unit.description}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-gray-500">{unit.cards} concepts</span>
                                        <svg className={`w-5 h-5 ${colors.accent} group-hover:translate-x-1 transition-transform`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </motion.button>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-3 gap-8 text-center"
                    >
                        <div>
                            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-earth-forest/20 flex items-center justify-center">
                                <svg className="w-6 h-6 text-earth-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h4 className="font-semibold text-white mb-2">Syllabus Aligned</h4>
                            <p className="text-sm text-gray-400">100% aligned with APSCHE Semester-IV curriculum</p>
                        </div>
                        <div>
                            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-earth-ocean/20 flex items-center justify-center">
                                <svg className="w-6 h-6 text-earth-ocean" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h4 className="font-semibold text-white mb-2">Visual Learning</h4>
                            <p className="text-sm text-gray-400">Visual-first approach for better retention</p>
                        </div>
                        <div>
                            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-earth-brown/20 flex items-center justify-center">
                                <svg className="w-6 h-6 text-earth-sand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h4 className="font-semibold text-white mb-2">Exam Focused</h4>
                            <p className="text-sm text-gray-400">Key points highlighted for quick revision</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-4 border-t border-dark-border">
                <div className="max-w-6xl mx-auto text-center">
                    <p className="text-sm text-gray-500">
                        APSCHE Multidisciplinary Course • AY 2025–26 • Semester IV
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Home
