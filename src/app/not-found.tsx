import Link from "next/link";

export default function NotFound() {
  return <main className="not-found shell"><p className="eyebrow">404 — WRONG TURN</p><h1>This page isn’t here.</h1><p>The page may have moved, but you can head back to the portfolio.</p><Link className="button button-primary" href="/">Back to home <span aria-hidden="true">↗</span></Link></main>;
}
