import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { StatusPage } from "@/components/ui/status-page";

export const metadata = { title: "Page not found" };

const shortcuts = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      eyebrow="WRONG TURN"
      title="This page isn’t here."
      description="The link may be old or mistyped. Head back to the portfolio, or jump straight to a section."
      terminal={["$ locate page", "> searching every route…", "✕ no route matches this address"]}
      actions={
        <Link className="button button-primary" href="/">
          Back to home <ArrowUpRight className="button-arrow" size={15} aria-hidden="true" />
        </Link>
      }
      links={
        <nav className="status-links" aria-label="Jump to a section">
          {shortcuts.map((shortcut) => (
            <Link key={shortcut.href} href={shortcut.href}>
              {shortcut.label}
            </Link>
          ))}
        </nav>
      }
    />
  );
}
