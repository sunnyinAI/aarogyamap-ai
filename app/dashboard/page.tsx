import DashboardStats from "@/components/DashboardStats";

const ALERTS = [
  {
    id: "a-1",
    district: "Kishanganj, Bihar",
    severity: "High",
    issue: "Neonatal emergency referral delay risk",
    updated: "5 min ago",
  },
  {
    id: "a-2",
    district: "Barmer, Rajasthan",
    severity: "High",
    issue: "Dialysis desert remains unresolved",
    updated: "19 min ago",
  },
  {
    id: "a-3",
    district: "Lakhimpur, Assam",
    severity: "Medium",
    issue: "Trauma care transfer SLA breached",
    updated: "47 min ago",
  },
  {
    id: "a-4",
    district: "Varanasi, Uttar Pradesh",
    severity: "Medium",
    issue: "Oxygen inventory records inconsistent",
    updated: "1 hr ago",
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#070b14] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white">AarogyaMap Admin Dashboard</h1>
          <p className="mt-1 text-sm text-slate-400">
            National signal overview, risk monitoring, and recent escalation alerts.
          </p>
        </div>

        <DashboardStats />

        <section className="mt-6 glass overflow-hidden rounded-2xl border border-white/10">
          <div className="border-b border-white/10 px-4 py-3">
            <h2 className="text-sm font-semibold text-white">Recent Alerts</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3">District</th>
                  <th className="px-4 py-3">Severity</th>
                  <th className="px-4 py-3">Issue</th>
                  <th className="px-4 py-3">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {ALERTS.map((alert) => (
                  <tr key={alert.id} className="hover:bg-white/[0.03]">
                    <td className="px-4 py-3 text-slate-200">{alert.district}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          alert.severity === "High"
                            ? "bg-red-500/15 text-red-300"
                            : "bg-amber-500/15 text-amber-300"
                        }`}
                      >
                        {alert.severity}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{alert.issue}</td>
                    <td className="px-4 py-3 text-slate-400">{alert.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
