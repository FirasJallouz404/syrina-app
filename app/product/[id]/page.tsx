"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Clock, Truck, Ruler, MessageCircle } from "lucide-react";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const product = products.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);

    const sizes = ["XS", "S", "M", "L", "XL"];
    const colors = ["Terracotta", "Beige", "Olive", "Noir"];

    return (
        <div className="container-custom py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image Gallery (Mock) */}
                <div className="space-y-4">
                    <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden rounded-sm">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="relative aspect-[3/4] bg-gray-100 cursor-pointer hover:opacity-80 transition-opacity">
                                <Image
                                    src={product.image}
                                    alt={`${product.name} view ${i}`}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col">
                    <div className="mb-2">
                        <span className="text-sm text-gray-500 uppercase tracking-wider">{product.category}</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
                        {product.name}
                    </h1>
                    <p className="text-2xl font-medium text-gray-900 mb-6">{product.price} TND</p>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                        {product.description} Confectionnée avec soin dans notre atelier partenaire à Tunis, cette pièce incarne l'alliance parfaite entre confort et élégance. Tissu de haute qualité, finitions soignées.
                    </p>

                    {/* Selectors */}
                    <div className="space-y-6 mb-8">
                        {/* Color */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-3">Couleur</h3>
                            <div className="flex space-x-3">
                                {colors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${selectedColor === color ? "border-gray-900 ring-1 ring-gray-900 ring-offset-2" : "border-transparent"
                                            }`}
                                        title={color}
                                    >
                                        <span className={`w-6 h-6 rounded-full bg-gray-200 block`} style={{ backgroundColor: color === 'Noir' ? '#000' : color === 'Blanc' ? '#fff' : color === 'Terracotta' ? '#C66C49' : color === 'Olive' ? '#5F6F52' : '#F4F1EA' }} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Size */}
                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="text-sm font-bold text-gray-900">Taille</h3>
                                <button className="text-xs text-gray-500 underline flex items-center hover:text-terracotta-600">
                                    <Ruler size={14} className="mr-1" /> Guide des tailles
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`h-10 w-12 flex items-center justify-center text-sm font-medium border transition-all ${selectedSize === size
                                                ? "border-gray-900 bg-gray-900 text-white"
                                                : "border-gray-200 text-gray-900 hover:border-gray-900"
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4 mb-8">
                        <Button size="lg" fullWidth className="h-14 text-lg" disabled={!selectedSize}>
                            {selectedSize ? "Ajouter au panier" : "Sélectionnez une taille"}
                        </Button>
                        <a
                            href={`https://wa.me/21600000000?text=Bonjour, je suis intéressé(e) par ${product.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block"
                        >
                            <Button variant="outline" size="lg" fullWidth className="flex items-center justify-center gap-2">
                                <MessageCircle size={20} />
                                Commander via WhatsApp
                            </Button>
                        </a>
                    </div>

                    {/* Info Cards */}
                    <div className="grid grid-cols-1 gap-4 text-sm">
                        <div className="flex items-start p-4 bg-beige-100 rounded-sm">
                            <Clock className="w-5 h-5 text-terracotta-500 mr-3 mt-0.5" />
                            <div>
                                <h4 className="font-bold text-gray-900">Fabrication à la commande</h4>
                                <p className="text-gray-600">Votre pièce sera confectionnée spécialement pour vous en 15 jours.</p>
                            </div>
                        </div>
                        <div className="flex items-start p-4 bg-beige-100 rounded-sm">
                            <Truck className="w-5 h-5 text-terracotta-500 mr-3 mt-0.5" />
                            <div>
                                <h4 className="font-bold text-gray-900">Livraison & Paiement</h4>
                                <p className="text-gray-600">Livraison sur toute la Tunisie. Paiement à la livraison (COD).</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
