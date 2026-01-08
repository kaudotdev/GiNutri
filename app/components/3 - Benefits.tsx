import { IoMdCheckboxOutline } from "react-icons/io";

export default function Benefits() {
    return (
        <section className="w-full bg-brand-beige">
            <div className="py-8 md:py-10 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto flex flex-col items-center gap-8 md:gap-12">
                <h2 className="py-4 px-6 sm:py-6 sm:px-10 md:py-8 md:px-15 rounded-[2rem] sm:rounded-[3rem] md:rounded-[4rem] bg-brand-green-darker text-xl sm:text-2xl md:text-3xl lg:text-[3rem] font-normal text-brand-beige leading-tight md:leading-12 text-center">
                    O que eu ganho fazendo <br className="hidden sm:inline" />
                    acompanhamento nutricional?
                </h2>
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 mb-8 w-full">
                    <div className="flex-1 lg:flex-[3] text-base sm:text-lg md:text-xl lg:text-[2rem]">
                        <h3 className="font-medium text-xl sm:text-2xl md:text-3xl lg:text-[3.2rem] mb-4 md:mb-6 leading-tight lg:leading-[3.2rem] text-brand-green-darker">
                            Resultados de verdade e sem efeitos colaterais!
                        </h3>
                        <ul className="leading-relaxed md:leading-10 ml-0 sm:ml-4 md:ml-10 text-brand-green-darker flex flex-col gap-2 sm:gap-[0.7rem]">
                            <li className="flex items-start gap-2 sm:gap-3">
                                <IoMdCheckboxOutline size={24} className="text-brand-green-darker shrink-0 mt-1 sm:w-8 sm:h-8" />
                                <span>Saúde</span>
                            </li>
                            <li className="flex items-start gap-2 sm:gap-3">
                                <IoMdCheckboxOutline size={24} className="text-brand-green-darker shrink-0 mt-1 sm:w-8 sm:h-8" />
                                <span>Alto desempenho esportivo</span>
                            </li>
                            <li className="flex items-start gap-2 sm:gap-3">
                                <IoMdCheckboxOutline size={24} className="text-brand-green-darker shrink-0 mt-1 sm:w-8 sm:h-8" />
                                <span>Perda de peso</span>
                            </li>
                            <li className="flex items-start gap-2 sm:gap-3">
                                <IoMdCheckboxOutline size={24} className="text-brand-green-darker shrink-0 mt-1 sm:w-8 sm:h-8" />
                                <span>Rejuvenescer de 10 a 20 anos</span>
                            </li>
                            <li className="flex items-start gap-2 sm:gap-3">
                                <IoMdCheckboxOutline size={24} className="text-brand-green-darker shrink-0 mt-1 sm:w-8 sm:h-8" />
                                <span>Autoestima</span>
                            </li>
                            <li className="flex items-start gap-2 sm:gap-3">
                                <IoMdCheckboxOutline size={24} className="text-brand-green-darker shrink-0 mt-1 sm:w-8 sm:h-8" />
                                <span>Vitalidade e qualidade de vida</span>
                            </li>
                        </ul>
                    </div>

                    <div className="hidden lg:block flex-[2] h-64 lg:h-auto w-full bg-brand-gray-light rounded-3xl">
                         
                    </div>
                </div>
            </div>
            <div className="w-full h-[3px] bg-linear-to-r from-[#16261B] from-15% via-[#2F533A]/0 to-[#16261B] to-85%"></div>
        </section>
    );
}
