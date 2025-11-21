"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";
import { Filter, ChevronDown } from "lucide-react";

function ShopContent() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get("category");
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Simple filter logic (mock)
    const filteredProducts = categoryParam
        ? products.filter(p => p.category.toLowerCase() === categoryParam.toLowerCase())
        : products;

    const categories = ["Robes", "Ensembles", "Tops", "Bas", "Vestes"];
    const colors = ["Terracotta", "Beige", "Olive", "Noir", "Blanc"];
    const sizes = ["XS", "S", "M", "L", "XL"];

    return (
        <div className="container-custom py-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-heading text-gray-900 mb-4 md:mb-0">
                    Collection {categoryParam ? `- ${categoryParam}` : ""}
                </h1>

                <div className="flex items-center space-x-4">
                    <p className="text-sm text-gray-500">{filteredProducts.length} produits</p>
                    <button
                        className="md:hidden flex items-center space-x-2 text-gray-900 font-medium"
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                    >
                        <Filter size={20} />
                        <span>Filtrer</span>
                    </button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters (Desktop) */}
                <aside className={`w-full md:w-64 space-y-8 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center justify-between">
                            Catégories <ChevronDown size={16} />
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="/shop" className={`text-sm ${!categoryParam ? 'font-bold text-terracotta-600' : 'text-gray-600 hover:text-gray-900'}`}>
                                    Tout voir
                                </a>
                            </li>
                            {categories.map(cat => (
                                <li key={cat}>
                                    <a
                                        href={`/shop?category=${cat.toLowerCase()}`}
                                        className={`text-sm ${categoryParam?.toLowerCase() === cat.toLowerCase() ? 'font-bold text-terracotta-600' : 'text-gray-600 hover:text-gray-900'}`}
                                    >
                                        {cat}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center justify-between">
                            Couleurs <ChevronDown size={16} />
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {colors.map(color => (
                                <button key={color} className="w-6 h-6 rounded-full border border-gray-200 bg-gray-100 focus:ring-2 ring-terracotta-500" title={color} />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center justify-between">
                            Tailles <ChevronDown size={16} />
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {sizes.map(size => (
                                <button key={size} className="px-3 py-1 text-xs border border-gray-200 rounded-sm hover:border-gray-900 transition-colors">
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-500">Aucun produit ne correspond à votre recherche.</p>
                            <Button className="mt-4" onClick={() => window.location.href = '/shop'}>
                                Voir tout
                            </Button>
                        </div>
                    )}

                    {/* Load More (Mock) */}
                    {filteredProducts.length > 0 && (
                        <div className="mt-12 text-center">
                            <Button variant="outline">Charger plus</Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="container-custom py-8">Chargement...</div>}>
            <ShopContent />
        </Suspense>
    );
}
