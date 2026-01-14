import { useState } from 'react';
import { Container, Section } from '../components/ui/Section';
import { Accordion, AccordionItem } from '../components/ui/Accordion';
import { curriculum } from '../data/curriculum';
import { PlayCircle } from 'lucide-react';

export function Curriculum() {
    // Open first module by default
    const [openModule, setOpenModule] = useState<string | null>("module-01");

    return (
        <Section id="curriculum" className="bg-surface">
            <Container className="max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Conteúdo do Curso</h2>
                    <p className="text-gray-400">Tudo o que você vai aprender, aula por aula.</p>
                </div>

                <div className="space-y-4">
                    {curriculum.map((module) => (
                        <Accordion key={module.id}>
                            <AccordionItem
                                title={module.title}
                                count={module.lessons.length}
                                isOpen={openModule === module.id}
                                onToggle={() => setOpenModule(openModule === module.id ? null : module.id)}
                            >
                                <div className="space-y-2 pl-2">
                                    {module.lessons.map((lesson) => (
                                        <div key={lesson.id} className="flex items-start gap-3 p-2 rounded hover:bg-white/5 transition-colors text-sm">
                                            <PlayCircle className="w-4 h-4 mt-0.5 text-gray-500 shrink-0" />
                                            <span className="text-gray-300">{lesson.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </AccordionItem>
                        </Accordion>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
