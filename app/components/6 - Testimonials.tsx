'use client';

import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CarouselButton from "./sc - CarouselButton";

const TESTIMONIALS = [
    {
        name: "Camila Marcelino",
        text: '"Gi, gostaria de parabenizar pelo excelente trabalho e profissionalismo. Sua dedicação, conhecimento técnico e cuidado com as pessoas fazem toda a diferença. É visível o comprometimento em promover saúde, bem-estar e motivação, sempre com atenção, respeito e entusiasmo. Uma profissional que inspira, que exerce sua função com muita competência e paixão. Sua energia, atenção e cuidado fazem toda a diferença!"',
        initials: "CM",
        image: "Camila.webp"
    },
    {
        name: "Aline Couto",
        text: '"Gostaria de registrar o quanto estou satisfeita e grata pelo excelente trabalho realizado pela Gislaine, a minha nutricionista. O acompanhamento tem sido de altíssima qualidade, com orientações claras, personalizadas e muito profissionais. Os resultados alcançados até aqui e, principalmente, o impacto positivo no meu bem-estar e na minha relação com a alimentação demonstram o cuidado, a dedicação e o profundo conhecimento com que ela conduz seu trabalho. Sem dúvida, tem sido uma experiência extremamente positiva e de grande ajuda para mim."',
        initials: "AC",
        image: "Aline.webp"
    },
    {
        name: "Ellen Anacleto.",
        text: '"Quando conheci a Gislaine, em 2022, não imaginava o quanto eu iria mudar meu estilo de vida. Tudo começou com aulas de jump, 3 vezes por semana. Fui gostando dos resultados e a cada 2 meses fazíamos a avaliação e ajuste da dieta. Foi tudo muito leve!! Depois avançamos para aulas de treino funcional. Desde então não parei mais. Hoje agradeço todos os dias por ter tido a oportunidade através da Gislaine de mudar meu corpo e consequentemente a minha mente quanto ao cuidado com a saúde física. Comecem sem pressa e sem cobrança... que o resultado vem. Basta serem constantes e focados!! Quem experimenta ser da TROPA da Gislaine não se arrepende!!! Gratidão!!!"',
        initials: "EA",
        image: "Ellen.webp"
    },
    {
        name: "Andrezza Coelho.",
        text: '"Iniciar o acompanhamento com a Gi foi um divisor de águas para o meu desenvolvimento na academia e melhora nos resultados que eu esperava. Melhorar a alimentação e ser assistida em relação às refeições foi excelente e muito mais simples do que pensei.Gislaine tem um olhar muito humano e racional sobre a nutrição e entende que nem todo mundo tem acesso a mesma alimentação, e por isso pensa em meios de trazer qualidade para o prato dentro do a realidade do paciente, que foi justamente o meu caso. Sem receitas de outro mundo, nada mirabolante, o real e eficaz. Consegui me reeducar e sem me desgastar financeiramente, na verdade, até nisso foi importante pois com ela percebi o quanto é fácil gastar com alimentação precária e que com o mesmo valor é possível trazer diversidades nas refeições do dia a dia. É gente como a gente, brincalhona mas puxa orelha. Não olha seus pacientes "por cima", os enxerga e é isso que creio ser um, só um, dos atributos que faça com que seja uma profissional excepcional. Recomendo seu trabalho!"',
        initials: "AC",
        image: "Andrezza.webp"
    },
    {
        name: "Daniela de Paula.",
        audio: "avaliação gi 2.ogg",
        initials: "DDP",
        image: "dani.webp"
    },
    {
        name: "Karina Santos.",
        initials: "KS",
        image: "KARINA.webp",
        video: "/videos/testimonials/maria.mp4"  
    },
    
    {
        name: "Laurinda Santos.",
        text: '"A dieta é deliciosa e fácil de manter. Perdi 5kg no primeiro mês!"',
        initials: "JB",
        image: "/images/testimonials/juliana.jpg",
        audio: "/avaliação gi.wav"
    },
    {
        name: "Mônica Aparecida.",
        text: '"Melhorei meus exames e minha disposição. Gratidão eterna!"',
        initials: "RA",
        image: "/images/testimonials/roberto.jpg",
        audio: "/audio gi 2.wav"
    },
];

