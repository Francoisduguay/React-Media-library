import { cn } from "cn";
import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigation } from "react-router";
import { UserMenu, useAuthStore } from "@/features/auth";
import { LoanCount } from "@/features/loans";
import { ThemeToggle } from "@/features/theme";
import { Spinner } from "@/shared/ui/Spinner";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn("hover:underline", isActive && "font-semibold underline");

export function RootLayout() {
  const isLoading = useNavigation().state === "loading";
  const user = useAuthStore((state) => state.user);

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      {isLoading && <div className="fixed inset-x-0 top-0 h-0.5 bg-primary" />}
      <header className="flex items-center gap-6 border-b px-6 py-3">
        <Link to="/" className="text-lg font-bold">
          Médiathèque
        </Link>
        <nav className="flex gap-4">
          <NavLink to="/catalogue" className={navLinkClass}>
            Catalogue
          </NavLink>
          {user && (
            <NavLink to="/emprunts" className={navLinkClass}>
              Mes emprunts
              <LoanCount userId={user.id} />
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navLinkClass}>
              Administration
            </NavLink>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <ThemeToggle />
          <UserMenu />
        </div>
      </header>
      <main>
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
