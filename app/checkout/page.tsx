"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";

export default function CheckoutPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="container-custom py-24 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold font-heading text-gray-900 mb-4">Commande Confirmée !</h1>
                <p className="text-gray-600 max-w-md mx-auto mb-8">
                    Merci pour votre commande. Nous allons commencer la fabrication de votre pièce dès maintenant. Vous recevrez un appel de confirmation sous 24h.
                </p>
                <Link href="/">
                    <Button>Retour à l'accueil</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container-custom py-12">
            <h1 className="text-3xl font-bold font-heading text-gray-900 mb-8 text-center">Finaliser la commande</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
                {/* Form */}
                <div>
                    <h2 className="text-xl font-bold mb-6">Vos coordonnées</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="firstName" className="text-sm font-medium text-gray-700">Prénom</label>
                                <input required type="text" id="firstName" className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-terracotta-500" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Nom</label>
                                <input required type="text" id="lastName" className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-terracotta-500" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="phone" className="text-sm font-medium text-gray-700">Téléphone</label>
                            <input required type="tel" id="phone" placeholder="+216" className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-terracotta-500" />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="address" className="text-sm font-medium text-gray-700">Adresse</label>
                            <input required type="text" id="address" className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-terracotta-500" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="city" className="text-sm font-medium text-gray-700">Ville</label>
                                <input required type="text" id="city" className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-terracotta-500" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="zip" className="text-sm font-medium text-gray-700">Code Postal</label>
                                <input required type="text" id="zip" className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-terracotta-500" />
                            </div>
                        </div>

                        <div className="pt-6">
                            <h2 className="text-xl font-bold mb-4">Paiement</h2>
                            <div className="p-4 border border-terracotta-500 bg-terracotta-50 rounded-sm flex items-center">
                                <input type="radio" checked readOnly className="w-4 h-4 text-terracotta-600 mr-3" />
                                <span className="font-medium text-gray-900">Paiement à la livraison (COD)</span>
                            </div>
                        </div>

                        <Button type="submit" fullWidth size="lg" className="mt-6">
                            Confirmer la commande
                        </Button>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="bg-beige-50 p-6 rounded-sm h-fit">
                    <h2 className="text-xl font-bold mb-6">Récapitulatif</h2>
                    <div className="space-y-4 mb-6 border-b border-gray-200 pb-6">
                        <div className="flex gap-4">
                            <div className="w-16 h-20 bg-gray-200 shrink-0 relative">
                                {/* Placeholder for image since we don't have access to item data here easily without context */}
                                <div className="absolute inset-0 bg-gray-300" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">Robe Lin Terracotta</h4>
                                <p className="text-sm text-gray-500">Taille: M</p>
                                <p className="text-sm font-medium">119 TND</p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Sous-total</span>
                            <span>119 TND</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Livraison</span>
                            <span>7 TND</span>
                        </div>
                        <div className="border-t border-gray-300 pt-4 flex justify-between font-bold text-lg text-gray-900">
                            <span>Total</span>
                            <span>126 TND</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
