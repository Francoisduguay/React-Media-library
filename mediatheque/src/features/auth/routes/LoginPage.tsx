import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useNavigate, useSearchParams } from "react-router";
import { HttpError } from "@/shared/api/http";
import { Field } from "@/shared/ui/Field";
import { Panel } from "@/shared/ui/Panel";
import { login } from "../api";
import { safeRedirect } from "../redirect";
import { useAuthStore } from "../store";

type LoginState = { error: string | null; email: string };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="justify-self-start rounded border px-3 py-1" disabled={pending}>
      {pending ? "Connexion…" : "Se connecter"}
    </button>
  );
}

export function LoginPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const storeLogin = useAuthStore((state) => state.login);
  const redirect = safeRedirect(params.get("redirect"));

  const [state, formAction] = useActionState(
    async (_previous: LoginState, formData: FormData): Promise<LoginState> => {
      const email = String(formData.get("email") ?? "");
      const password = String(formData.get("password") ?? "");
      try {
        storeLogin(await login(email, password));
        navigate(redirect, { replace: true });
        return { error: null, email };
      } catch (error) {
        const message =
          error instanceof HttpError && error.status === 401
            ? "E-mail ou mot de passe incorrect."
            : "Connexion impossible, réessayez.";
        return { error: message, email };
      }
    },
    { error: null, email: "" },
  );

  return (
    <Panel title="Connexion">
      <form action={formAction} className="grid max-w-sm gap-4">
        <Field label="E-mail" name="email" type="email" autoComplete="email" required defaultValue={state.email} />
        <Field label="Mot de passe" name="password" type="password" autoComplete="current-password" required />
        {state.error && (
          <p role="alert" className="text-red-700">
            {state.error}
          </p>
        )}
        <SubmitButton />
      </form>
    </Panel>
  );
}
