import Image from "next/image";

export default function Hero() {
    return (
        <section className="w-full max-w-screen relative bg-brand-beige flex flex-col lg:flex-row items-center">
            <div className="z-2 flex-1 space-y-4 md:space-y-6 text-center lg:text-left px-4 sm:px-6 md:px-12 lg:pl-20 lg:pr-8 py-8 lg:py-0">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[4.7rem] font-light text-brand-dark leading-tight lg:leading-[1.15]">
                    Recupere sua <span className="font-medium">autoestima</span> e ganhe qualidade de vida. Viva mais!
                </h1>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-[1.7rem] text-brand-dark max-w-3xl leading-relaxed mx-auto lg:mx-0">
                    Nutrição sem restrições severas. Aprenda a emagrecer comendo o que você gosta, com equilíbrio e saúde.
                </p>
            </div>

            <div className="flex-1 relative z-20 w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[85vh] overflow-hidden">
                <Image
                    src="/hero.webp"
                    alt="Nutricionista Gislaine"
                    fill
                    className="object-cover object-top"
                    priority
                />
            </div>
        </section>
    );
}
