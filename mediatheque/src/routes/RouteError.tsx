import { useRouteError } from "react-router";
import { ErrorView } from "@/components/ErrorView";

export function RouteError() {
  return <ErrorView error={useRouteError()} />;
}
