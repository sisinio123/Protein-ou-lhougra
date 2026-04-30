import { motion, useScroll, useTransform } from 'motion/react';
import { ShoppingCart, Facebook, Instagram, Phone, Info, ShieldCheck, Zap, BicepsFlexed, MapPin, ChevronRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { useState } from 'react';

// Reusable UI Components
const Button = ({ children, variant = 'primary', className = '', ...props }: any) => {
  const baseClass = "skew-btn px-8 py-4 font-display uppercase tracking-widest text-lg transition-colors flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-brand-red text-white hover:bg-red-700",
    outline: "border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white",
    white: "bg-white text-brand-black hover:bg-gray-200"
  };
  return (
    <button className={`${baseClass} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
      <span className="skew-btn-content flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};

const SectionHeading = ({ children, align = 'center', subtitle }: any) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    {subtitle && <h3 className="text-brand-red font-display uppercase tracking-widest text-xl mb-2">{subtitle}</h3>}
    <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.85]">{children}</h2>
  </div>
);

export default function App() {
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="bg-brand-black min-h-screen text-white font-sans selection:bg-brand-red selection:text-white">
      {/* Sticky Quick Order WhatsApp Button */}
      <a 
        href="https://wa.me/213000000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all flex items-center justify-center animate-bounce group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 bg-brand-gray text-white px-4 py-2 font-display uppercase tracking-widest text-sm rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Commande Rapide
        </span>
      </a>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-brand-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-display text-3xl uppercase tracking-tighter">
            Protein <span className="text-brand-red">Ou Lhougra</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-semibold uppercase tracking-wider text-sm">
            <a href="#products" className="hover:text-brand-red transition-colors">Produits</a>
            <a href="#about" className="hover:text-brand-red transition-colors">La Marque</a>
            <a href="#faq" className="hover:text-brand-red transition-colors">FAQ</a>
            <Button className="h-10 px-6 py-0 text-sm">Acheter</Button>
          </div>
          <div className="md:hidden">
            <ShoppingCart className="text-white" />
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative h-[90vh] flex items-center overflow-hidden pt-20">
        <motion.div style={{ y: yHero }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop" 
            alt="Aggressive Gym Workout" 
            className="w-full h-full object-cover object-top opacity-60"
          />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-brand-red font-display text-2xl uppercase tracking-[0.2em] mb-4">Zero Excuses. Makash L'kdeb.</h2>
              <h1 className="font-display text-7xl md:text-[9rem] uppercase leading-[0.85] mb-8 text-outline hover:text-white transition-colors duration-500">
                Domine <br/>La Salle
              </h1>
              <p className="text-gray-300 text-xl md:text-2xl mb-10 max-w-xl font-light">
                Des vrais suppléments pour des vrais résultats. Laisse les excuses aux faibles, khouya.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" className="py-5 text-xl">
                  Commencer la Transformation
                </Button>
                <Button variant="outline" className="py-5 text-xl">
                  Voir nos Produits
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF BAR */}
      <div className="border-y border-white/10 bg-brand-gray py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            <div>
              <div className="font-display text-4xl text-brand-red">10K+</div>
              <div className="text-sm uppercase tracking-wider text-gray-400 mt-1">Hommes Transformés</div>
            </div>
            <div>
              <div className="font-display text-4xl text-brand-red">100%</div>
              <div className="text-sm uppercase tracking-wider text-gray-400 mt-1">Qualité Garantie</div>
            </div>
            <div>
              <div className="font-display text-4xl text-brand-red">48H</div>
              <div className="text-sm uppercase tracking-wider text-gray-400 mt-1">Livraison (Algérie)</div>
            </div>
            <div>
              <div className="font-display text-4xl text-brand-red">4.9/5</div>
              <div className="text-sm uppercase tracking-wider text-gray-400 mt-1">Avis Clients</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. PROBLEM -> SOLUTION */}
      <section className="py-32 relative overflow-hidden" id="about">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <SectionHeading align="left" subtitle="La Réalité">
                Marre d'être <br/><span className="text-brand-red">Invisible ?</span>
              </SectionHeading>
              
              <div className="space-y-6 text-xl text-gray-300 font-light">
                <p>Tu t'entraînes dur, mais tu restes bloqué. Le marché est plein de suppléments fake qui te volent ton argent et ton temps.</p>
                <p>Tu veux le respect ? Ça ne pardonne pas. Il faut de la vraie nutrition, de la discipline, et du matos qui marche.</p>
                <div className="bg-brand-gray p-6 border-l-4 border-brand-red text-white font-medium italic">
                  "Protein ou Lhougra. On ne vend pas du rêve. On vend les briques pour construire ta carrure."
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 bg-brand-red/20 blur-3xl rounded-full" />
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" 
                alt="Muscular guy back"
                className="relative z-10 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute bottom-10 left-[-20px] bg-brand-black border border-brand-red p-6 z-20 skew-btn shadow-2xl">
                <div className="skew-btn-content font-display text-4xl uppercase">
                  Respect <br/><span className="text-brand-red">Gagné.</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT HIGHLIGHTS */}
      <section className="py-32 bg-brand-gray" id="products">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="L'Armurerie">
            Choisis tes <span className="text-brand-red">Armes</span>
          </SectionHeading>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Whey Protein",
                benefit: "Construction Musculaire Pure",
                target: "Pour sécher ou construire du muscle sec.",
                price: "8500 DZD",
                icon: <BicepsFlexed size={40} className="text-brand-red mb-4" />
              },
              {
                name: "Mass Gainer",
                benefit: "Prise de Masse Brutale",
                target: "Pour les skinny guys qui n'arrivent pas à grossir.",
                price: "6000 DZD",
                icon: <ShieldCheck size={40} className="text-brand-red mb-4" />
              },
              {
                name: "Creatine Monohydrate",
                benefit: "Force Explosive",
                target: "Pour pousser plus lourd et paraître plus plein.",
                price: "4500 DZD",
                icon: <Zap size={40} className="text-brand-red mb-4" />
              },
              {
                name: "Pre-Workout Nuclear",
                benefit: "Energie & Focus Démoniaque",
                target: "Pour détruire ta séance, même fatigué.",
                price: "5000 DZD",
                icon: <Zap size={40} className="text-brand-red mb-4" />
              }
            ].map((prod, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-brand-black border border-white/5 p-8 hover:border-brand-red group transition-colors flex flex-col h-full"
              >
                {prod.icon}
                <h4 className="font-display text-2xl uppercase tracking-wider mb-2">{prod.name}</h4>
                <p className="text-brand-red font-bold text-sm uppercase tracking-widest mb-4">{prod.benefit}</p>
                <p className="text-gray-400 text-sm mb-8 flex-grow">{prod.target}</p>
                <div className="text-xl font-display mb-6">{prod.price}</div>
                <Button className="w-full text-sm py-3" variant="outline">
                  Ajouter <ShoppingCart size={16} />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Pas de blabla">
            Comment ça <span className="text-brand-red">Marche</span>
          </SectionHeading>

          <div className="grid md:grid-cols-3 gap-12 text-center mt-20">
            <div className="relative">
              <div className="text-[10rem] font-display text-white/5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">1</div>
              <div className="w-20 h-20 bg-brand-gray border border-brand-red rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
                <ShoppingCart size={32} className="text-brand-red" />
              </div>
              <h4 className="font-display text-2xl uppercase mb-4">Commande Simple</h4>
              <p className="text-gray-400">Choisis sur le site ou envoie un message WhatsApp. Pas de prise de tête.</p>
            </div>
            <div className="relative">
              <div className="text-[10rem] font-display text-white/5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">2</div>
              <div className="w-20 h-20 bg-brand-gray border border-brand-red rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
                <MapPin size={32} className="text-brand-red" />
              </div>
              <h4 className="font-display text-2xl uppercase mb-4">Livraison Express</h4>
              <p className="text-gray-400">Arrive chez toi en 24-48h partout en Algérie. Paiement à la livraison.</p>
            </div>
            <div className="relative">
              <div className="text-[10rem] font-display text-white/5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">3</div>
              <div className="w-20 h-20 bg-brand-gray border border-brand-red rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
                <BicepsFlexed size={32} className="text-brand-red" />
              </div>
              <h4 className="font-display text-2xl uppercase mb-4">Transformation</h4>
              <p className="text-gray-400">Déchire tes vêtements avec tes nouveaux muscles et gagne le respect.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-32 bg-brand-gray relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-red/5 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionHeading subtitle="Ils ont pris le pouvoir">
            Le Clan des <span className="text-brand-red">Forts</span>
          </SectionHeading>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "J'étais grave skinny. Avec le Mass Gainer et 4 mois de salle, j'ai pris 8 kilos. Khouya, même ma posture a changé.",
                author: "Amine T.",
                role: "Alger",
                before: "62 kg",
                after: "70 kg"
              },
              {
                text: "Leur pré-workout c'est de la dynamique. Je m'entraîne après le boulot, je suis dechiqueté mais quand je le prends, je casse la salle.",
                author: "Driss K.",
                role: "Oran",
                before: "Fatigué",
                after: "Machine"
              },
              {
                text: "Fini de gaspiller mon argent sur des fakes à El Hamiz. Qualité top, ça se sent sur la récupération direct.",
                author: "Samir B.",
                role: "Constantine",
                before: "Stagnation",
                after: "Progression"
              }
            ].map((t, idx) => (
              <div key={idx} className="bg-brand-black p-8 border-l border-brand-red/30 relative">
                <div className="absolute top-4 right-4 text-brand-red opacity-20">
                  <svg width="40" height="40" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/></svg>
                </div>
                <p className="text-lg text-gray-300 font-light italic mb-8 relative z-10">"{t.text}"</p>
                
                <div className="flex justify-between items-end border-t border-white/10 pt-4">
                  <div>
                    <div className="font-display uppercase text-xl">{t.author}</div>
                    <div className="text-xs text-brand-red uppercase tracking-widest">{t.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 line-through">{t.before}</div>
                    <div className="font-bold text-white">{t.after}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-32" id="faq">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading subtitle="Les questions">
            Foire aux <span className="text-brand-red">Questions</span>
          </SectionHeading>

          <div className="space-y-4">
            {[
              {
                q: "Est-ce que vos produits sont authentiques ?",
                a: "100% oirginal. Nous vérifions nos fournisseurs et refusons tout intermédiaire douteux. Pas de fake chez nous, notre réputation est en jeu."
              },
              {
                q: "Combien de temps pour la livraison ?",
                a: "À Alger et environs : 24h. Reste des wilayas : 48h à 72h via Yalidine Express. Tu paies à la réception (Yalidine)."
              },
              {
                q: "Est-ce dangereux pour la santé ?",
                a: "La whey et la créatine sont les suppléments les plus étudiés au monde. C'est simplement de la nourriture en poudre de haute qualité pour faciliter ton apport protéique."
              },
              {
                q: "Je ne sais pas quel produit choisir, vous m'aidez ?",
                a: "Oui ! Envoie-nous un message sur WhatsApp. Dis-nous ton poids et ton objectif, on te conseille gratuitement sans te forcer."
              }
            ].map((faq, idx) => (
              <details key={idx} className="group bg-brand-gray border border-white/10 rounded cursor-pointer open:border-brand-red transition-colors">
                <summary className="p-6 font-display uppercase text-xl list-none flex justify-between items-center group-open:text-brand-red">
                  {faq.q}
                  <ChevronRight size={24} className="group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-gray-400 font-light text-lg">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="py-40 relative">
        <div className="absolute inset-0 bg-brand-red" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 Mix-blend-multiply" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-display text-6xl md:text-8xl uppercase leading-[0.9] mb-8 text-black">
            L'Heure des Choix. <br/><span className="text-white">Nوض T'entrena.</span>
          </h2>
          <p className="text-2xl text-black font-semibold mb-12">
            Le temps passe de toute façon. Dans 6 mois, soit tu seras fier de toi, soit tu auras les mêmes excuses. Aya bougi !
          </p>
          <Button variant="white" className="mx-auto py-5 text-2xl w-full sm:w-auto">
            Acheter Maintenant
          </Button>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-brand-black border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="font-display text-4xl uppercase tracking-tighter mb-4">
              Protein <span className="text-brand-red">Ou Lhougra</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm mb-6">
              La marque des Loups. Nutrition sportive premium pour athlètes sérieux en Algérie.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex justify-center items-center hover:border-brand-red hover:text-brand-red transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex justify-center items-center hover:border-brand-red hover:text-brand-red transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display uppercase text-xl mb-6">Liens Rapides</h4>
            <ul className="space-y-3 text-sm text-gray-400 uppercase tracking-wider">
              <li><a href="#" className="hover:text-brand-red">Accueil</a></li>
              <li><a href="#products" className="hover:text-brand-red">Boutique</a></li>
              <li><a href="#about" className="hover:text-brand-red">Notre Histoire</a></li>
              <li><a href="#faq" className="hover:text-brand-red">Aide (FAQ)</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display uppercase text-xl mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-red shrink-0 mt-1" />
                <span>Alger centre, rue Abdelkrim Mokhtar (Local Store)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brand-red shrink-0" />
                <span>+213 550 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Info size={16} className="text-brand-red shrink-0" />
                <span>contact@proteinoulhougra.dz</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest gap-4">
          <div>&copy; 2026 PROTEIN OU LHOUGRA. ZERO EXCUSES.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Mentions Légales</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
