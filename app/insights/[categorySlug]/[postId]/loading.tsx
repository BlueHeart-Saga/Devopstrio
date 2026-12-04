import React from "react";

export default function InsightsPostLoading() {
  return (
    <main className="min-h-screen bg-black text-white pt-28 pb-16 relative">
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-[radial-gradient(circle_at_center,rgba(206,36,83,0.04),transparent_70%)] pointer-events-none" />

      <section className="py-16">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">
          <div className="h-5 w-36 rounded-md bg-zinc-900 animate-pulse mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4 mb-8 pb-8 border-b border-zinc-900/60">
                <div className="h-10 md:h-14 w-11/12 rounded-xl bg-zinc-900 animate-pulse" />
                <div className="h-10 md:h-14 w-3/4 rounded-xl bg-zinc-900 animate-pulse" />
                <div className="h-5 w-64 rounded-md bg-zinc-900/80 animate-pulse mt-4" />
              </div>

              <div className="h-64 md:h-[450px] w-full rounded-3xl bg-zinc-950 border border-zinc-900 animate-pulse" />

              <div className="space-y-4">
                <div className="h-5 w-full rounded bg-zinc-900/70 animate-pulse" />
                <div className="h-5 w-5/6 rounded bg-zinc-900/70 animate-pulse" />
                <div className="h-5 w-4/5 rounded bg-zinc-900/70 animate-pulse" />
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-10 pl-0 lg:pl-10 lg:border-l border-zinc-900/60">
              <div className="space-y-4">
                <div className="h-5 w-24 rounded bg-zinc-900 animate-pulse" />
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-900 animate-pulse" />
                  <div className="w-10 h-10 rounded-full bg-zinc-900 animate-pulse" />
                  <div className="w-10 h-10 rounded-full bg-zinc-900 animate-pulse" />
                  <div className="w-10 h-10 rounded-full bg-zinc-900 animate-pulse" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
