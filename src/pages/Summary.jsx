import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import summaryData from '../data/summary.json'

const colorClasses = {
    1: {
        accent: 'text-earth-forest',
        border: 'border-earth-forest/30',
        bg: 'bg-earth-forest/10',
    },
    2: {
        accent: 'text-earth-ocean',
        border: 'border-earth-ocean/30',
        bg: 'bg-earth-ocean/10',
    },
    3: {
        accent: 'text-earth-sand',
        border: 'border-earth-brown/30',
        bg: 'bg-earth-brown/10',
    },
}

function Summary() {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="min-h-[60vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark-tertiary/30 to-transparent">
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-earth-forest/30 bg-dark-secondary/50 mb-8"
                    >
                        <span className="text-sm text-earth-forest font-medium">Revision Guide</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
                    >
                        {summaryData.title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-gray-400"
                    >
                        {summaryData.subtitle}
                    </motion.p>
                </div>
            </section>

            {/* Unit Summaries */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto space-y-12">
                    {summaryData.units.map((unit, index) => {
                        const colors = colorClasses[unit.unit]
                        return (
                            <motion.div
                                key={unit.unit}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`p-8 rounded-2xl border ${colors.border} ${colors.bg}`}
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <span className={`text-sm font-semibold ${colors.accent}`}>
                                            Unit {unit.unit}
                                        </span>
                                        <h2 className="text-2xl font-bold text-white mt-1">
                                            {unit.title}
                                        </h2>
                                    </div>
                                    <button
                                        onClick={() => navigate(`/unit-${unit.unit}`)}
                                        className={`text-sm ${colors.accent} hover:underline flex items-center gap-1`}
                                    >
                                        Review
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>

                                <ul className="space-y-3 mb-6">
                                    {unit.keyPoints.map((point, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300">
                                            <svg className={`w-5 h-5 ${colors.accent} flex-shrink-0 mt-0.5`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="exam-focus py-3 px-4 rounded-r-lg">
                                    <p className="text-sm text-earth-forest font-semibold mb-1">💡 Exam Tip</p>
                                    <p className="text-sm text-gray-300">{unit.examTip}</p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </section>

            {/* Exam Reminders */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-secondary">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold text-white mb-4">
                            📝 What to Remember for Exams
                        </h2>
                        <p className="text-gray-400">
                            Essential tips for exam day
                        </p>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {summaryData.examReminders.map((reminder, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-start gap-3 p-4 rounded-lg bg-dark-primary/50 border border-dark-border"
                            >
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-earth-forest/20 text-earth-forest text-sm font-bold flex items-center justify-center">
                                    {index + 1}
                                </span>
                                <p className="text-gray-300 text-sm">{reminder}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Navigation */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h3 className="text-xl font-bold text-white mb-8">
                        Jump to a Unit
                    </h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => navigate('/unit-1')}
                            className="px-6 py-3 rounded-lg bg-earth-forest/20 text-earth-forest border border-earth-forest/30 hover:bg-earth-forest/30 transition-colors"
                        >
                            Unit 1: Foundations
                        </button>
                        <button
                            onClick={() => navigate('/unit-2')}
                            className="px-6 py-3 rounded-lg bg-earth-ocean/20 text-earth-ocean border border-earth-ocean/30 hover:bg-earth-ocean/30 transition-colors"
                        >
                            Unit 2: Physical
                        </button>
                        <button
                            onClick={() => navigate('/unit-3')}
                            className="px-6 py-3 rounded-lg bg-earth-brown/20 text-earth-sand border border-earth-brown/30 hover:bg-earth-brown/30 transition-colors"
                        >
                            Unit 3: Human
                        </button>
                    </div>

                    <button
                        onClick={() => navigate('/')}
                        className="mt-8 text-sm text-gray-500 hover:text-white transition-colors inline-flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Home
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-4 border-t border-dark-border">
                <div className="max-w-6xl mx-auto text-center">
                    <p className="text-sm text-gray-500">
                        Good luck with your exams! 🍀
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Summary
