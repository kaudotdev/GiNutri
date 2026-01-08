export default function About() {
    return (
        <section id="sobre" className="w-full bg-white pt-8 md:pt-10 scroll-mt-16">
            <div className="px-4 sm:px-6 md:px-12 lg:px-24">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[4rem] font-normal text-brand-green-darker text-center -mb-1 md:-mb-2">
                    Quem sou eu?
                </h2>
                <p className="text-center text-brand-gray-darker mb-6 md:mb-8 leading-tight text-sm sm:text-base md:text-[1.2rem]">
                    Gislaine Mendes de Souza <br />CRN9 28559
                </p>

                <div>
                    <div className="flex-1 space-y- text-brand-gray-darker leading-relaxed">
                        <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
                            <p className="lg:max-w-1/2 text-brand-green-darker text-sm sm:text-base md:text-lg lg:text-[1.6rem] text-justify leading-relaxed">
                                Olá! Eu sou Gislaine, nutricionista e educadora física, dedicada a ajudar mulheres a retomarem o controle da própria saúde com clareza, equilíbrio, leveza e estratégia.
                                <span className="font-semibold"> Sem terrorismo nutricional, sem dietas milagrosas e principalmente, sem culpa!</span>
                            </p>
                            <div className="hidden lg:block h-48 lg:h-auto w-full bg-brand-gray-light rounded-3xl lg:rounded-l-[3rem] lg:rounded-r-none overflow-hidden">
                                 
                            </div>
                        </div>

                        <p className="text-brand-green-darker text-sm sm:text-base md:text-lg lg:text-[1.6rem] mt-6 md:mt-8 text-justify leading-relaxed">
                            Minha trajetória começou muito antes da formação acadêmica: vivi, na prática, desafios que muitas mulheres enfrentam hoje: frustração com dietas que não funcionam, efeito sanfona, insegurança com o corpo, dificuldade de manter rotina e a sensação de estar sempre recomeçando.
                        </p>

                        <div className="flex flex-col-reverse lg:flex-row gap-4 md:gap-6 mt-8 md:mt-12 justify-center">
                            <div className="hidden lg:block h-48 lg:h-auto w-full bg-brand-gray-light rounded-3xl lg:rounded-r-[3rem] lg:rounded-l-none overflow-hidden">
                                 
                            </div>
                            <p className="lg:max-w-1/2 text-brand-green-darker text-sm sm:text-base md:text-lg lg:text-[1.6rem] text-justify leading-relaxed">
                                Essas experiências moldaram meu olhar profissional: entendi que nutrição não é apenas sobre alimentação, mas sobre comportamento, saúde emocional, rotina e respeito ao corpo.
                            </p>
                        </div>

                        <p className="text-brand-green-darker text-sm sm:text-base md:text-lg lg:text-[1.6rem] mt-6 md:mt-8 text-justify leading-relaxed">
                            Ao longo da minha atuação, construí uma abordagem que une ciência, clareza e aplicabilidade. Explico cada orientação de forma objetiva e simples, porque acredito que resultado de verdade nasce de compreensão, autonomia e consistência.
                        </p>

                        <div
                            className="w-full lg:max-w-[60%] mx-auto flex flex-col gap-4 md:gap-6 justify-center shadow-brand-green-darker shadow-[0_1rem_1.2rem_-0.5rem]/100 py-6 md:py-10 px-4 sm:px-6 md:px-10 rounded-2xl sm:rounded-3xl md:rounded-[4rem] mt-8 md:mt-12 border-[1.5px] border-transparent"
                            style={{
                                background:
                                    "linear-gradient(var(--color-brand-white-muted), var(--color-brand-white-muted)) padding-box, linear-gradient(90deg, #192F20 0%, transparent 40%, transparent 60%, #192F20 100%) border-box",
                            }}
                        >
                            <h3 className="font-medium text-brand-dark text-center text-xl sm:text-2xl md:text-[2.5rem]">
                                Trabalho com:
                            </h3>
                            <div className="mt-2 mb-4 flex flex-col sm:flex-row text-sm sm:text-base md:text-lg lg:text-[1.8rem] gap-4 sm:gap-8 md:gap-20 justify-center text-brand-green-darker px-4">
                                <ul className="list-disc space-y-1 sm:space-y-2 pl-4 sm:pl-0">
                                    <li>Nutrição Clínica</li>
                                    <li>Nutrição Estética</li>
                                    <li>Nutrição Comportamental</li>
                                    <li>Nutrição Esportiva</li>
                                </ul>
                                <ul className="list-disc space-y-1 sm:space-y-2 pl-4 sm:pl-0">
                                    <li>Reeducação alimentar</li>
                                    <li>Planejamento Nutricional<br className="hidden lg:inline" /> para empresas</li>
                                    <li>Terapia nutrição familiar</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center max-w-3xl mx-auto text-brand-dark font-medium text-sm sm:text-base md:text-lg lg:text-[1.6rem] leading-relaxed lg:leading-[1.6rem] mt-12 md:mt-18 mb-6 md:mb-8">
                    <p>
                        Se você busca transformar sua relação com a alimentação e construir um caminho mais leve com o seu corpo, estarei ao seu lado para tornar essa mudança possível e sustentável.
                    </p>
                </div>
            </div>
            <div className="w-full h-[3px] bg-linear-to-r from-[#16261B] from-15% via-[#2F533A]/0 to-[#16261B] to-85%"></div>
        </section>
    );
}
