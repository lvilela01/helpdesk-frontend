import { Route, Routes } from "react-router";

import { Client } from "../pages/Client";
import { NotFound } from "../pages/NotFound";
import { AppLayout } from "../components/AppLayout";

export function ClientsRoutes() {
  return (
    <Routes>

      <Route path="/" element={<AppLayout />}>
        <Route path="/" element={<Client />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
