import { Route, Routes } from "react-router";

import { ClientTickets } from "../pages/ClientTickets";
import { ClientTicketsNew } from "../pages/ClientTicketsNew";
import { NotFound } from "../pages/NotFound";
import { AppLayout } from "../components/AppLayout";

export function ClientsRoutes() {
  return (
    <Routes>

      <Route path="/" element={<AppLayout />}>
        <Route path="/clientTickets" element={<ClientTickets />} />
        <Route path="/clientTickets/new" element={<ClientTicketsNew />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
