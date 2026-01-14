import { Container, Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { benefits } from '../data';
import { motion } from 'framer-motion';

export function Benefits() {
    return (
        <Section className="bg-surface/50">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Pare de viver de <span className="text-gray-500 line-through">gambiarra</span>.
                    </h2>
                    <p className="text-lg text-gray-400">
                        Quem vive pedindo link e pack pronto fica refém. Aqui você aprende a montar do zero, com qualidade e independência.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {benefits.map((benefit, idx) => (
                        <motion.div
                            key={benefit.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <Card gradient className="h-full flex flex-col items-center text-center p-8">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                                    <benefit.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {benefit.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
