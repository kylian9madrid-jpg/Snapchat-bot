import React from 'react';
import Link from 'next/link';
import { Bot, Terminal, Activity, Settings, MessageSquare, Globe, Rocket } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-yellow-500">
            <Bot size={28} />
            <span>SnapBot Pro</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Activity size={20} />
            Dashboard
          </Link>
          <Link href="/dashboard/commands" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Terminal size={20} />
            Commandes
          </Link>
          <Link href="/dashboard/logs" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Activity size={20} />
            Logs Activité
          </Link>
          <Link href="/dashboard/simulator" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <MessageSquare size={20} />
            Simulateur
          </Link>
          <Link href="/dashboard/integration" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Globe size={20} />
            Intégration Snap
          </Link>
          <Link href="/dashboard/deploy" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Rocket size={20} />
            Déploiement Vercel
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings size={20} />
            Paramètres
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  );
}
