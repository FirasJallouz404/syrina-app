import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/data";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/product/${product.id}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {product.tags && product.tags.length > 0 && (
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {product.tags.map((tag) => (
                            <span key={tag} className="bg-white/90 backdrop-blur-sm text-xs font-bold px-2 py-1 uppercase tracking-wider text-gray-900">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
            <div className="space-y-1">
                <h3 className="text-base font-medium text-gray-900 group-hover:text-terracotta-600 transition-colors">
                    {product.name}
                </h3>
                <p className="text-sm text-gray-500">{product.category}</p>
                <p className="text-base font-bold text-gray-900">{product.price} TND</p>
            </div>
        </Link>
    );
}
