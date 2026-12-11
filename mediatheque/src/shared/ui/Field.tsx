import { useId, type ComponentProps } from "react";

type Props = ComponentProps<"input"> & {
  label: string;
  error?: string;
};

export function Field({ label, error, ...inputProps }: Props) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-1">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className="rounded border px-2 py-1"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
