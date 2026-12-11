import { useNavigate } from "react-router";
import { Panel } from "@/shared/ui/Panel";
import { BookForm } from "../components/BookForm";

// Export par défaut : la page est chargée à la demande avec lazy().
export default function AdminPage() {
  const navigate = useNavigate();
  return (
    <Panel title="Administration">
      <BookForm onCreated={(book) => navigate(`/catalogue/${book.id}`)} />
    </Panel>
  );
}
