import { Link } from "react-router";
import { useAuthStore } from "../store";
import { Button } from "@/shared/ui/button";

export function UserMenu() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  if (!user) {
    return (
      <Link to="/login" className="hover:underline">
        Se connecter
      </Link>
    );
  }
  return (
    <div className="flex items-center gap-3">
      <span>{user.name}</span>
      <Button variant="ghost" onClick={logout}>
        Se déconnecter
      </Button>
    </div>
  );
}
