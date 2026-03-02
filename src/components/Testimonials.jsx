import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const testimonials = [
    {
        quote: "NexusAI transformed our customer service completely. Our response time dropped from 4 hours to under 2 minutes. The ROI was visible within the first month.",
        name: 'Sarah Chen',
        role: 'CEO',
        company: 'TechVault Inc.',
        avatar: 'SC',
        color: '#00d4ff',
    },
    {
        quote: "The workflow automation they built saved us 30+ hours per week. Our team now focuses on strategy instead of repetitive tasks. Truly game-changing.",
        name: 'Marcus Rodriguez',
        role: 'Operations Director',
        company: 'ScaleForce',
        avatar: 'MR',
        color: '#7c3aed',
    },
    {
        quote: "Their data analytics dashboard gave us insights we never had before. We increased our revenue by 45% in just one quarter using their AI recommendations.",
        name: 'Aisha Patel',
        role: 'Head of Growth',
        company: 'NovaBridge',
        avatar: 'AP',
        color: '#ec4899',
    },
]

export default function Testimonials() {
    const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

    return (
        <section id="testimonials" className="relative section-padding bg-dark-800 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 grid-dots opacity-20" />
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[150px]" />

            <div ref={ref} className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-20"
                >
                    <span className="text-neon-cyan text-sm font-semibold uppercase tracking-widest">Testimonials</span>
                    <h2 className="text-4xl sm:text-5xl font-bold font-display mt-4 mb-6">
                        What Our <span className="gradient-text">Clients Say</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Trusted by forward-thinking companies worldwide.
                    </p>
                </motion.div>

                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, i) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            className="group relative"
                        >
                            <div className="glass-card rounded-2xl p-8 h-full flex flex-col relative overflow-hidden">
                                {/* Quote Icon */}
                                <div className="mb-6" style={{ color: item.color }}>
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.3">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                    </svg>
                                </div>

                                {/* Quote */}
                                <p className="text-gray-300 text-base leading-relaxed mb-8 flex-1">
                                    "{item.quote}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                                        style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}80)` }}
                                    >
                                        {item.avatar}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold">{item.name}</h4>
                                        <p className="text-gray-400 text-sm">{item.role} · {item.company}</p>
                                    </div>
                                </div>

                                {/* Shimmer border on hover */}
                                <div
                                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                    style={{
                                        background: `linear-gradient(135deg, ${item.color}10, transparent, ${item.color}05)`,
                                    }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
