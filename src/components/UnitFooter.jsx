import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function UnitFooter({ currentUnit, color = 'forest' }) {
    const navigate = useNavigate()

    const nextUnit = currentUnit < 3 ? `/unit-${currentUnit + 1}` : '/summary'
    const prevUnit = currentUnit > 1 ? `/unit-${currentUnit - 1}` : '/'

    const nextLabel = currentUnit < 3 ? `Unit ${currentUnit + 1}` : 'Summary'
    const prevLabel = currentUnit > 1 ? `Unit ${currentUnit - 1}` : 'Home'

    const colorClasses = {
        forest: 'bg-earth-forest hover:bg-earth-forest/80',
        ocean: 'bg-earth-ocean hover:bg-earth-ocean/80',
        brown: 'bg-earth-brown hover:bg-earth-brown/80',
    }

    const bgColor = colorClasses[color] || colorClasses.forest

    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="min-h-[50vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 border-t border-dark-border"
        >
            <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                    Unit {currentUnit} Complete!
                </h3>
                <p className="text-gray-400 mb-8">
                    Ready to continue your geography journey?
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => navigate(prevUnit)}
                        className="px-6 py-3 rounded-lg border border-dark-border text-gray-300 hover:bg-dark-tertiary transition-colors flex items-center justify-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        {prevLabel}
                    </button>

                    <button
                        onClick={() => navigate(nextUnit)}
                        className={`px-6 py-3 rounded-lg text-white ${bgColor} transition-colors flex items-center justify-center gap-2`}
                    >
                        Continue to {nextLabel}
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </motion.section>
    )
}

export default UnitFooter
