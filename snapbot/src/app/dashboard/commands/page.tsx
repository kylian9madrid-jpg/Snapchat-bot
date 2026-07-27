"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, Check, X } from "lucide-react";

interface Command {
  id: string;
  trigger: string;
  response: string;
  isActive: boolean;
}

export default function CommandsPage() {
  const [commands, setCommands] = useState<Command[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTrigger, setNewTrigger] = useState("");
  const [newResponse, setNewResponse] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCommands();
  }, []);

  async function fetchCommands() {
    try {
      const res = await fetch("/api/commands");
      const data = await res.json();
      setCommands(data);
    } catch (error) {
      console.error("Failed to fetch commands", error);
    } finally {
      setLoading(false);
    }
  }

  async function addCommand() {
    if (!newTrigger || !newResponse) return;
    
    const res = await fetch("/api/commands", {
      method: "POST",
      body: JSON.stringify({ trigger: newTrigger, response: newResponse }),
      headers: { "Content-Type": "application/json" },
    });
    
    if (res.ok) {
      setNewTrigger("");
      setNewResponse("");
      setIsAdding(false);
      fetchCommands();
    }
  }

  async function deleteCommand(id: string) {
    const res = await fetch(`/api/commands?id=${id}`, { method: "DELETE" });
    if (res.ok) fetchCommands();
  }

  async function toggleStatus(id: string, currentStatus: boolean) {
    const res = await fetch(`/api/commands`, {
      method: "PATCH",
      body: JSON.stringify({ id, isActive: !currentStatus }),
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) fetchCommands();
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Gestion des Commandes</h1>
          <p className="text-gray-500">Configurez les réponses automatiques du bot.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors"
        >
          <Plus size={20} />
          Nouvelle Commande
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl border border-yellow-200 shadow-md animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-lg font-semibold mb-4">Ajouter une commande</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Déclencheur (ex: !aide)</label>
              <input 
                type="text" 
                value={newTrigger}
                onChange={(e) => setNewTrigger(e.target.value)}
                placeholder="!bonjour"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Réponse du bot</label>
              <input 
                type="text" 
                value={newResponse}
                onChange={(e) => setNewResponse(e.target.value)}
                placeholder="Salut ! Comment puis-je t'aider ?"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-3">
            <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-gray-600 hover:text-gray-800">Annuler</button>
            <button 
              onClick={addCommand}
              className="bg-black text-white px-6 py-2 rounded-lg font-medium"
            >
              Enregistrer
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-4 px-6 text-sm font-semibold text-gray-600">Déclencheur</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-600">Réponse</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-600">Statut</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {commands.map((cmd) => (
              <tr key={cmd.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6 font-mono text-yellow-600">{cmd.trigger}</td>
                <td className="py-4 px-6 text-gray-700">{cmd.response}</td>
                <td className="py-4 px-6">
                  <button 
                    onClick={() => toggleStatus(cmd.id, cmd.isActive)}
                    className={`px-3 py-1 rounded-full text-xs font-bold ${cmd.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
                  >
                    {cmd.isActive ? "ACTIF" : "INACTIF"}
                  </button>
                </td>
                <td className="py-4 px-6 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteCommand(cmd.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && commands.length === 0 && (
              <tr>
                <td colSpan={4} className="py-12 text-center text-gray-400">
                  <p>Aucune commande configurée.</p>
                  <p className="text-sm">Cliquez sur "Nouvelle Commande" pour commencer.</p>
                </td>
              </tr>
            )}
            {loading && (
              <tr>
                <td colSpan={4} className="py-12 text-center text-gray-400 animate-pulse">Chargement...</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
