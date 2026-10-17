"use client";
import { useEffect } from "react";
import { initMonth } from "./month";

/* The home page's motion: the opening words, smooth scrolling, the month deck, module tilt, and the 3D story.
   With reduced motion, or without WebGL, the story reads as a page. */
export default function HomeEffects() {
  useEffect(() => {
    const w = window as any;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const $ = (s: string, r: ParentNode = document) => r.querySelector(s) as HTMLElement | null;
    const $$ = (s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as HTMLElement[];
    const story = $("#top")!;
    const offs: (() => void)[] = [];

    // creating a WebGL context costs real time on a phone, so the check waits until the story is about to load
    const glOK = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } };
    const over = { hero: true, pin: false }; w.FV_paper = false;
    w.FV_hdr = () => { const dark = over.hero || (over.pin && !w.FV_paper && !story.classList.contains("static")); w.FV_setHdrDark?.(dark); };
    const goStatic = (nogl: boolean) => { story.classList.add("static"); if (nogl) story.classList.add("nogl"); w.FV_hdr(); };
    if (RM) goStatic(!glOK());
    w.FV_storyFail = () => goStatic(true);
    const topLine = { rootMargin: "0px 0px -100% 0px" };
    const io1 = new IntersectionObserver(es => { over.hero = es[0].isIntersecting; w.FV_hdr(); }, topLine); io1.observe($(".hero")!);
    const io2 = new IntersectionObserver(es => { over.pin = es[0].isIntersecting; w.FV_hdr(); }, topLine); io2.observe($("#story")!);
    offs.push(() => { io1.disconnect(); io2.disconnect(); w.FV_setHdrDark?.(false); });

    /* the opening words rise once */
    const h1 = $("#h1");
    if (h1 && !RM && !h1.dataset.wrapped) {
      let i = 0; h1.dataset.wrapped = "1";
      const wrapWords = (node: Node) => { [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) { const frag = document.createDocumentFragment();
          (n.textContent || "").split(/(\s+)/).forEach(part => { if (!part) return; if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const wd = document.createElement("span"); wd.className = "w"; wd.setAttribute("aria-hidden", "true"); const s = document.createElement("span"); s.style.setProperty("--i", String(i++)); s.textContent = part; wd.appendChild(s); frag.appendChild(wd); });
          (n as ChildNode).replaceWith(frag);
        } else if (n.nodeType === 1) wrapWords(n); }); };
      h1.setAttribute("aria-label", h1.textContent || ""); wrapWords(h1);
      requestAnimationFrame(() => document.body.classList.add("go"));
    }

    initMonth(offs, RM, FINE);

    /* Everything heavy waits for the visitor: smooth scrolling, the scroll-linked motion and the 3D story load on the first
       scroll, touch, key, click or pointer movement (or when the story comes into view). The opening screen has no 3D, so
       nothing is lost, and the page is quick to show and to respond to the first tap. */
    let alive = true, woke = false;
    const INTENT = ["scroll", "wheel", "touchstart", "pointerdown", "pointermove", "keydown"] as const;
    const wake = () => {
      if (woke || !alive) return;
      woke = true; sleep();
      motion();
      /* the 3D story, loaded only on the home page and only when it can run */
      if (!story.classList.contains("static") && !glOK()) goStatic(true);
      if (!story.classList.contains("static")) {
        const t9 = setTimeout(() => { if (!w.FV_storyReady && !story.classList.contains("static")) goStatic(true); }, 9000);
        offs.push(() => clearTimeout(t9));
        import("./story/scene.js").then(m => { if (alive) m.startStory(); }).catch(() => goStatic(true));
      }
    };
    const io3 = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting && e.intersectionRatio > 0)) wake(); });
    io3.observe($("#story")!);
    INTENT.forEach(ev => addEventListener(ev, wake, { passive: true }));
    const sleep = () => { io3.disconnect(); INTENT.forEach(ev => removeEventListener(ev, wake)); };
    offs.push(sleep);

    /* smooth scrolling and the scroll-linked motion (desktop pointer only) */
    const motion = () => (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (!alive) return;
      gsap.registerPlugin(ScrollTrigger);
      let lenis: any = null;
      if (!RM && FINE) {
        const { default: Lenis } = await import("lenis");
        if (!alive) return;
        lenis = new Lenis({ lerp: .11, smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tickL = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tickL); gsap.ticker.lagSmoothing(0);
        const anchor = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null; if (!a) return; const id = a.getAttribute("href")!; const el = id.length > 1 && document.querySelector(id); if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: (el.id === "top" || el.id === "story") ? 0 : -76 }); } };
        document.addEventListener("click", anchor);
        offs.push(() => { document.removeEventListener("click", anchor); gsap.ticker.remove(tickL); lenis.destroy(); });
      }
      w.FV_scrollTo = (y: number) => { if (lenis) lenis.scrollTo(y, { duration: 1.6 }); else scrollTo({ top: y, behavior: RM ? "auto" : "smooth" }); };
      if (!RM) {
        gsap.fromTo(".month", { scale: .955 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".month", start: "top bottom", end: "top 30%", scrub: .5 } });
        ScrollTrigger.batch(".mcard", { start: "top 92%", once: true, onEnter: (b: any) => gsap.from(b, { y: 70, rotateX: 16, transformPerspective: 1100, duration: 1, ease: "power3.out", stagger: .09, clearProps: "transform" }) });
        gsap.fromTo("#hccard", { "--hy": "-26deg", "--hx": "8deg" }, { "--hy": "0deg", "--hx": "0deg", ease: "none", scrollTrigger: { trigger: "#check", start: "top 85%", end: "center 60%", scrub: .6 } });
      }
      offs.push(() => ScrollTrigger.getAll().forEach(t => t.kill()));
    })();

    return () => { alive = false; offs.forEach(f => { try { f(); } catch { /* already gone */ } }); w.FV_storyReady = false; };
  }, []);
  return null;
}
