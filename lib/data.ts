export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
    tags?: string[];
}

export const products: Product[] = [
    {
        id: "1",
        name: "Robe Lin Terracotta",
        price: 119,
        category: "Robes",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop",
        description: "Robe midi en lin naturel, coupe fluide et respirante. Idéale pour l'été tunisien.",
        tags: ["Best-seller", "Nouveau"],
    },
    {
        id: "2",
        name: "Ensemble Pantalon Beige",
        price: 189,
        category: "Ensembles",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
        description: "Ensemble coordonné pantalon large et top minimaliste. Confort et élégance.",
        tags: ["Tendance"],
    },
    {
        id: "3",
        name: "Top Asymétrique Olive",
        price: 69,
        category: "Tops",
        image: "https://images.unsplash.com/photo-1551163943-3f6a29e39bb7?q=80&w=1000&auto=format&fit=crop",
        description: "Top en coton bio avec coupe asymétrique moderne. Parfait avec un jean ou une jupe.",
    },
    {
        id: "4",
        name: "Jupe Midi Noire",
        price: 89,
        category: "Bas",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1000&auto=format&fit=crop",
        description: "Jupe intemporelle coupe droite, fente latérale. Un basique indispensable.",
    },
    {
        id: "5",
        name: "Kimono Artisanal",
        price: 149,
        category: "Vestes",
        image: "https://images.unsplash.com/photo-1605763240004-7e93b172d754?q=80&w=1000&auto=format&fit=crop",
        description: "Kimono léger inspiré des motifs traditionnels, revisité avec une coupe moderne.",
        tags: ["Édition Limitée"],
    },
    {
        id: "6",
        name: "Pantalon Large Lin",
        price: 99,
        category: "Bas",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop",
        description: "Pantalon palazzo taille haute, ultra confortable et chic.",
    },
];
