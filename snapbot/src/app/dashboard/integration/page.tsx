import { Terminal, ShieldAlert, Code, Globe, MessageCircle, Zap } from "lucide-react";

export default function IntegrationPage() {
  return (
    <div className="max-w-4xl space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mise en place sur Snapchat</h1>
        <p className="text-gray-500 mt-2">
          Snapchat n'autorise pas officiellement les bots de groupe via une API publique. Voici les méthodes pour connecter votre SnapBot Pro à un vrai groupe.
        </p>
      </div>

      {/* Warning */}
      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl">
        <div className="flex gap-3">
          <ShieldAlert className="text-amber-600 shrink-0" />
          <div>
            <h3 className="font-bold text-amber-800">Attention : Risque de bannissement</h3>
            <p className="text-sm text-amber-700">
              L'automatisation d'un compte Snapchat personnel peut violer les Conditions d'Utilisation de Snapchat. 
              Il est fortement conseillé d'utiliser un compte de test secondaire.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border-2 border-blue-200 p-6 rounded-2xl mb-8">
        <h2 className="text-xl font-bold text-blue-800 flex items-center gap-2 mb-2">
          <Globe size={24} />
          Hébergement et Disponibilité
        </h2>
        <p className="text-blue-700 mb-4 text-sm">
          Le site que vous utilisez actuellement est un <strong>aperçu temporaire</strong>. Si vous fermez cette page ou si vous ne l'utilisez plus pendant un certain temps, le bot s'arrêtera.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="bg-white p-4 rounded-xl border border-blue-100 flex-1">
            <h4 className="font-bold text-sm mb-1 text-blue-900">Pour un bot 24h/24 :</h4>
            <p className="text-xs text-blue-600">Vous devrez "déployer" cette application sur un service comme <strong>Vercel</strong> ou <strong>Railway</strong>. Cela permettra à votre URL d'être permanente.</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-blue-100 flex-1">
            <h4 className="font-bold text-sm mb-1 text-blue-900">Interaction avec le groupe :</h4>
            <p className="text-xs text-blue-600">Le bot répondra à <strong>tous les membres</strong> du groupe automatiquement, car le script lit tous les messages qui s'affichent à l'écran, pas seulement les vôtres.</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-2xl p-8 shadow-2xl text-white">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-green-500 rounded-xl text-white">
            <MessageCircle size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-bold">Méthode Tampermonkey (SANS Node.js)</h3>
            <p className="text-gray-400">Utilisez votre navigateur sans rien installer de complexe sur votre PC.</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-300 mb-8">
          <p><strong>1.</strong> Installez l'extension <strong>Tampermonkey</strong> (ou Violentmonkey) sur Chrome ou Firefox.</p>
          <p><strong>2.</strong> Créez un nouveau script et collez le code suivant :</p>
        </div>

        <div className="relative group mb-8">
          <pre className="bg-black/50 p-6 rounded-xl font-mono text-sm text-gray-300 overflow-x-auto border border-white/10 max-h-[400px]">
{`// ==UserScript==
// @name         SnapBot Bridge
// @match        https://web.snapchat.com/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function() {
    // URL de votre API de bot
    const API_URL = location.origin + '/api/chat';
    let lastText = '';

    setInterval(() => {
        const messages = document.querySelectorAll('[data-testid="chat-message-text"]');
        if (messages.length === 0) return;
        
        const lastMsg = messages[messages.length - 1].innerText;

        if (lastMsg && lastMsg !== lastText) {
            lastText = lastMsg;
            console.log("SnapBot: Nouveau message détecté ->", lastMsg);

            GM_xmlhttpRequest({
                method: "POST",
                url: API_URL,
                headers: { "Content-Type": "application/json" },
                data: JSON.stringify({ message: lastMsg, sender: 'SnapUser' }),
                onload: function(res) {
                    const data = JSON.parse(res.responseText);
                    if (data.response) {
                        const input = document.querySelector('[role="textbox"]');
                        if (input) {
                            input.focus();
                            document.execCommand('insertText', false, data.response);
                            setTimeout(() => {
                                const enterEvent = new KeyboardEvent('keydown', {
                                    key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true
                                });
                                input.dispatchEvent(enterEvent);
                            }, 500);
                        }
                    }
                }
            });
        }
    }, 3000);
})();`}
          </pre>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-500 rounded-xl text-white">
              <Zap size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Méthode MacroDroid (Android)</h3>
              <p className="text-gray-400">Totalement mobile et sans ordinateur.</p>
            </div>
          </div>
          <div className="space-y-4 text-gray-300">
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-bold text-yellow-500 mb-2">Configuration :</h4>
              <ol className="list-decimal ml-6 space-y-2 text-sm">
                <li>Installez <strong>MacroDroid</strong> sur le Play Store.</li>
                <li><strong>Déclencheur :</strong> Notification reçue (Appli: Snapchat).</li>
                <li><strong>Action 1 :</strong> Requête HTTP POST vers votre URL API : <code className="text-yellow-500">/api/chat</code></li>
                <li><strong>Action 2 :</strong> Utiliser la variable de réponse pour "Répondre à la notification".</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 opacity-50">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Terminal size={24} />
            Option Avancée (Node.js)
          </h3>
          <p className="text-sm">Pour les utilisateurs ayant Node.js, un script Playwright est aussi disponible dans les fichiers du projet.</p>
        </div>
      </div>
    </div>
  );
}
