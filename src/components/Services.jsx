import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const services = [
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <path d="M8 10h.01" /><path d="M12 10h.01" /><path d="M16 10h.01" />
            </svg>
        ),
        title: 'AI Chatbots',
        description: 'Intelligent conversational agents that handle customer support 24/7, reduce response time by 90%, and increase customer satisfaction.',
        color: 'from-neon-blue to-cyan-400',
        glow: 'group-hover:shadow-neon-blue/20',
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" />
                <polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" />
                <line x1="4" y1="4" x2="9" y2="9" />
            </svg>
        ),
        title: 'Workflow Automation',
        description: 'Streamline repetitive tasks, automate complex business processes, and free your team to focus on strategic growth initiatives.',
        color: 'from-neon-purple to-violet-400',
        glow: 'group-hover:shadow-neon-purple/20',
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
                <line x1="2" y1="20" x2="22" y2="20" />
            </svg>
        ),
        title: 'Data Analytics',
        description: 'Transform raw data into actionable insights with AI-powered analytics dashboards, predictive models, and real-time reporting.',
        color: 'from-neon-pink to-rose-400',
        glow: 'group-hover:shadow-neon-pink/20',
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
        ),
        title: 'Custom AI Tools',
        description: 'Bespoke AI solutions tailored to your unique business needs — from document processing to intelligent recommendation engines.',
        color: 'from-neon-cyan to-emerald-400',
        glow: 'group-hover:shadow-neon-cyan/20',
    },
]

export default function Services() {
    const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

    return (
        <section id="services" className="relative section-padding bg-dark-900 overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[150px]" />

            <div ref={ref} className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-20"
                >
                    <span className="text-neon-blue text-sm font-semibold uppercase tracking-widest">What We Do</span>
                    <h2 className="text-4xl sm:text-5xl font-bold font-display mt-4 mb-6">
                        AI-Powered <span className="gradient-text">Solutions</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        We deliver cutting-edge AI services that transform how businesses operate, compete, and grow.
                    </p>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            className="group glass-card rounded-2xl p-8 relative overflow-hidden"
                        >
                            {/* Gradient top border */}
                            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            {/* Icon */}
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} p-[1px] mb-6`}>
                                <div className="w-full h-full rounded-xl bg-dark-800 flex items-center justify-center text-white">
                                    {service.icon}
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold font-display mb-3 text-white group-hover:text-neon-blue transition-colors duration-300">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {service.description}
                            </p>

                            {/* Arrow */}
                            <div className="mt-6 flex items-center gap-2 text-gray-500 group-hover:text-neon-blue transition-all duration-300">
                                <span className="text-sm font-medium">Learn more</span>
                                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                                </svg>
                            </div>

                            {/* Hover Background Glow */}
                            <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.color} rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
