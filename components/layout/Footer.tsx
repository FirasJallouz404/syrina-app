import Link from "next/link";
import { Instagram, Facebook, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-900 text-beige-100 pt-16 pb-8">
            <div className="container-custom grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                {/* Brand Column */}
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="text-2xl font-bold tracking-widest font-heading text-terracotta-500 mb-4 block">
                        SYRINA
                    </Link>
                    <p className="text-sm text-gray-400 mb-6">
                        Mode éthique et responsable, fabriquée à la commande en Tunisie.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-gray-400 hover:text-terracotta-500 transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-terracotta-500 transition-colors">
                            <Facebook size={20} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-terracotta-500 transition-colors">
                            <Phone size={20} />
                        </a>
                    </div>
                </div>

                {/* Links Column 1 */}
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Boutique</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="/shop" className="hover:text-terracotta-500">Nouveautés</Link></li>
                        <li><Link href="/shop?category=robes" className="hover:text-terracotta-500">Robes</Link></li>
                        <li><Link href="/shop?category=ensembles" className="hover:text-terracotta-500">Ensembles</Link></li>
                        <li><Link href="/shop?category=tops" className="hover:text-terracotta-500">Tops</Link></li>
                    </ul>
                </div>

                {/* Links Column 2 */}
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Aide</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="/faq" className="hover:text-terracotta-500">FAQ</Link></li>
                        <li><Link href="/delivery" className="hover:text-terracotta-500">Livraison</Link></li>
                        <li><Link href="/returns" className="hover:text-terracotta-500">Retours</Link></li>
                        <li><Link href="/contact" className="hover:text-terracotta-500">Contact</Link></li>
                    </ul>
                </div>

                {/* Newsletter Column */}
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Restez informé</h3>
                    <p className="text-sm text-gray-400 mb-4">
                        Inscrivez-vous pour recevoir nos dernières nouveautés.
                    </p>
                    <form className="flex flex-col space-y-2">
                        <input
                            type="email"
                            placeholder="Votre email"
                            className="bg-gray-800 border border-gray-700 text-white px-4 py-2 text-sm focus:outline-none focus:border-terracotta-500"
                        />
                        <button
                            type="submit"
                            className="bg-terracotta-500 text-white px-4 py-2 text-sm font-medium hover:bg-terracotta-600 transition-colors"
                        >
                            S'inscrire
                        </button>
                    </form>
                </div>
            </div>

            <div className="container-custom border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p>&copy; {new Date().getFullYear()} SYRINA. Tous droits réservés.</p>
                <div className="flex space-x-4 mt-4 md:mt-0">
                    <Link href="/privacy" className="hover:text-gray-300">Confidentialité</Link>
                    <Link href="/terms" className="hover:text-gray-300">CGV</Link>
                </div>
            </div>
        </footer>
    );
}
