"use server";
__PERSONALIZATION_IMPORT__

import React from "react";

/**
 * Generated SSR page (Next.js App Router).
 * Route: __ROUTE__
 * - Server component with data fetching on the server.
 */

export default async function Page() {
__PERSONALIZATION_HOOK__
  // Example server-side data fetch
  const res = await fetch("https://api.example.com/data", { cache: "no-store" });
  const data = await res.json();

  return (
    <main>
      <h1>Server-rendered page at __ROUTE__</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
