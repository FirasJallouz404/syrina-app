"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: "Accueil", href: "/" },
        { name: "Collection", href: "/shop" },
        { name: "Notre Histoire", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-beige-50/80 backdrop-blur-md border-b border-beige-200">
            <div className="container-custom flex items-center justify-between h-16">
                {/* Mobile Menu Button */}
                <button
                    className="p-2 -ml-2 text-gray-900 md:hidden"
                    onClick={toggleMenu}
                    aria-label="Menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-widest font-heading text-terracotta-600">
                    SYRINA
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-900 hover:text-terracotta-600 transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Cart Icon */}
                <div className="flex items-center">
                    <Link href="/cart" className="relative p-2 text-gray-900 hover:text-terracotta-600 transition-colors">
                        <ShoppingBag size={24} />
                        <span className="absolute top-0 right-0 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-terracotta-500 rounded-full">
                            0
                        </span>
                    </Link>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-40 top-16 bg-beige-50 md:hidden animate-in slide-in-from-top-5 fade-in-20">
                    <div className="flex flex-col p-4 space-y-4 h-[calc(100vh-4rem)]">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-gray-900 py-2 border-b border-beige-200"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="mt-auto pb-8">
                            <Button fullWidth onClick={() => setIsOpen(false)}>
                                Voir le panier
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
