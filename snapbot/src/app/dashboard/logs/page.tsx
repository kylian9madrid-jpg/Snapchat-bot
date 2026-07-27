import { db } from "@/db";
import { logs } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function LogsPage() {
  const allLogs = await db.select().from(logs).orderBy(desc(logs.timestamp));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Logs d'Activité</h1>
        <p className="text-gray-500">Historique complet des interactions du bot.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="py-4 px-6 text-sm font-semibold text-gray-600">Horodatage</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-600">Expéditeur</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-600">Message Entrant</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-600">Action Effectuée</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {allLogs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6 text-sm text-gray-500">
                  {new Date(log.timestamp).toLocaleString()}
                </td>
                <td className="py-4 px-6 font-medium text-gray-700">{log.sender}</td>
                <td className="py-4 px-6 text-gray-600 italic">"{log.message}"</td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    log.actionTaken?.startsWith('Réponse') 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-gray-100 text-gray-500'
                  }`}>
                    {log.actionTaken}
                  </span>
                </td>
              </tr>
            ))}
            {allLogs.length === 0 && (
              <tr>
                <td colSpan={4} className="py-12 text-center text-gray-400">
                  Aucun log disponible. Testez le simulateur pour générer de l'activité.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
