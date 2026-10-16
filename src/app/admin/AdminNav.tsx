"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav({ items }: { items: string[][] }) {
  const p = usePathname() || "";
  return (
    <nav className="bo-nav" aria-label="Back office">
      {items.map(([h, l]) => <Link key={h} href={h} aria-current={(h === "/admin" ? p === h : p.startsWith(h)) ? "page" : undefined}>{l}</Link>)}
    </nav>
  );
}
