import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigation } from "react-router";
import { Spinner } from "@/shared/ui/Spinner";

export function RootLayout() {
  const isLoading = useNavigation().state === "loading";

  return (
    <>
      {isLoading && <div className="fixed inset-x-0 top-0 h-0.5 bg-primary" />}
      <header className="flex items-center gap-6 border-b px-6 py-3">
        <Link to="/" className="text-lg font-bold">
          Médiathèque
        </Link>
        <nav>
          <NavLink
            to="/catalogue"
            className={({ isActive }) => (isActive ? "font-semibold underline" : "hover:underline")}
          >
            Catalogue
          </NavLink>
        </nav>
      </header>
      <main>
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}
