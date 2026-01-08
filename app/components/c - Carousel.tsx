'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import CarouselButton from './sc - CarouselButton';

interface CarouselItem {
    title: string;
    description: string;
    image?: string;
}

interface CardProps {
    item: CarouselItem;
    isActive: boolean;
}

const Card: React.FC<CardProps> = ({ item, isActive }) => {
    return (
        <div
            className={`
                min-h-full w-full rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8
                flex flex-col justify-start
                transition-all duration-500 ease-in-out
                ${isActive
                    ? 'bg-brand-white-off text-brand-dark shadow-2xl scale-100 opacity-100'
                    : 'bg-brand-gray-light/20 backdrop-blur-sm text-brand-gray-light border border-white/10 scale-75 opacity-60'
                }
            `}
        >
            <div className={`w-full h-32 sm:h-40 md:h-48 shrink-0 rounded-xl mb-3 overflow-hidden relative ${isActive ? 'bg-brand-gray-light' : 'bg-white/10'}`}>
                {item.image ? (
                    <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                    />
                ) : null}
            </div>

            <h3 className={`text-lg sm:text-xl md:text-2xl font-medium leading-tight mb-1 ${isActive ? 'text-brand-dark' : 'text-white'}`}>
                {item.title}
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed ${isActive ? 'text-neutral-800' : 'text-brand-gray-light'}`}>
                {item.description}
            </p>
        </div>
    );
};

interface CarouselProps {
    items?: CarouselItem[];
}

export default function Carousel({ items = [] }: CarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const displayItems = items.length > 0 ? items : [
        { title: "Comer à noite engorda?", description: "Seu metabolismo não desliga quando o sol se põe! O que importa é a qualidade e a quantidade total do seu dia. Comer carboidrato no jantar pode, inclusive, melhorar seu sono e controlar a fome do dia seguinte.", image: "" },
        { title: 'Existe "Fórmula da Juventude"?', description: 'Sim, mas nao vem em capsulas. Cuidado com alimentos ou cápsulas "milagrosas". A verdadeira vitalidade da pele e do corpo vem de um intestino saudável, boa hidratação e nutrientes constantes no prato, e não de uma solução mágica isolada.', image: "" },
        { title: "Dieta restritiva existe?", description: 'Cortar radicalmente o que você ama não é o caminho. Dietas restritivas aumentam a ansiedade e levam ao "efeito sanfona". O segredo é o equilíbrio, não a proibição, permitindo que você emagreça comendo o que gosta.', image: "" },
    ];

    const goToPrevious = useCallback(() => {
        setCurrentIndex((prevIndex) => {
            const isFirstSlide = prevIndex === 0;
            return isFirstSlide ? displayItems.length - 1 : prevIndex - 1;
        });
    }, [displayItems.length]);

    const goToNext = useCallback(() => {
        setCurrentIndex((prevIndex) => {
            const isLastSlide = prevIndex === displayItems.length - 1;
            return isLastSlide ? 0 : prevIndex + 1;
        });
    }, [displayItems.length]);

    useEffect(() => {
        if (!isHovered && displayItems.length > 0) {
            const interval = setInterval(goToNext, 10000);
            return () => clearInterval(interval);
        }
    }, [isHovered, displayItems.length, goToNext]);

    if (!displayItems.length) return null;

    const prevIndex = (currentIndex - 1 + displayItems.length) % displayItems.length;
    const nextIndex = (currentIndex + 1) % displayItems.length;

    return (
        <div className="w-full flex flex-col items-center justify-center py-6 sm:py-10">
            <div
                className="relative w-full max-w-5xl px-2 sm:px-4 md:px-0"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                 
                <div className="block md:hidden">
                    <div className="px-2">
                        <Card
                            item={displayItems[currentIndex]}
                            isActive={true}
                        />
                    </div>
                    <div className="flex justify-center gap-4 mt-4">
                        <CarouselButton
                            onClick={goToPrevious}
                            className="bg-brand-white-off/20 hover:bg-brand-white-off/40"
                            aria-label="Slide anterior"
                        >
                            <ChevronLeft size={20} />
                        </CarouselButton>
                        <CarouselButton
                            onClick={goToNext}
                            className="bg-brand-white-off/20 hover:bg-brand-white-off/40"
                            aria-label="Próximo slide"
                        >
                            <ChevronRight size={20} />
                        </CarouselButton>
                    </div>
                     
                    <div className="flex justify-center gap-2 mt-4">
                        {displayItems.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                    currentIndex === index 
                                        ? 'bg-brand-white-off scale-125' 
                                        : 'bg-brand-gray-light/50 hover:bg-brand-gray-light'
                                }`}
                                aria-label={`Ir para slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                 
                <div className="hidden md:block relative h-[420px] my-4">
                    <div className="absolute inset-0 flex items-center justify-center">
                         
                        <div 
                            className="absolute w-[380px] transition-all duration-500 ease-in-out"
                            style={{ 
                                transform: 'translateX(-60%) scale(0.85)',
                                zIndex: 10 
                            }}
                        >
                            <Card
                                item={displayItems[prevIndex]}
                                isActive={false}
                            />
                        </div>

                         
                        <div 
                            className="absolute w-[420px] transition-all duration-500 ease-in-out"
                            style={{ 
                                transform: 'translateX(0) scale(1)',
                                zIndex: 20 
                            }}
                        >
                            <Card
                                item={displayItems[currentIndex]}
                                isActive={true}
                            />
                        </div>

                         
                        <div 
                            className="absolute w-[380px] transition-all duration-500 ease-in-out"
                            style={{ 
                                transform: 'translateX(60%) scale(0.85)',
                                zIndex: 10 
                            }}
                        >
                            <Card
                                item={displayItems[nextIndex]}
                                isActive={false}
                            />
                        </div>
                    </div>

                     
                    <CarouselButton
                        onClick={goToPrevious}
                        className="absolute top-1/2 left-4 lg:left-12 xl:left-24 -translate-y-1/2 z-30"
                        aria-label="Slide anterior"
                    >
                        <ChevronLeft size={24} />
                    </CarouselButton>
                    <CarouselButton
                        onClick={goToNext}
                        className="absolute top-1/2 right-4 lg:right-12 xl:right-24 -translate-y-1/2 z-30"
                        aria-label="Próximo slide"
                    >
                        <ChevronRight size={24} />
                    </CarouselButton>
                </div>

                 
                <div className="hidden md:flex justify-center gap-2 mt-2">
                    {displayItems.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                currentIndex === index 
                                    ? 'bg-brand-white-off scale-125' 
                                    : 'bg-brand-gray-light/50 hover:bg-brand-gray-light'
                            }`}
                            aria-label={`Ir para slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}