import { recentPractice } from "../data/mockDashboard.js";

const RecentPractice = () => {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      {/* Header row: Left title + Right summary */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-white">Recent practice</h2>
        <span className="text-sm text-zinc-400">86% accuracy · +4% this week</span>
      </div>

      {/* Rows separated automatically by divide-y */}
      <div className="mt-4 divide-y divide-zinc-800 ">
        {recentPractice.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-3 text-sm last:pb-0" >
            {/* Left stack */}
            <div>
              <p className="font-medium text-zinc-100">{item.title}</p>
              <p className="text-xs text-zinc-400">{item.date}</p>
            </div>

            {/* Right stack */}
            <div className="text-right">
              <p className="font-semibold text-[#a78bfa]">{item.percent}%</p>
              <p className="text-xs text-zinc-400">{item.score}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentPractice;