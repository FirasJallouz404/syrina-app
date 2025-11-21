import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Trash2 } from "lucide-react";

export default function CartPage() {
    // Mock Cart Data
    const cartItems = [
        {
            id: "1",
            name: "Robe Lin Terracotta",
            price: 119,
            size: "M",
            color: "Terracotta",
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop",
            quantity: 1,
        }
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = 7; // 7 TND shipping
    const total = subtotal + shipping;

    return (
        <div className="container-custom py-12">
            <h1 className="text-3xl font-bold font-heading text-gray-900 mb-8">Votre Panier</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4 p-4 bg-white border border-beige-200 rounded-sm">
                            <div className="relative w-24 h-32 bg-gray-100 shrink-0">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                                        <p className="font-medium text-gray-900">{item.price} TND</p>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">Taille: {item.size} | Couleur: {item.color}</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center border border-gray-200 rounded-sm">
                                        <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">-</button>
                                        <span className="px-3 py-1 text-sm font-medium text-gray-900">{item.quantity}</span>
                                        <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">+</button>
                                    </div>
                                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-beige-100 p-6 rounded-sm sticky top-24">
                        <h2 className="text-xl font-bold font-heading text-gray-900 mb-6">Récapitulatif</h2>
                        <div className="space-y-4 mb-6 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Sous-total</span>
                                <span>{subtotal} TND</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Livraison</span>
                                <span>{shipping} TND</span>
                            </div>
                            <div className="border-t border-gray-300 pt-4 flex justify-between font-bold text-lg text-gray-900">
                                <span>Total</span>
                                <span>{total} TND</span>
                            </div>
                        </div>
                        <Link href="/checkout">
                            <Button fullWidth size="lg">Commander</Button>
                        </Link>
                        <p className="text-xs text-gray-500 mt-4 text-center">
                            Paiement à la livraison disponible.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
