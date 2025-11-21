import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Scissors, Clock, Leaf } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/lib/data";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
          alt="SYRINA Collection"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold font-heading tracking-wider mb-4 animate-in slide-in-from-bottom-5 fade-in duration-700">
            SYRINA
          </h1>
          <p className="text-lg md:text-xl font-light mb-8 max-w-lg animate-in slide-in-from-bottom-5 fade-in duration-700 delay-150">
            L'élégance sur mesure, fabriquée avec passion en Tunisie.
          </p>
          <div className="animate-in slide-in-from-bottom-5 fade-in duration-700 delay-300">
            <Link href="/shop">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-beige-100 border-none">
                Découvrir la collection
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-heading text-gray-900 mb-4">Comment ça marche ?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une production raisonnée pour une mode plus durable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Clock className="w-10 h-10 text-terracotta-500" />,
              title: "Tu commandes",
              desc: "Choisis ta pièce préférée. Pas de stock, tout est fait pour toi."
            },
            {
              icon: <Scissors className="w-10 h-10 text-terracotta-500" />,
              title: "On fabrique",
              desc: "Nos artisans confectionnent ta pièce avec soin dans notre atelier à Tunis."
            },
            {
              icon: <Leaf className="w-10 h-10 text-terracotta-500" />,
              title: "Tu reçois",
              desc: "Livraison chez toi en 15 jours. Une attente qui vaut le coup."
            }
          ].map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm border border-beige-200">
              <div className="mb-4 p-3 bg-beige-100 rounded-full">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container-custom">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold font-heading text-gray-900 mb-2">Nos pièces phares</h2>
            <p className="text-gray-600">Les favoris de la saison.</p>
          </div>
          <Link href="/shop" className="hidden md:flex items-center text-terracotta-600 hover:text-terracotta-700 font-medium">
            Tout voir <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/shop">
            <Button variant="outline" fullWidth>Voir toute la collection</Button>
          </Link>
        </div>
      </section>

      {/* Why SYRINA */}
      <section className="bg-olive-600 text-white py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] hidden md:block">
              <Image
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
                alt="Atelier de couture"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold font-heading">Pourquoi SYRINA ?</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-2 text-beige-200">Qualité Artisanale</h3>
                  <p className="text-gray-200">Chaque vêtement est coupé et cousu main par des artisans expérimentés, garantissant des finitions impeccables.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-beige-200">Pas de Surproduction</h3>
                  <p className="text-gray-200">Nous ne produisons que ce qui est commandé. Zéro stock invendu, zéro gaspillage textile.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-beige-200">Transparence Totale</h3>
                  <p className="text-gray-200">Nous partageons tout : de l'origine de nos tissus au coût de fabrication. Une mode honnête.</p>
                </div>
              </div>
              <Link href="/about">
                <Button className="bg-beige-100 text-olive-600 hover:bg-white mt-4">
                  Notre histoire
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
