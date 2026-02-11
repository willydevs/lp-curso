import { Button } from './components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export function FloatingCTA() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling 300px (past hero start)
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-lg border-t border-white/10 z-50 md:hidden"
                >
                    <Button
                        variant="glow"
                        size="lg"
                        className="w-full text-lg font-bold shadow-2xl"
                        onClick={() => window.open('https://go.centerpag.com/PPU38CQ7B6C', '_blank')}
                    >
                        Quero entrar por R$ 97
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
