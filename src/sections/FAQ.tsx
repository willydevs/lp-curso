import { Container, Section } from '../components/ui/Section';
import { Accordion, AccordionItem } from '../components/ui/Accordion';
import { faqData } from '../data/faq';
import { useState } from 'react';

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <Section className="bg-background">
            <Container className="max-w-3xl">
                <h2 className="text-3xl font-bold text-center mb-12">Perguntas Frequentes</h2>

                <div className="space-y-4">
                    {faqData.map((item, idx) => (
                        <Accordion key={idx}>
                            <AccordionItem
                                title={item.question}
                                isOpen={openIndex === idx}
                                onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
                            >
                                <p className="text-gray-400 leading-relaxed text-sm">{item.answer}</p>
                            </AccordionItem>
                        </Accordion>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