interface TestimonialCardProps {
    name: string;
    text?: string;
    audio?: string;
    video?: string;
    initials?: string;
    image?: string;
}

function AudioPlayer({ src }: { src: string }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const current = audioRef.current.currentTime;
            const total = audioRef.current.duration;
            setProgress((current / total) * 100);
        }
    };

    const handleLoadedMetadata = () => {
        if (audioRef.current) {
            setDuration(audioRef.current.duration);
        }
    };

    const handleEnded = () => {
        setIsPlaying(false);
        setProgress(0);
    };

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (audioRef.current) {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const newProgress = (clickX / rect.width) * 100;
            const newTime = (newProgress / 100) * audioRef.current.duration;
            audioRef.current.currentTime = newTime;
            setProgress(newProgress);
        }
    };

    return (
        <div className="w-full bg-brand-mint/30 rounded-xl p-4 flex items-center gap-4">
            <audio
                ref={audioRef}
                src={src}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleEnded}
            />
            <button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-brand-green-dark text-white flex items-center justify-center hover:bg-brand-green-darker transition-colors shadow-md cursor-pointer"
            >
                {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
            </button>
            <div className="flex-1">
                <div
                    className="h-2 bg-brand-gray-medium/30 rounded-full cursor-pointer overflow-hidden"
                    onClick={handleProgressClick}
                >
                    <div
                        className="h-full bg-brand-green-dark rounded-full transition-all duration-100"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div className="flex justify-between text-xs text-brand-gray-darker mt-1">
                    <span>{formatTime((progress / 100) * duration)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>
        </div>
    );
}

