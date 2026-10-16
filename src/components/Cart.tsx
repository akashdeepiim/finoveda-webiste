"use client";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { IC } from "./icons-client";

/* The cart lives in fv_cart, a strictly necessary session cookie (Cookie Policy W-03). It keeps type, id, and the
   name and price shown in the drawer; the checkout prices every line again from the catalogue on the server. */
export type CartItem = { type: "hb" | "bundle" | "fm" | "kit"; id: string; name: string; price: number };
type Ctx = { items: CartItem[]; add: (i: CartItem) => void; remove: (type: string, id: string) => void; clear: () => void; open: () => void; close: () => void; isOpen: boolean; toast: string };
const C = createContext<Ctx>({ items: [], add: () => {}, remove: () => {}, clear: () => {}, open: () => {}, close: () => {}, isOpen: false, toast: "" });
export const useCart = () => useContext(C);

const NAME = "fv_cart";
function read(): CartItem[] {
  try {
    const m = document.cookie.split("; ").find(c => c.startsWith(NAME + "="));
    const v = m ? JSON.parse(decodeURIComponent(m.slice(NAME.length + 1))) : [];
    return Array.isArray(v) ? v.filter(x => x && x.type && x.id).slice(0, 25) : [];
  } catch { return []; }
}
function write(items: CartItem[]) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${NAME}=${encodeURIComponent(JSON.stringify(items))}; Path=/; SameSite=Lax${secure}`; // no Max-Age: a session cookie
}
const inr = (n: number) => "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => { setItems(read()); }, []);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2400); return () => clearTimeout(t); }, [toast]);
  const save = useCallback((next: CartItem[]) => { setItems(next); write(next); }, []);
  const add = useCallback((i: CartItem) => {
    const cur = read();
    if (cur.some(c => c.type === i.type && c.id === i.id)) { setToast("Already in your cart"); setOpen(true); return; }
    if (cur.length >= 25) { setToast("Your cart is full; check out first"); return; }
    save([...cur, i]); setToast("Added to cart"); setOpen(true);
  }, [save]);
  const remove = useCallback((type: string, id: string) => save(read().filter(c => !(c.type === type && c.id === id))), [save]);
  const clear = useCallback(() => save([]), [save]);
  const v = useMemo(() => ({ items, add, remove, clear, open: () => setOpen(true), close: () => setOpen(false), isOpen, toast }), [items, add, remove, clear, isOpen, toast]);
  useEffect(() => {
    if (!isOpen) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", esc); return () => document.removeEventListener("keydown", esc);
  }, [isOpen]);
  const total = items.reduce((s, c) => s + (Number(c.price) || 0), 0);
  return (
    <C.Provider value={v}>
      {children}
      {isOpen && <>
        <div className="drawer-scrim" onClick={() => setOpen(false)} />
        <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your cart">
          <div className="spread"><h2 className="h4" style={{ fontSize: 22 }}>Your cart</h2><button type="button" className="btn btn-ghost btn-sm" style={{ width: 44, padding: 0 }} onClick={() => setOpen(false)} aria-label="Close cart" autoFocus><span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: IC.x }} /></button></div>
          {items.length ? <div className="items">{items.map(c => (
            <div className="citem" key={c.type + c.id}><div><b style={{ display: "block", fontSize: 15 }}>{c.name}</b><button type="button" className="linkbtn small muted" onClick={() => remove(c.type, c.id)}>Remove</button></div><b className="num">{inr(c.price)}</b></div>
          ))}</div> : <div className="empty" style={{ marginTop: 16 }}><h3>Your cart is empty</h3><p>Add a handbook or a format pack.</p></div>}
          <div className="stack-sm">
            {items.length > 0 && <div className="spread"><b>Total</b><b className="num" style={{ fontSize: 20 }}>{inr(total)}</b></div>}
            {items.length > 0 ? <Link className="btn btn-primary" href="/checkout" onClick={() => setOpen(false)}>Check out</Link> : <Link className="btn btn-primary" href="/store" onClick={() => setOpen(false)}>Visit the store</Link>}
          </div>
        </aside>
      </>}
      {toast && <div className="toast" role="status">{toast}</div>}
    </C.Provider>
  );
}

export function AddToCart({ item, label = "Add to cart", className = "btn btn-primary" }: { item: CartItem; label?: string; className?: string }) {
  const { add } = useCart();
  return <button type="button" className={className} onClick={() => add(item)}>{label}</button>;
}
