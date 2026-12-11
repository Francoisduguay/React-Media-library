import { Button } from "./button";

type Props = {
  error: unknown;
  onRetry?: () => void;
};

export function ErrorView({ error, onRetry }: Props) {
  const message = error instanceof Error ? error.message : "Erreur inconnue";
  return (
    <div role="alert" className="grid justify-items-start gap-2 rounded-xl border border-red-300 p-4 text-red-800">
      <p>{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          Réessayer
        </Button>
      )}
    </div>
  );
}
