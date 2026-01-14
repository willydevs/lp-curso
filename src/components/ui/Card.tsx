import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';
// import { motion, type HTMLMotionProps } from 'framer-motion'; 
// motion was imported but seemingly unused or causing issues.


interface CardProps extends HTMLAttributes<HTMLDivElement> {
    className?: string;
    gradient?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, gradient, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "glass-card rounded-2xl p-6 transition-all duration-300 hover:border-white/20",
                    gradient && "hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);
Card.displayName = "Card";

export { Card };
