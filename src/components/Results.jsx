import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
    const [count, setCount] = useState(0)
    const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true })
    const startedRef = useRef(false)

    useEffect(() => {
        if (!inView || startedRef.current) return
        startedRef.current = true

        const startTime = Date.now()
        const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * target))

            if (progress < 1) {
                requestAnimationFrame(animate)
            } else {
                setCount(target)
            }
        }
        requestAnimationFrame(animate)
    }, [inView, target, duration])

    return (
        <span ref={ref}>
            {count}{suffix}
        </span>
    )
}

const results = [
    {
        value: 70,
        suffix: '%',
        label: 'Time Saved',
        description: 'Reduced manual work through intelligent automation',
        color: '#00d4ff',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
        ),
    },
    {
        value: 3,
        suffix: 'x',
        label: 'Productivity Boost',
        description: 'Your team accomplishes more with AI assistance',
        color: '#7c3aed',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
            </svg>
        ),
    },
    {
        value: 40,
        suffix: '%',
        label: 'Cost Reduction',
        description: 'Lower operational expenses with smart systems',
        color: '#ec4899',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        ),
    },
]

export default function Results() {
    const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

    return (
        <section id="results" className="relative section-padding bg-dark-900 overflow-hidden">
            {/* Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-[150px]" />

            <div ref={ref} className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-20"
                >
                    <span className="text-neon-pink text-sm font-semibold uppercase tracking-widest">Proven Impact</span>
                    <h2 className="text-4xl sm:text-5xl font-bold font-display mt-4 mb-6">
                        Real <span className="gradient-text">Results</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Numbers speak louder than words. Here's the measurable impact our AI solutions deliver.
                    </p>
                </motion.div>

                {/* Counter Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {results.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            className="glass-card rounded-2xl p-10 text-center relative overflow-hidden group"
                        >
                            {/* Top glow line */}
                            <div
                                className="absolute top-0 left-1/4 right-1/4 h-[2px] opacity-60"
                                style={{ background: `linear-gradient(to right, transparent, ${item.color}, transparent)` }}
                            />

                            {/* Icon */}
                            <div
                                className="w-14 h-14 rounded-xl mx-auto mb-6 flex items-center justify-center border border-white/10"
                                style={{ color: item.color, background: `${item.color}10` }}
                            >
                                {item.icon}
                            </div>

                            {/* Counter */}
                            <div
                                className="text-5xl sm:text-6xl font-bold font-display mb-2"
                                style={{ color: item.color }}
                            >
                                <AnimatedCounter target={item.value} suffix={item.suffix} />
                            </div>

                            {/* Label */}
                            <h3 className="text-xl font-bold text-white mb-2">{item.label}</h3>
                            <p className="text-gray-400 text-sm">{item.description}</p>

                            {/* Background glow on hover */}
                            <div
                                className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                                style={{ background: item.color }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
