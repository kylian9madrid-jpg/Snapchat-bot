import { Rocket, Database, ShieldCheck, Globe } from "lucide-react";

export default function DeployPage() {
  return (
    <div className="max-w-4xl space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Déployer sur Vercel (24h/24)</h1>
        <p className="text-gray-500 mt-2">
          Suivez ces étapes pour rendre votre bot permanent et accessible même quand vous fermez votre ordinateur.
        </p>
      </div>

      <div className="grid gap-6">
        {/* Step 1: GitHub */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4 text-gray-900">
            <Globe size={24} />
            <h2 className="text-xl font-bold">1. Mettre le code sur GitHub</h2>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Vercel a besoin de lire votre code depuis un dépôt GitHub. 
          </p>
          <div className="bg-gray-50 p-4 rounded-xl font-mono text-xs text-gray-700 space-y-2">
            <p>git init</p>
            <p>git add .</p>
            <p>git commit -m "Initial commit"</p>
            <p>git remote add origin https://github.com/votre-nom/snapbot.git</p>
            <p>git push -u origin main</p>
          </div>
        </div>

        {/* Step 2: Database */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4 text-blue-600">
            <Database size={24} />
            <h2 className="text-xl font-bold">2. Créer une base de données Cloud</h2>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Vercel ne peut pas utiliser la base de données locale. Vous devez en créer une gratuite :
          </p>
          <ul className="list-disc ml-6 space-y-2 text-sm text-gray-600">
            <li>Allez sur <strong>Neon.tech</strong> ou utilisez <strong>Vercel Postgres</strong>.</li>
            <li>Créez un nouveau projet et copiez l'URL de connexion (<code>DATABASE_URL</code>).</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4 text-yellow-500">
            <Rocket size={24} />
            <h2 className="text-xl font-bold">3. Déployer sur Vercel</h2>
          </div>
          <ol className="list-decimal ml-6 space-y-4 text-sm text-gray-600">
            <li>Connectez-vous sur <strong>vercel.com</strong> et cliquez sur "Add New" {"->"} "Project".</li>
            <li>Importez votre dépôt GitHub créé à l'étape 1.</li>
            <li>
              <strong>Important :</strong> Dans la section "Environment Variables", ajoutez :
              <div className="mt-2 space-y-2">
                <div className="flex gap-2">
                  <code className="bg-gray-100 px-2 py-1 rounded font-bold">DATABASE_URL</code>
                  <span>= (Votre URL Neon.tech)</span>
                </div>
                <div className="flex gap-2">
                  <code className="bg-gray-100 px-2 py-1 rounded font-bold">OPENAI_API_KEY</code>
                  <span>= (Votre clé OpenAI)</span>
                </div>
              </div>
            </li>
            <li>Cliquez sur <strong>Deploy</strong>.</li>
          </ol>
        </div>

        {/* Step 4: Finalize */}
        <div className="bg-green-50 border border-green-200 p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-2 text-green-800">
            <ShieldCheck size={24} />
            <h2 className="text-lg font-bold">4. Mise à jour du pont</h2>
          </div>
          <p className="text-green-700 text-sm">
            Une fois déployé, Vercel vous donnera une URL (ex: <code>https://mon-snapbot.vercel.app</code>). 
            N'oubliez pas de mettre à jour cette URL dans votre script <strong>Tampermonkey</strong> ou <strong>bridge.mjs</strong> pour que les messages soient envoyés au bon endroit !
          </p>
        </div>
      </div>
    </div>
  );
}
