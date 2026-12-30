import { jlptProgress } from "../data/mockDashboard.js";

const JlptProgress = () => {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <h2 className="text-lg font-semibold text-zinc-100">JLPT progress</h2>
      <p className="mt-1 text-sm text-zinc-400">29 of 42 cards studied</p>

      {/* Container spacing each row vertically */}
      <div className="mt-5 space-y-4">
        {/* 2. .map() turns each data object into a JSX row */}
        {jlptProgress.map((item) => {
          const percent = Math.round((item.studied / item.total) * 100);

          // 3. Explicit "return" because we opened { } above for math
          return (
            // 4. Unique "key" on the OUTERMOST element of the returned row
            <div key={item.id} className="flex items-center gap-3 text-sm">
              {/* Fixed-width label so all progress bars start at the exact same line */}
              <span className="w-8 font-medium text-zinc-200">{item.label}</span>

              {/* Bar track (background) + bar fill (dynamic width) */}
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-[#a78bfa]"
                  style={{ width: `${percent}%` }}
                />
              </div>

              {/* Right-aligned fraction */}
              <span className="w-14 text-right text-zinc-400">
                <strong className="font-semibold text-white">{item.studied}</strong> / {item.total}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default JlptProgress;

// this file is just fot the progress i will most probably imporive the  ui of this in the future
