import { BrowserRouter } from "react-router";
import { AuthRoutes } from "./AuthRoutes";
import { ClientsRoutes } from "./ClientRoutes";

export function Routes() {
  return (
    <BrowserRouter>
      <ClientsRoutes />
    </BrowserRouter>
  );
}
