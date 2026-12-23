"use client";

import { ArrowUpRight, RotateCw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { StatusPage } from "@/components/ui/status-page";

interface RouteErrorProps {
  error: unknown;
  retry: () => void;
}

export default function RouteError({ error, retry }: RouteErrorProps) {
  useEffect(() => {
    console.error("A page error was caught by the route boundary.", error);
  }, [error]);

  return (
    <StatusPage
      alert
      code="500"
      eyebrow="SOMETHING BROKE"
      title="This page could not load."
      description="It’s not you — something went wrong on my side. A retry usually fixes it. If it doesn’t, head back home."
      terminal={["$ run page", "✕ an unexpected error occurred", "> a retry usually helps"]}
      actions={
        <>
          <button className="button button-primary" onClick={retry} type="button">
            Try again <RotateCw className="button-arrow" size={14} aria-hidden="true" />
          </button>
          <Link className="button button-quiet" href="/">
            Return to home <ArrowUpRight className="button-arrow" size={14} aria-hidden="true" />
          </Link>
        </>
      }
    />
  );
}
