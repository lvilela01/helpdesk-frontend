import { Outlet, NavLink } from "react-router";
import logoSvg from "../assets/Logo_IconDark.svg";
import list from "../assets/icons/clipboard-list.svg";
import add from "../assets/icons/plus.svg";
import users from "../assets/icons/users.svg";
import clients from "../assets/icons/briefcase-business.svg";
import services from "../assets/icons/wrench.svg";

type Role = "client" | "coach" | "admin" | "superadmin";

const menuByRole = {
  client: [
    { label: "Meus chamados", to: "/clientTickets", icon: list },
    { label: "Criar chamado", to: "/clientTickets/new", icon: add },
  ],
  coach: [{ label: "Meus chamados", to: "/tickets", icon: list }],
  admin: [
    { label: "Chamados", to: "/tickets", icon: list },
    { label: "Técnicos", to: "/coachs", icon: users },
    { label: "Clientes", to: "/clients", icon: clients },
    { label: "Serviços", to: "/services", icon: services },
  ],
  superadmin: [],
} satisfies Record<Role, { label: string; to: string, icon?: string }[]>;

export function AppLayout() {
  const role: Role = "client";

  return (
    <div className="h-screen bg-gray-100 flex overflow-hidden pt-3">
      <aside className="flex h-full w-50 shrink-0 flex-col">
        <header className="flex items-center gap-3 border-b-2 border-gray-200  py-6 px-5">
          <img src={logoSvg} alt="" className="h-11 w-11" />
          <div className="flex flex-col">
            <h1 className="text-gray-600 text-xl leading-[1.4] font-bold">
              HelpDesk
            </h1>
            <p className="text-blue-light text-xxs font-bold uppercase">
              CLIENTE
            </p>
          </div>
        </header>

        <nav className="flex flex-1 flex-col items-center text-gray-400 py-5 px-4 gap-1">
          {menuByRole[role].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/clientTickets"}
              className={({ isActive }) =>
                `h-11 w-full flex items-center rounded-md gap-3 p-3 text-sm ${
                  isActive
                    ? "bg-blue-dark text-white"
                    : "text-gray-400 hover:bg-gray-200"
                }`
              }
            >
              <img
                src={item.icon}
                alt=""
                aria-hidden="true"
                className="size-5 brightness-0 invert"
              />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <footer className="mt-auto text-gray-600 flex gap-3 items-center py-5 px-4 border-t-2 border-gray-200">
          <div
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-base text-sm text-gray-600"
          >
            UC
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm text-gray-600">Usuário Cliente</p>
            <p className="truncate text-xs text-gray-400">user@email.com</p>
          </div>
        </footer>
      </aside>

      <div className="bg-gray-600 min-w-0 flex-1 overflow-y-auto rounded-tl-[20px]">
        <main className="pt-13 pb-12 px-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
