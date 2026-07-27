import { db } from "@/db";
import { commands, logs } from "@/db/schema";
import { count, desc } from "drizzle-orm";
import { MessageCircle, Terminal, Users, AlertCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [commandsCount] = await db.select({ value: count() }).from(commands);
  const [logsCount] = await db.select({ value: count() }).from(logs);
  const recentLogs = await db.select().from(logs).orderBy(desc(logs.timestamp)).limit(5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Tableau de Bord</h1>
        <p className="text-gray-500">Gérez votre bot Snapchat et surveillez son activité.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Commandes" 
          value={commandsCount.value.toString()} 
          icon={<Terminal className="text-blue-500" />} 
          description="Commandes actives"
        />
        <StatCard 
          title="Messages" 
          value={logsCount.value.toString()} 
          icon={<MessageCircle className="text-green-500" />} 
          description="Total traités"
        />
        <StatCard 
          title="Membres" 
          value="--" 
          icon={<Users className="text-purple-500" />} 
          description="Dans le groupe"
        />
        <StatCard 
          title="Alertes" 
          value="0" 
          icon={<AlertCircle className="text-red-500" />} 
          description="Nécessite attention"
        />
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Activité Récente</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                <th className="py-3 px-4 text-sm font-medium text-gray-500">Utilisateur</th>
                <th className="py-3 px-4 text-sm font-medium text-gray-500">Message</th>
                <th className="py-3 px-4 text-sm font-medium text-gray-500">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.map((log) => (
                <tr key={log.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-3 px-4 text-sm">{log.timestamp.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm font-medium">{log.sender}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{log.message}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {log.actionTaken}
                    </span>
                  </td>
                </tr>
              ))}
              {recentLogs.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-400">Aucune activité enregistrée.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, description }: { title: string, value: string, icon: React.ReactNode, description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        {icon}
      </div>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-gray-400 mt-1">{description}</p>
    </div>
  );
}
