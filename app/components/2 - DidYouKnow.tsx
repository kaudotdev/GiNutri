'use client'
import Carousel from "./c - Carousel";

export default function DidYouKnow() {
    return (
        <section className="w-full bg-brand-green-darker pt-8 md:pt-10 pb-6 px-4 sm:px-6 md:px-12 text-white overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col justify-start">
                <div>
                    <div className="text-center">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[6rem] font-medium -mb-1 md:-mb-2">Você sabia?</h2>
                        <p className="text-base sm:text-lg md:text-xl lg:text-[1.8rem] text-brand-gray-light leading-snug md:leading-[1.8rem] font-light">
                            Libertando você de crenças que <span className="hidden sm:inline"><br /></span> atrapalham sua saúde.
                        </p>
                    </div>
                    <div className="-mt-2 align-start">
                        <Carousel />
                    </div>
                </div>
            </div>
        </section>
    );
}
