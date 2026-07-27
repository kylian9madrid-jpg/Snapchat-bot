import Link from 'next/link';
import { Bot, Zap, Shield, MessageSquare, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <header className="container mx-auto px-6 py-16 text-center">
        <div className="inline-block p-3 bg-yellow-100 rounded-2xl text-yellow-600 mb-6">
          <Bot size={48} />
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          SnapBot <span className="text-yellow-500">Pro</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          La solution ultime pour automatiser et gérer vos groupes Snapchat. 
          Configurez des réponses automatiques, surveillez l'activité et animez votre communauté.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            href="/dashboard" 
            className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
          >
            Accéder au Dashboard
            <ArrowRight size={20} />
          </Link>
          <button className="bg-gray-100 text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all">
            Voir la documentation
          </button>
        </div>
      </header>

      {/* Features */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={<Zap className="text-yellow-500" />}
              title="Réponses Ultra-Rapides"
              description="Configurez des déclencheurs personnalisés pour répondre instantanément aux membres de votre groupe."
            />
            <FeatureCard 
              icon={<Shield className="text-blue-500" />}
              title="Modération Intelligente"
              description="Protégez votre groupe contre le spam et les contenus inappropriés automatiquement."
            />
            <FeatureCard 
              icon={<MessageSquare className="text-green-500" />}
              title="Statistiques Détaillées"
              description="Analysez l'engagement de votre groupe avec des rapports d'activité en temps réel."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12">
        <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
          <p>© 2026 SnapBot Pro. Développé pour l'automatisation Snapchat.</p>
          <p className="mt-2 italic">Note: Cette application est un outil de gestion et nécessite une intégration tierce pour se connecter à l'API Snapchat.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
