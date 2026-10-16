import Link from "next/link";

export function StoreTabs({ cur }: { cur: "hb" | "fm" }) {
  return (
    <nav className="tabs" aria-label="Store section">
      <Link href="/store" aria-current={cur === "hb" ? "page" : undefined}>Handbooks</Link>
      <Link href="/store/formats" aria-current={cur === "fm" ? "page" : undefined}>Formats</Link>
    </nav>
  );
}

export function StoreNotes({ gstin }: { gstin: string }) {
  return (
    <section className="wrap sec tight"><div className="grid3">
      <div className="card"><h2 className="h4">Delivered as downloads</h2><p className="muted">Download links by email and in your account as soon as payment is confirmed. <Link href="/legal/delivery">Delivery policy</Link></p></div>
      <div className="card"><h2 className="h4">Updates included</h2><p className="muted">When the law moves, handbook buyers get updated files for the same edition free for up to 12 months. <Link href="/legal/refunds">Refunds</Link></p></div>
      {gstin ? <div className="card"><h2 className="h4">Invoice with GSTIN</h2><p className="muted">Add your GSTIN at checkout for a tax invoice in your business name.</p></div>
        : <div className="card"><h2 className="h4">Questions about an order?</h2><p className="muted">Write to us and quote your order number. <Link href="/contact">Contact</Link></p></div>}
    </div></section>
  );
}
