"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "@/app/get-query-client";

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    async function sendMetrics() {
      const uuid = searchParams.get("uuid");
      if (!uuid) {
        return;
      }

      await fetch(`/api/metrics/view?uuid=${uuid}`, {
        method: "POST",
        body: JSON.stringify({
          path: pathname,
          referrer: document.referrer,
          duration: 0,
        }),
      });
    }

    void (async () => {
      const uuid = searchParams.get("uuid");
      if (!uuid) {
        return;
      }

      const response = await fetch(`/api/metrics/open?uuid=${uuid}`);
      const result = await response.json();
      if (result.available) {
        sendMetrics();
      } else {
        //window.close();
      }
    })();
  }, [pathname, searchParams]);

  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
