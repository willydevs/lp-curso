import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface AccordionItemProps {
    title: string;
    children: React.ReactNode;
    isOpen?: boolean;
    onToggle?: () => void;
    count?: number;
}

export function AccordionItem({ title, children, isOpen, onToggle, count }: AccordionItemProps) {
    return (
        <div className="border-b border-white/10 last:border-0">
            <button
                onClick={onToggle}
                className="flex w-full items-center justify-between py-4 text-left font-medium text-white transition-all hover:text-primary-400"
            >
                <span className="flex items-center gap-3">
                    {title}
                    {count !== undefined && (
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-gray-400">
                            {count} aulas
                        </span>
                    )}
                </span>
                <ChevronDown
                    className={cn(
                        "h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200",
                        isOpen && "rotate-180 text-primary-400"
                    )}
                />
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="pb-4 pt-0 text-gray-400">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

interface AccordionProps {
    children: React.ReactNode;
    className?: string;
}

export function Accordion({ children, className }: AccordionProps) {
    return (
        <div className={cn("overflow-hidden rounded-xl border border-white/10 bg-white/5", className)}>
            <div className="px-4 md:px-6">
                {children}
            </div>
        </div>
    );
}
