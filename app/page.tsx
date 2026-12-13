import { Suspense } from "react";
import Dashboard from "@/components/dashboard";

// The dashboard is a client component that reads localStorage and the current
// Date. Rendering it inside <Suspense> defers it to the client so build-time
// prerendering never evaluates `new Date()` (which Next would flag as an
// unstable value).
export default function Page() {
  return (
    <Suspense fallback={null}>
      <Dashboard />
    </Suspense>
  );
}
