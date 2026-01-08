import React from 'react';
import { cn } from "@/lib/utils";

interface CarouselButtonProps {
    onClick: () => void;
    className?: string;  
    children: React.ReactNode;
    'aria-label': string;
}

const CarouselButton: React.FC<CarouselButtonProps> = ({ onClick, className = '', children, 'aria-label': ariaLabel }) => {
    return (
        <button
            onClick={onClick}
            className={cn(
                "inline-flex items-center justify-center align-middle select-none font-sans font-medium",
                "text-center px-2 py-2 text-white text-sm rounded-full bg-white/2.5 border",
                "border-white/50 backdrop-blur-sm",
                "shadow-[inset_0_1px_0px_rgba(255,255,255,0.75),0_0_9px_rgba(0,0,0,0.2),0_3px_8px_rgba(0,0,0,0.15)]",
                "hover:bg-white/30 transition-all duration-300",
                "before:absolute before:inset-0 before:rounded-full",
                "before:bg-linear-to-br before:from-white/60",
                "before:via-transparent before:to-transparent before:opacity-70",
                "before:pointer-events-none after:absolute after:inset-0 after:rounded-full after:bg-linear-to-tl",
                "after:from-white/30 after:via-transparent after:to-transparent after:opacity-50 after:pointer-events-none",
                "antialiased",
                className
            )}
            aria-label={ariaLabel}
        >
            {children}
        </button>
    );
};

export default CarouselButton;







