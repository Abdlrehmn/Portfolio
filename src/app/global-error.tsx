"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: unknown;
  retry: () => void;
}

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error("A root layout error was caught by the global boundary.", error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>Something went wrong | Abdul Rehman Khan</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        style={{
          margin: 0,
          background: "#f3f4ec",
          color: "#252d27",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <main
          aria-labelledby="global-error-title"
          style={{
            boxSizing: "border-box",
            display: "flex",
            minHeight: "100svh",
            flexDirection: "column",
            justifyContent: "center",
            gap: "16px",
            maxWidth: "760px",
            margin: "0 auto",
            padding: "32px",
          }}
        >
          <p style={{ color: "#344638", fontFamily: "monospace", letterSpacing: ".12em" }}>
            APPLICATION ERROR
          </p>
          <h1 id="global-error-title" style={{ margin: 0, fontSize: "clamp(40px, 8vw, 68px)" }}>
            The page could not load.
          </h1>
          <p style={{ color: "#626c62", lineHeight: 1.7 }}>
            Try again. If the problem continues, return to the portfolio home page.
          </p>
          <button
            onClick={retry}
            type="button"
            style={{
              alignSelf: "flex-start",
              minHeight: "48px",
              padding: "0 18px",
              border: 0,
              borderRadius: "3px",
              background: "#344638",
              color: "#f3f4ec",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            Try again
          </button>
          {/* A plain link is intentional here: the root layout failed, so a full page load is the safe recovery. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" style={{ color: "#344638" }}>
            Return to home
          </a>
        </main>
      </body>
    </html>
  );
}
