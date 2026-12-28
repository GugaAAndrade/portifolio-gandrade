import { Suspense } from "react";

import { LeadsAdmin } from "@/components/admin/leads-admin";

export default function AdminLeadsPage() {
  return (
    <Suspense>
      <LeadsAdmin />
    </Suspense>
  );
}
