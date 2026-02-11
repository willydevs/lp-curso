import { Container, Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Check } from 'lucide-react';
import { pricing } from '../data';
import { Card } from '../components/ui/Card';

export function Pricing() {
    return (
        <Section id="pricing" className="bg-gradient-to-b from-background to-surface">
            <Container className="max-w-lg">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-bold mb-2">Oferta Especial</h2>
                    <p className="text-green-400 font-medium">Recupere o valor do investimento com apenas UMA venda.</p>
                </div>

                <Card gradient className="overflow-visible relative border-primary/30">
                    {/* Badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg shadow-primary/25">
                        O MAIS VENDIDO
                    </div>

                    <div className="text-center p-6 border-b border-white/5">
                        <span className="text-gray-400 line-through text-lg">R$ {pricing.originalPrice}</span>
                        <div className="text-6xl font-extrabold text-white my-2 tracking-tight">
                            R$ {pricing.price}
                            <span className="text-lg font-normal text-gray-400 ml-2">/único</span>
                        </div>
                        <p className="text-sm text-green-400 font-medium">Acesso vitalício & Imediato</p>
                    </div>

                    <div className="p-8 space-y-6">
                        <ul className="space-y-4">
                            {pricing.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 text-primary" />
                                    </div>
                                    <span className="text-gray-300">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <Button
                            variant="glow"
                            size="lg"
                            className="w-full text-lg h-14 font-extrabold tracking-wide uppercase"
                            onClick={() => window.open('https://go.centerpag.com/PPU38CQ7B6C', '_blank')}
                        >
                            Quero entrar agora
                        </Button>

                        <p className="text-center text-xs text-gray-500 mt-4">
                            Pagamento seguro. Garantia de 7 dias incondicional.
                        </p>
                    </div>
                </Card>
            </Container>
        </Section>
    );
}
