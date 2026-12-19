"use client";

import Link from "next/link";
import { useEffect } from "react";

interface RouteErrorProps {
  error: unknown;
  retry: () => void;
}

export default function RouteError({ error, retry }: RouteErrorProps) {
  useEffect(() => {
    console.error("A page error was caught by the route boundary.", error);
  }, [error]);

  return (
    <main className="not-found shell" role="alert">
      <p className="eyebrow">PAGE ERROR</p>
      <h1>This page could not load.</h1>
      <p>Try loading the page again. If it still does not work, return to the portfolio home page.</p>
      <button className="button button-primary" onClick={retry} type="button">
        Try again
      </button>
      <Link className="button button-quiet" href="/">
        Return to home
      </Link>
    </main>
  );
}
