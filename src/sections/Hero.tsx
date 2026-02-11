import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Section';
import { Gamepad2, Layers, Zap, ChevronRight } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

// Toggle this to switch between designs
const HERO_VARIANT: 'A' | 'B' = 'A';

export function Hero() {
    if (HERO_VARIANT === 'A') {
        return (
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
                {/* Background Gradients */}
                <div className="absolute inset-0 bg-background">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/20 blur-[120px] rounded-full mix-blend-screen" />
                    <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-secondary/10 blur-[100px] rounded-full mix-blend-screen" />
                </div>

                <Container className="relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col items-center max-w-4xl mx-auto"
                    >
                        <Badge variant="accent" className="mb-6 py-1 px-3 text-sm tracking-wide uppercase">
                            💰 O mercado de Games Retrô está explodindo
                        </Badge>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
                            Transforme sua paixão por games em <br className="hidden md:block" />
                            <span className="text-gradient">Lucro Real.</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
                            Monte e venda sistemas de emulação profissional. Crie TV Box, PCs e Sticks configurados e fature alto vendendo para quem quer jogar e não sabe configurar.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mb-12">
                            <Button
                                size="lg"
                                className="min-w-[200px] text-lg hover:scale-105 transition-transform"
                                onClick={() => window.open('https://go.centerpag.com/PPU38CQ7B6C', '_blank')}
                            >
                                Quero começar a lucrar
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="min-w-[200px] text-lg"
                                onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Ver o que vou aprender
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left w-full max-w-3xl">
                            {[
                                { icon: Zap, text: "Produto de Alta Demanda" },
                                { icon: Layers, text: "Sistemas Prontos p/ Venda" },
                                { icon: Gamepad2, text: "Margem de Lucro Alta" },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm">
                                    <item.icon className="w-5 h-5 text-secondary" />
                                    <span className="text-sm font-medium text-gray-300">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </Container>
            </section>
        );
    }

    // VARIATION B: Split Layout with stronger visual focus
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
            <div className="absolute inset-0 bg-background">
                <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 blur-[130px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[130px] rounded-full" />
            </div>

            <Container className="relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-secondary text-sm font-medium mb-6">
                            <Zap className="w-4 h-4" />
                            <span>Nova Fonte de Renda</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                            Crie produtos que <span className="text-gradient block mt-2">Vendem Sozinhos</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed max-w-lg">
                            Pare de apenas jogar. Aprenda a industrializar a configuração de sistemas retrô e crie um negócio altamente lucrativo com produtos que todo gamer deseja.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-10">
                            <Button
                                size="lg"
                                className="w-full sm:w-auto h-16 text-lg px-8"
                                onClick={() => window.open('https://go.centerpag.com/PPU38CQ7B6C', '_blank')}
                            >
                                Garantir acesso (R$ 97)
                                <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="lg"
                                className="w-full sm:w-auto text-gray-400 hover:text-white"
                                onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Ver grade completa
                            </Button>
                        </div>

                        <div className="flex items-center gap-6 text-sm text-gray-500">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-gray-800 border-2 border-background flex items-center justify-center text-xs">
                                        ?
                                    </div>
                                ))}
                            </div>
                            <p>Junte-se a quem já está faturando</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        {/* Abstract Business Representation */}
                        <div className="relative z-10 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-6 shadow-2xl">
                            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="text-xs text-gray-500 ml-auto font-mono">Sales Dashboard</div>
                            </div>
                            <div className="space-y-4 font-mono text-sm">
                                <div className="flex justify-between items-center bg-white/5 p-3 rounded">
                                    <span className="text-gray-400">Venda #4029</span>
                                    <span className="text-green-400">+ R$ 350,00</span>
                                </div>
                                <div className="flex justify-between items-center bg-white/5 p-3 rounded">
                                    <span className="text-gray-400">Venda #4030</span>
                                    <span className="text-green-400">+ R$ 450,00</span>
                                </div>
                                <div className="flex justify-between items-center bg-white/5 p-3 rounded">
                                    <span className="text-gray-400">Custo Material</span>
                                    <span className="text-red-400">- R$ 100,00</span>
                                </div>
                                <div className="h-px bg-white/10 my-2" />
                                <div className="flex justify-between items-center text-lg font-bold">
                                    <span className="text-white">Lucro Líquido</span>
                                    <span className="text-gradient">R$ 700,00</span>
                                </div>
                            </div>
                        </div>

                        {/* Floating Elements */}
                        <div className="absolute -top-10 -right-10 w-24 h-24 bg-green-500/20 rounded-full blur-2xl animate-pulse" />
                        <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl animate-pulse" />
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
