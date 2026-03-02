import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
    {
        step: '01',
        title: 'Discover',
        description: 'We deeply analyze your business processes, identify bottlenecks, and uncover high-impact automation opportunities.',
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
        ),
        color: '#00d4ff',
    },
    {
        step: '02',
        title: 'Build',
        description: 'Our AI engineers design and develop custom solutions tailored precisely to your workflows and business goals.',
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
            </svg>
        ),
        color: '#7c3aed',
    },
    {
        step: '03',
        title: 'Deploy',
        description: 'Seamless integration with your existing tech stack. We handle the heavy lifting so you experience zero downtime.',
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4 20-7z" />
            </svg>
        ),
        color: '#ec4899',
    },
    {
        step: '04',
        title: 'Scale',
        description: 'Continuous optimization, monitoring, and scaling. Your AI systems grow and evolve alongside your business.',
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
            </svg>
        ),
        color: '#06fdd8',
    },
]

export default function Process() {
    const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

    return (
        <section id="process" className="relative section-padding bg-dark-800 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 grid-dots opacity-30" />
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[150px]" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[150px]" />

            <div ref={ref} className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-20"
                >
                    <span className="text-neon-purple text-sm font-semibold uppercase tracking-widest">How We Work</span>
                    <h2 className="text-4xl sm:text-5xl font-bold font-display mt-4 mb-6">
                        Our <span className="gradient-text">Process</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        A proven 4-step methodology that transforms your operations with precision.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Connecting Line (desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={inView ? { scaleX: 1 } : {}}
                            transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.3 }}
                            className="w-full h-full bg-gradient-to-r from-neon-blue via-neon-purple via-neon-pink to-neon-cyan origin-left"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
                        {steps.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 50 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
                                className="relative text-center group"
                            >
                                {/* Node dot */}
                                <div className="relative mx-auto mb-8">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={inView ? { scale: 1 } : {}}
                                        transition={{ duration: 0.5, delay: 0.5 + i * 0.2 }}
                                        className="w-20 h-20 mx-auto rounded-2xl border border-white/10 bg-dark-900 flex items-center justify-center relative z-10 group-hover:border-white/20 transition-all duration-300"
                                        style={{ boxShadow: `0 0 40px ${item.color}15` }}
                                    >
                                        <div style={{ color: item.color }}>{item.icon}</div>
                                    </motion.div>
                                    {/* Glow ring */}
                                    <div
                                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                                        style={{ background: `${item.color}20` }}
                                    />
                                </div>

                                {/* Step number */}
                                <div
                                    className="text-xs font-bold tracking-widest mb-2 uppercase"
                                    style={{ color: item.color }}
                                >
                                    Step {item.step}
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold font-display mb-3 text-white">
                                    {item.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
