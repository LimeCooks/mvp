import { Outlet, NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/", enabled: true },
  { label: "Playbook", to: "/playbook", enabled: true },
  { label: "Coach Tools", to: "/coach-tools", enabled: true },
  { label: "Schedule", to: "/schedule", enabled: true },
  { label: "Depth Chart", to: "/depth", enabled: true },
  { label: "Team", to: "/team", enabled: true },
  { label: "Film", to: "/film", enabled: true },
];

const linkBase =
  "group flex items-center gap-3 rounded-xl border px-3 py-2 text-sm font-medium transition";
const linkActive = "bg-[#162640] border-[#2A3F63] text-[#EAF1FF]";
const linkIdle =
  "border-transparent text-[#A9B7D0] hover:bg-[#0F192B] hover:text-[#EAF1FF]";

export function AppShell() {
  return (
    <div className="min-h-screen bg-[#0B1220] text-[#E7EEF9]">
      <div className="mx-auto max-w-6xl px-4 py-5 md:px-6">
        <header className="flex flex-wrap items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl border border-[#223252] bg-[#111B2E]" />
            <div className="leading-tight">
              <div className="text-sm text-[#A9B7D0]">MVP</div>
              <div className="text-lg font-semibold">Coach Hub</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-[#1E3A2D] bg-[#0F1F18] px-3 py-1 text-xs text-[#9FE7C7] md:flex">
              <span className="h-2 w-2 rounded-full bg-[#31C36B]" />
              Staff Online
            </div>
            <div className="rounded-full border border-[#223252] bg-[#111B2E] px-3 py-1 text-xs text-[#A9B7D0]">
              Week 1 Prep
            </div>
          </div>
        </header>

        <div className="flex flex-col gap-4 md:flex-row md:items-start">
          <nav className="md:sticky md:top-6 md:w-56">
            <div className="rounded-2xl border border-[#223252] bg-[#111B2E] p-2">
              <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E7C98]">
                Navigation
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 pt-1 md:flex-col md:gap-1 md:overflow-visible">
                {navItems.map((item) =>
                  item.enabled ? (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        `${linkBase} ${isActive ? linkActive : linkIdle}`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={`h-2 w-2 rounded-full ${
                              isActive ? "bg-[#31C36B]" : "bg-[#2B3A57]"
                            }`}
                          />
                          <span className="whitespace-nowrap">{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  ) : (
                    <div
                      key={item.to}
                      className={`${linkBase} border-[#1A253C] text-[#6E7C98] opacity-70`}
                    >
                      <span className="h-2 w-2 rounded-full bg-[#2B3A57]" />
                      <span className="whitespace-nowrap">{item.label}</span>
                      <span className="ml-auto rounded-full border border-[#223252] px-2 py-0.5 text-[10px] uppercase tracking-wide text-[#6E7C98]">
                        Soon
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </nav>

          <main className="min-w-0 flex-1">
            <div className="rounded-2xl border border-[#223252] bg-[#111B2E] p-4 md:p-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
