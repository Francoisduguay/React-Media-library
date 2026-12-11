import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/ui/dialog";
import { Panel } from "@/shared/ui/Panel";
import { BookForm } from "../components/BookForm";

// Export par défaut : la page est chargée à la demande avec lazy().
export default function AdminPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <Panel title="Administration">
      <Dialog open={open} onOpenChange={setOpen}>
        {/* Trigger : Radix sait où rendre le focus à la fermeture. */}
        <DialogTrigger asChild>
          <Button className="justify-self-start">Nouveau livre</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nouveau livre</DialogTitle>
          </DialogHeader>
          <BookForm
            onCreated={(book) => {
              setOpen(false);
              navigate(`/catalogue/${book.id}`);
            }}
          />
        </DialogContent>
      </Dialog>
    </Panel>
  );
}
