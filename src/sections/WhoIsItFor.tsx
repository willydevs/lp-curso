import { Container, Section } from '../components/ui/Section';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';

export function WhoIsItFor() {
    return (
        <Section className="bg-surface/30">
            <Container>
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="bg-green-500/5 border-green-500/10 hover:border-green-500/20">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <CheckCircle2 className="text-green-500 w-8 h-8" />
                            Para quem é
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "Busca uma nova fonte de renda altamente lucrativa",
                                "Tem loja de informática e quer vender produtos exclusivos",
                                "Quer montar sistemas profissionais para vender online",
                                "Quer parar de perder tempo e começar a faturar"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-gray-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Card>

                    <Card className="bg-red-500/5 border-red-500/10 hover:border-red-500/20">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <XCircle className="text-red-500 w-8 h-8" />
                            Para quem NÃO é
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "Acha que dinheiro vai cair do céu sem trabalho",
                                "Tem medo de oferecer produtos para clientes",
                                "Quer vender pirataria barata e ter dor de cabeça",
                                "Não quer aprender a entregar qualidade"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-gray-400">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
            </Container>
        </Section>
    );
}
