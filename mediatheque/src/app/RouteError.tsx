import { useRouteError } from "react-router";
import { ErrorView } from "@/shared/ui/ErrorView";

export function RouteError() {
  return <ErrorView error={useRouteError()} />;
}
