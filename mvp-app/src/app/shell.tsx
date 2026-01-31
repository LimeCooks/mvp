import { Outlet, NavLink } from "react-router-dom";

const linkBase =
  "px-3 py-2 rounded-lg text-sm transition border border-transparent";
const linkActive = "bg-[#182642] border-[#223252] text-[#E7EEF9]";
const linkIdle = "text-[#A9B7D0] hover:bg-[#111B2E] hover:text-[#E7EEF9]";

export function AppShell() {
  return (
    <div className="min-h-screen bg-[#0B1220] text-[#E7EEF9]">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <header className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-[#111B2E] border border-[#223252]" />
            <div className="leading-tight">
              <div className="text-sm text-[#A9B7D0]">MVP</div>
              <div className="text-lg font-semibold">Coach Hub</div>
            </div>
          </div>
          <div className="text-xs px-2 py-1 rounded-full bg-[#111B2E] border border-[#223252] text-[#A9B7D0]">
            Online
          </div>
        </header>

        <div className="grid grid-cols-12 gap-4">
          <nav className="col-span-12 md:col-span-3 lg:col-span-2">
            <div className="rounded-2xl border border-[#223252] bg-[#111B2E] p-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `${linkBase} block ${isActive ? linkActive : linkIdle}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/playbook"
                className={({ isActive }) =>
                  `${linkBase} mt-1 block ${isActive ? linkActive : linkIdle}`
                }
              >
                Playbook
              </NavLink>
            </div>
          </nav>

          <main className="col-span-12 md:col-span-9 lg:col-span-10">
            <div className="rounded-2xl border border-[#223252] bg-[#111B2E] p-4">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
