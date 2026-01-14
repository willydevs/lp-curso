import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface SectionProps extends HTMLAttributes<HTMLElement> {
    className?: string;
    id?: string;
}

const Section = forwardRef<HTMLElement, SectionProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn("py-16 md:py-24 relative overflow-hidden", className)}
                {...props}
            >
                {children}
            </section>
        );
    }
);
Section.displayName = "Section";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
    className?: string;
}

const Container = forwardRef<HTMLDivElement, ContainerProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn("w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", className)}
                {...props}
            >
                {children}
            </div>
        );
    }
);
Container.displayName = "Container";

export { Section, Container };
