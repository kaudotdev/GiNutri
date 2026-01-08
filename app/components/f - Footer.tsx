import { Instagram, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="w-full bg-brand-white-off py-6 md:py-8 px-4 sm:px-6 md:px-12 border-t border-brand-gray-light">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
                <div className="order-1 md:order-none">
                    <Image 
                        src="/Logo Gi.PNG" 
                        alt="Logo" 
                        width={100} 
                        height={100} 
                        className="w-24 sm:w-28 md:w-32 h-auto" 
                    />
                </div>

                <div className="text-xs sm:text-sm text-brand-gray-darker text-center order-3 md:order-none">
                    © {new Date().getFullYear()} Ginutri. Todos os direitos reservados.
                </div>

                <div className="flex gap-4 text-brand-dark order-2 md:order-none">
                    <Link 
                        href="https://www.instagram.com/gislaine.mendesnutri.fitness" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-brand-green-light transition-colors p-2"
                    >
                        <Instagram size={20} />
                    </Link>
                    <Link 
                        href="https://wa.me/553299174359" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-brand-green-light transition-colors p-2"
                    >
                        <FaWhatsapp size={20} />
                    </Link>
                    <Link 
                        href="https://chat.whatsapp.com/GyYsv46QDZLKVNgao2TpAn?mode=hqrt3" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-brand-green-light transition-colors p-2"
                    >
                        <Users size={20} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
