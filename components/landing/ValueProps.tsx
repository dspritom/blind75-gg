import { Code2, Zap, Trophy, TrendingUp } from 'lucide-react';

const values = [
    {
        icon: Code2,
        title: 'Blind Problem Solving',
        description: 'Face problems without titles or difficulty labels. Build true pattern recognition skills.',
    },
    {
        icon: Zap,
        title: 'Instant Validation',
        description: 'Run your code against real test cases. Get immediate feedback on your solutions.',
    },
    {
        icon: Trophy,
        title: 'Track Your Progress',
        description: 'Monitor solved problems, maintain streaks, and watch your skills compound over time.',
    },
    {
        icon: TrendingUp,
        title: 'Real Growth',
        description: 'Stop memorizing patterns. Start developing the problem-solving instincts that matter.',
    },
];

export default function ValueProps() {
    return (
        <section className="relative py-32 px-4">
            <div className="container mx-auto max-w-7xl">
                <div className="text-center mb-20">
                    <h2 className="heading-elegant text-5xl md:text-6xl mb-6">
                        Why Blind75.gg?
                    </h2>
                    <p className="text-professional text-xl max-w-2xl mx-auto">
                        The most effective way to prepare for technical interviews
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {values.map((value, index) => (
                        <div
                            key={index}
                            className="glass-card p-10 group"
                        >
                            <div className="mb-6 inline-flex p-4 bg-gradient-to-br from-[var(--color-accent-blue)]/10 to-transparent rounded-2xl border border-[var(--color-accent-blue)]/20">
                                <value.icon className="h-8 w-8 text-[var(--color-accent-blue)]" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4 font-['Playfair_Display']">
                                {value.title}
                            </h3>
                            <p className="text-professional text-lg leading-relaxed">
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
