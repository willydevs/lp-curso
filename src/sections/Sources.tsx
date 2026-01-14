import { Container, Section } from '../components/ui/Section';
import { ShieldCheck, HardDrive, Globe } from 'lucide-react';

export function Sources() {
    return (
        <Section className="relative border-y border-white/5">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

            <Container>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/50 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-6">
                            <ShieldCheck className="w-4 h-4" />
                            Fontes Seguras
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Acesso às melhores fontes <br />
                            <span className="text-gradient">(do jeito certo)</span>
                        </h2>

                        <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                            Chega de baixar arquivos corrompidos ou cheios de vírus. Você vai saber onde buscar, como validar e como organizar sua biblioteca.
                        </p>

                        <div className="space-y-6">
                            {[
                                {
                                    icon: Globe,
                                    title: "Catálogos e Fontes Legais",
                                    desc: "Aprenda a explorar lojas digitais, domínios públicos e projetos de preservação oficiais."
                                },
                                {
                                    icon: HardDrive,
                                    title: "Organização Definitiva",
                                    desc: "Como padronizar nomes, pastas e metadados para o EmulationStation reconhecer tudo automaticamente."
                                },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                                        <item.icon className="w-6 h-6 text-gray-300" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-white mb-1">{item.title}</h4>
                                        <p className="text-gray-400 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/10 text-yellow-200/80 text-xs leading-relaxed max-w-md">
                            <strong>Importante:</strong> Este curso foca na estrutura, emuladores e organização. Não fornecemos ROMs protegidas por direitos autorais. Ensinamos você a gerenciar sua própria biblioteca legalmente.
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-square rounded-full bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 blur-[100px] absolute inset-0" />
                        <div className="relative z-10 glass-card p-8 rounded-2xl border-white/10">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 rounded-lg bg-black/40 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-green-500" />
                                        <span className="text-sm font-mono text-gray-300">No-Intro (Verified)</span>
                                    </div>
                                    <span className="text-xs text-gray-500">100% Valid</span>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-lg bg-black/40 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-green-500" />
                                        <span className="text-sm font-mono text-gray-300">Redump Project</span>
                                    </div>
                                    <span className="text-xs text-gray-500">Disc Image</span>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-lg bg-black/40 border border-white/5 opacity-50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-red-500" />
                                        <span className="text-sm font-mono text-gray-300 line-through">Pack_do_Ze_V3.rar</span>
                                    </div>
                                    <span className="text-xs text-red-400">Corrupted</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
