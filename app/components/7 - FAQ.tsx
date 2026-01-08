import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
    return (
        <section id="duvidas" className="w-full bg-brand-white-off py-10 md:py-16 px-4 sm:px-6 md:px-12 scroll-mt-16">
            <div className="max-w-4xl mx-auto px-0 sm:px-4 md:px-10">
                <h2 className="max-w-full text-2xl sm:text-3xl md:text-4xl lg:text-[4rem] font-medium text-brand-dark text-center mb-8 md:mb-12">
                    Dúvidas frequentes
                </h2>

                <Accordion type="single" collapsible className="w-full border-t border-brand-gray-light">
                    <AccordionItem value="item-1" className="border-b last:border-b border-brand-gray-light px-0">
                        <AccordionTrigger className="text-left text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] font-medium text-brand-dark hover:no-underline py-4 md:py-6">
                            Em quanto tempo vou ver resultados?
                        </AccordionTrigger>
                        <AccordionContent className="text-brand-gray-darker text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] pb-4 md:pb-6">
                            Os resultados dependem do nosso trabalho conjunto. Quando o processo está sendo seguido corretamente, as mudanças começam a ser visíveis a partir da <strong>segunda semana</strong>.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2" className="border-b last:border-b border-brand-gray-light px-0">
                        <AccordionTrigger className="text-left text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] font-medium text-brand-dark hover:no-underline py-4 md:py-6">
                            Por que eu emagreço e depois engordo tudo de novo (Efeito Sanfona)?
                        </AccordionTrigger>
                        <AccordionContent className="text-brand-gray-darker text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] pb-4 md:pb-6">
                            Dietas muito restritivas fazem o organismo entender que está passando por um período de escassez. Quando a pessoa volta a comer normalmente, o corpo "se protege" armazenando gordura, o que causa o famoso efeito sanfona.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3" className="border-b last:border-b border-brand-gray-light px-0">
                        <AccordionTrigger className="text-left text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] font-medium text-brand-dark hover:no-underline py-4 md:py-6">
                            É obrigatório fazer exercícios físicos para emagrecer?
                        </AccordionTrigger>
                        <AccordionContent className="text-brand-gray-darker text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] pb-4 md:pb-6">
                            Não é obrigatório, mas a combinação de alimentação estratégica com exercícios acelera o processo e melhora seus resultados gerais.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-4" className="border-b last:border-b border-brand-gray-light px-0">
                        <AccordionTrigger className="text-left text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] font-medium text-brand-dark hover:no-underline py-4 md:py-6">
                            Meu metabolismo é lento. Ainda assim consigo perder peso?
                        </AccordionTrigger>
                        <AccordionContent className="text-brand-gray-darker text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] pb-4 md:pb-6">
                            Sim! Mesmo com metabolismo lento, é totalmente possível emagrecer. A perda de peso está diretamente ligada ao <strong>balanço energético</strong> — consumir menos calorias do que se gasta.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-5" className="border-b last:border-b border-brand-gray-light px-0">
                        <AccordionTrigger className="text-left text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] font-medium text-brand-dark hover:no-underline py-4 md:py-6">
                            O que é o efeito platô e o que fazer se eu parar de emagrecer?
                        </AccordionTrigger>
                        <AccordionContent className="text-brand-gray-darker text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] pb-4 md:pb-6">
                            O efeito platô é uma fase de estagnação do peso, mesmo mantendo dieta e treino. Quando isso acontece, ajustamos sua alimentação e estratégias para que o corpo volte a responder.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-6" className="border-b last:border-b border-brand-gray-light px-0">
                        <AccordionTrigger className="text-left text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] font-medium text-brand-dark hover:no-underline py-4 md:py-6">
                            O nutricionista só atende quem quer emagrecer?
                        </AccordionTrigger>
                        <AccordionContent className="text-brand-gray-darker text-sm sm:text-base md:text-[1.2rem] lg:text-[1.4rem] pb-4 md:pb-6">
                            Não! O atendimento abrange diversas áreas como reeducação alimentar, hipertrofia, tratamento de doenças crônicas e melhora da qualidade de vida, sempre respeitando sua individualidade.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </section>
    );
}
