import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function AboutPage() {
    return (
        <div className="pb-16">
            {/* Hero */}
            <div className="relative h-[50vh] w-full overflow-hidden mb-16">
                <Image
                    src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop"
                    alt="Atelier de couture"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading text-white tracking-wider">
                        Notre Histoire
                    </h1>
                </div>
            </div>

            <div className="container-custom space-y-24">
                {/* Mission */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold font-heading text-gray-900">Une mode plus lente, plus humaine.</h2>
                        <p className="text-gray-600 leading-relaxed">
                            SYRINA est née d'un constat simple : la fast fashion ne nous correspond plus. Nous voulions créer une marque qui célèbre l'élégance sans compromettre nos valeurs.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Nous avons choisi de travailler exclusivement à la commande. Pas de stocks qui dorment, pas de soldes agressives, pas de gaspillage. Juste le vêtement qu'il vous faut, fabriqué spécialement pour vous.
                        </p>
                    </div>
                    <div className="relative aspect-square md:aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1520006403909-838d6b92c22e?q=80&w=2070&auto=format&fit=crop"
                            alt="Tissus naturels"
                            fill
                            className="object-cover"
                        />
                    </div>
                </section>

                {/* Atelier */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
                    <div className="relative aspect-square md:aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden md:order-2">
                        <Image
                            src="https://images.unsplash.com/photo-1605289982774-9a6fef564df8?q=80&w=1000&auto=format&fit=crop"
                            alt="Mains d'artisans"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="space-y-6 md:order-1">
                        <h2 className="text-3xl font-bold font-heading text-gray-900">L'artisanat tunisien à l'honneur</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Toutes nos pièces sont confectionnées dans un petit atelier familial à Tunis. Nous connaissons chaque couturière par son prénom et nous nous assurons qu'elles travaillent dans les meilleures conditions.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            En choisissant SYRINA, vous soutenez directement l'économie locale et le savoir-faire tunisien.
                        </p>
                    </div>
                </section>

                {/* Timeline */}
                <section className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold font-heading text-gray-900 text-center mb-12">Notre Parcours</h2>
                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-terracotta-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                <svg className="fill-current" xmlns="http://www.w3.org/2000/svg" width="12" height="10">
                                    <path fillRule="nonzero" d="M10.422 1.257 4.655 7.025 2.553 4.923A.916.916 0 0 0 1.257 6.22l2.75 2.75a.916.916 0 0 0 1.296 0l6.415-6.416a.916.916 0 0 0-1.296-1.296Z" />
                                </svg>
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                                <div className="flex items-center justify-between space-x-2 mb-1">
                                    <div className="font-bold text-slate-900">Lancement du projet</div>
                                    <time className="font-caveat font-medium text-terracotta-500">Jan 2025</time>
                                </div>
                                <div className="text-slate-500">L'idée germe : créer une alternative locale à la fast fashion.</div>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-terracotta-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                <svg className="fill-current" xmlns="http://www.w3.org/2000/svg" width="12" height="10">
                                    <path fillRule="nonzero" d="M10.422 1.257 4.655 7.025 2.553 4.923A.916.916 0 0 0 1.257 6.22l2.75 2.75a.916.916 0 0 0 1.296 0l6.415-6.416a.916.916 0 0 0-1.296-1.296Z" />
                                </svg>
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                                <div className="flex items-center justify-between space-x-2 mb-1">
                                    <div className="font-bold text-slate-900">Première Collection</div>
                                    <time className="font-caveat font-medium text-terracotta-500">Mars 2025</time>
                                </div>
                                <div className="text-slate-500">Sortie de la capsule "Racines", 5 pièces essentielles en lin.</div>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                <span className="font-bold text-xs">...</span>
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                                <div className="flex items-center justify-between space-x-2 mb-1">
                                    <div className="font-bold text-slate-900">Le Futur</div>
                                    <time className="font-caveat font-medium text-terracotta-500">2026+</time>
                                </div>
                                <div className="text-slate-500">Expansion de l'atelier et nouvelles collaborations artistiques.</div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