function VideoPlayer({ src }: { src: string }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [showControls, setShowControls] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const current = videoRef.current.currentTime;
            const total = videoRef.current.duration;
            setProgress((current / total) * 100);
        }
    };

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            setDuration(videoRef.current.duration);
        }
    };

    const handleEnded = () => {
        setIsPlaying(false);
        setProgress(0);
        setShowControls(true);
    };

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (videoRef.current) {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const newProgress = (clickX / rect.width) * 100;
            const newTime = (newProgress / 100) * videoRef.current.duration;
            videoRef.current.currentTime = newTime;
            setProgress(newProgress);
        }
    };

    return (
        <div 
            className="w-full rounded-xl overflow-hidden relative group"
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => isPlaying && setShowControls(false)}
        >
            <video
                ref={videoRef}
                src={src}
                className="w-full h-auto rounded-xl"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleEnded}
                onClick={togglePlay}
            />
            
            {!isPlaying && (
                <div 
                    className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer transition-opacity"
                    onClick={togglePlay}
                >
                    <div className="w-16 h-16 rounded-full bg-brand-green-dark/90 text-white flex items-center justify-center hover:bg-brand-green-darker transition-all shadow-lg hover:scale-110">
                        <Play size={28} className="ml-1" />
                    </div>
                </div>
            )}
            
            <div 
                className={cn(
                    "absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent p-3 transition-opacity duration-300",
                    showControls || !isPlaying ? "opacity-100" : "opacity-0"
                )}
            >
                <div
                    className="h-1.5 bg-white/30 rounded-full cursor-pointer overflow-hidden mb-2"
                    onClick={handleProgressClick}
                >
                    <div
                        className="h-full bg-brand-green-light rounded-full transition-all duration-100"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                
                <div className="flex items-center justify-between">
                    <button
                        onClick={togglePlay}
                        className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
                    >
                        {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
                    </button>
                    <div className="text-xs text-white/90">
                        <span>{formatTime((progress / 100) * duration)}</span>
                        <span className="mx-1">/</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function TestimonialCard({ name, text, audio, video, initials = "GM", image }: TestimonialCardProps) {
    return (
        <div
            className={cn(
                "bg-brand-gray-light p-4 sm:p-6 rounded-xl flex flex-col items-center justify-center text-center transition-all duration-300 h-full shadow-sm hover:shadow-md",
            )}
        >
            {video ? (
                <VideoPlayer src={video} />
            ) : audio ? (
                <AudioPlayer src={audio} />
            ) : (
                <p className="text-sm sm:text-base md:text-lg text-brand-dark mb-3 sm:mb-4 italic">{text}</p>
            )}
            <div className="flex flex-col items-center">
                <div className="flex gap-1 text-brand-accent mb-2">
                    {[...Array(5)].map((_, i) => (
                        <img
                            key={i}
                            src="https://em-content.zobj.net/source/apple/419/star_2b50.png"
                            alt="estrelinha"
                            className="w-[1.4rem] h-[1.4rem]"
                        />
                    ))}
                </div>
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-brand-green-light/20">
                        <AvatarImage src={image} alt={name} />
                        <AvatarFallback className="bg-brand-mint text-brand-green-dark font-medium">{initials}</AvatarFallback>
                    </Avatar>
                    <p className="font-bold text-sm text-brand-dark">{name}</p>
                </div>
            </div>
        </div>
    );
}

export default function Testimonials() {
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 4;
    const totalPages = Math.ceil(TESTIMONIALS.length / itemsPerPage);

    const activeTestimonials = TESTIMONIALS.slice(
        currentPage * itemsPerPage,
        (currentPage + 1) * itemsPerPage
    );

    const nextPage = () => {
        setCurrentPage((prev) => (prev + 1) % totalPages);
    };

    const prevPage = () => {
        setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
    };

    return (
        <section className="w-full bg-brand-beige pt-10 md:pt-16 px-4 sm:px-6 md:px-12">
            <div className="max-w-[90rem] mx-auto relative group">
                <div className="text-center mb-8 md:mb-12">
                    <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] lg:text-[4rem] font-normal text-brand-dark">Minhas Avaliações</h2>
                    <p className="text-brand-gray-darker text-sm sm:text-base md:text-lg lg:text-[1.5rem]">
                        Veja o que dizem as pessoas que já transformaram suas vidas!
                    </p>
                </div>

                <div className="relative px-0 md:px-14">
                    <div
                        key={currentPage}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8 animate-blur-in"
                    >
                        {activeTestimonials.map((testimonial, index) => (
                            <TestimonialCard key={`${currentPage}-${index}`} {...testimonial} />
                        ))}
                    </div>

                    <div className="absolute top-1/2 left-0 md:-left-4 -translate-y-1/2 z-20 hidden md:block group-hover:block transition-all duration-300">
                        <CarouselButton
                            onClick={prevPage}
                            className="bg-brand-gray-light text-brand-green-darker border-brand-green-darker/10 hover:bg-white shadow-lg"
                            aria-label="Anterior"
                        >
                            <ChevronLeft size={24} />
                        </CarouselButton>
                    </div>

                    <div className="absolute top-1/2 right-0 md:-right-4 -translate-y-1/2 z-20 hidden md:block group-hover:block transition-all duration-300">
                        <CarouselButton
                            onClick={nextPage}
                            className="bg-brand-gray-light text-brand-green-darker border-brand-green-darker/10 hover:bg-white shadow-lg"
                            aria-label="Próximo"
                        >
                            <ChevronRight size={24} />
                        </CarouselButton>
                    </div>

                     
                    <div className="flex justify-center gap-4 md:hidden mb-4">
                        <CarouselButton
                            onClick={prevPage}
                            className="bg-brand-gray-light text-brand-green-darker border-brand-green-darker/10 hover:bg-white shadow-lg"
                            aria-label="Anterior"
                        >
                            <ChevronLeft size={20} />
                        </CarouselButton>
                        <CarouselButton
                            onClick={nextPage}
                            className="bg-brand-gray-light text-brand-green-darker border-brand-green-darker/10 hover:bg-white shadow-lg"
                            aria-label="Próximo"
                        >
                            <ChevronRight size={20} />
                        </CarouselButton>
                    </div>

                    <div className="flex justify-center gap-2 mt-4 md:mt-8">
                        {Array.from({ length: totalPages }).map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentPage(idx)}
                                className={cn(
                                    "w-3 h-3 rounded-full transition-all duration-300 cursor-pointer",
                                    currentPage === idx ? "bg-brand-green-dark scale-125" : "bg-brand-gray-medium/50 hover:bg-brand-gray-medium"
                                )}
                                aria-label={`Ir para página ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div className="w-full h-[2px] bg-linear-to-r from-[#16261B] from-15% via-[#2F533A]/0 to-[#16261B] to-85% mt-10 md:mt-16"></div>
        </section>
    );
}
