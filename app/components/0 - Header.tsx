'use client';

import Link from "next/link";
import Image from "next/image";
import { Menu, MessageCircle, X, Users } from "lucide-react";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <header className="w-full py-3 px-4 sm:px-6 md:px-12 flex justify-between items-center bg-brand-white-off sticky top-0 z-50 shadow-sm">
            <div className="flex flex-row items-center gap-2 md:gap-6">
                <Image
                    src="/Logo-Gi-tipografia.webp"
                    alt="Icones"
                    width={200}
                    height={100}
                    className="object-contain w-[120px] sm:w-[150px] md:w-[200px]"
                    priority
                />
                <Image
                    src="/Logo-Gi-icones.webp"
                    alt="Gislaine Mendes - Nutrição e Saúde"
                    width={150}
                    height={100}
                    className="object-contain hidden md:block"
                    priority
                />
            </div>

            <nav className="hidden md:flex gap-8 text-brand-dark font-medium">
                <Link href="#sobre" className="hover:text-brand-green-light transition-colors">Sobre mim</Link>
                <Link href="#metodologia" className="hover:text-brand-green-light transition-colors">Metodologia</Link>
                <Link href="#duvidas" className="hover:text-brand-green-light transition-colors">Dúvidas</Link>
            </nav>

            <div className="hidden md:flex items-center bg-brand-green-dark rounded-full p-1 shadow-sm">
                <Link
                    href="https://chat.whatsapp.com/GyYsv46QDZLKVNgao2TpAn?mode=hqrt3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-l-full text-white hover:bg-brand-green-light transition-colors flex items-center gap-2 font-medium border-r border-white/20"
                >
                    <Users size={18} />
                    <span>Entre no grupo</span>
                </Link>
                <Link
                    href="https://wa.me/553299174359"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-r-full text-white hover:bg-brand-green-light transition-colors flex items-center gap-2 font-medium"
                >
                    <span>Falar no Whatsapp</span>
                    <FaWhatsapp size={18} />
                </Link>
            </div>

            <button className="md:hidden text-brand-dark z-50" onClick={toggleMenu}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {isMenuOpen && (
                <div className="fixed inset-0 bg-brand-white-off z-40 flex flex-col items-center justify-center space-y-8 md:hidden">
                    <nav className="flex flex-col items-center gap-6 text-xl text-brand-dark font-medium">
                        <Link href="#sobre" onClick={toggleMenu} className="hover:text-brand-green-light transition-colors">Sobre mim</Link>
                        <Link href="#metodologia" onClick={toggleMenu} className="hover:text-brand-green-light transition-colors">Metodologia</Link>
                        <Link href="#duvidas" onClick={toggleMenu} className="hover:text-brand-green-light transition-colors">Dúvidas</Link>
                    </nav>
                    <Link
                        href="https://wa.me/553299174359"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={toggleMenu}
                        className="bg-brand-green-dark text-white px-8 py-3 rounded-full hover:bg-brand-green-light transition-colors font-medium flex items-center gap-2"
                    >
                        <span>Falar no Whatsapp</span>
                        <MessageCircle size={18} />
                    </Link>
                </div>
            )}
        </header>
    );
}
