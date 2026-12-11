import { Link } from "react-router";

export function NotFound() {
  return (
    <div className="grid justify-items-start gap-3 p-6">
      <h1 className="text-2xl font-bold">Page introuvable</h1>
      <Link to="/catalogue" className="underline">
        Retour au catalogue
      </Link>
    </div>
  );
}
