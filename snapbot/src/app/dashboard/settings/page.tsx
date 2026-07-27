"use client";

import { useState, useEffect } from "react";
import { Save, Brain, Sparkles, AlertCircle } from "lucide-react";

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [config, setConfig] = useState({
    id: "",
    botName: "SnapBot",
    aiEnabled: false,
    aiPrompt: "Tu es un bot Snapchat amical et utile.",
    openaiApiKey: "",
    welcomeMessage: ""
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    const res = await fetch("/api/settings");
    const data = await res.json();
    if (data) setConfig(data);
    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    await fetch("/api/settings", {
      method: "POST",
      body: JSON.stringify(config),
      headers: { "Content-Type": "application/json" }
    });
    setSaving(false);
  }

  if (loading) return <div className="p-8 text-center text-gray-500">Chargement des paramètres...</div>;

  return (
    <div className="max-w-4xl space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold">Paramètres & IA</h1>
        <p className="text-gray-500">Configurez l'intelligence de votre bot.</p>
      </div>

      {/* AI Mode Toggle */}
      <div className={`p-6 rounded-2xl border-2 transition-all ${config.aiEnabled ? 'border-yellow-400 bg-yellow-50' : 'border-gray-200 bg-white'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${config.aiEnabled ? 'bg-yellow-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
              <Brain size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold">Mode Intelligence Artificielle</h2>
              <p className="text-sm text-gray-500">Utiliser GPT pour répondre aux messages non configurés.</p>
            </div>
          </div>
          <button 
            onClick={() => setConfig({...config, aiEnabled: !config.aiEnabled})}
            className={`w-14 h-7 rounded-full relative transition-colors ${config.aiEnabled ? 'bg-yellow-500' : 'bg-gray-300'}`}
          >
            <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${config.aiEnabled ? 'left-8' : 'left-1'}`}></div>
          </button>
        </div>

        {config.aiEnabled && (
          <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="bg-white p-4 rounded-xl border border-yellow-200">
              <div className="flex items-start gap-3 text-sm text-yellow-800">
                <AlertCircle className="shrink-0" size={18} />
                <p>Le mode IA nécessite une clé API OpenAI. Le bot réfléchira avant chaque réponse pour être le plus naturel possible.</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-2">
                Clé API OpenAI
                <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-500 font-normal underline cursor-help">Où trouver ma clé ?</span>
              </label>
              <input 
                type="password" 
                value={config.openaiApiKey}
                onChange={(e) => setConfig({...config, openaiApiKey: e.target.value})}
                placeholder="sk-..."
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Personnalité de l'IA (System Prompt)</label>
              <textarea 
                rows={4}
                value={config.aiPrompt}
                onChange={(e) => setConfig({...config, aiPrompt: e.target.value})}
                placeholder="Ex: Tu es un bot expert en gaming, tu parles de manière cool avec des emojis..."
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none text-sm"
              ></textarea>
              <p className="text-xs text-gray-400 mt-2 italic flex items-center gap-1">
                <Sparkles size={12} />
                Conseil : Plus votre description est précise, plus le bot sera crédible.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* General Settings */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6">
        <h2 className="text-xl font-bold border-b pb-4">Configuration Générale</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Nom du Bot</label>
            <input 
              type="text" 
              value={config.botName}
              onChange={(e) => setConfig({...config, botName: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Message d'accueil</label>
            <input 
              type="text" 
              value={config.welcomeMessage}
              onChange={(e) => setConfig({...config, welcomeMessage: e.target.value})}
              placeholder="Bienvenue dans le groupe !"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          disabled={saving}
          className="bg-black text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-all disabled:opacity-50"
        >
          <Save size={20} />
          {saving ? "Enregistrement..." : "Enregistrer les paramètres"}
        </button>
      </div>
    </div>
  );
}
