"use client";
import { useEffect } from "react";
import { initMonth } from "./month";

/* Smooth scrolling, the month deck, module tilt, and the 3D story.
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

    initMonth(offs, RM, FINE);

    // Scroll effects can warm up on intent. The 3D bundle waits until the story is visible.
    let alive = true;
    let motionStarted = false;
    const intent = ["scroll", "wheel", "touchstart", "pointerdown", "pointermove", "keydown"] as const;
    const stopIntent = () => intent.forEach(event => removeEventListener(event, wakeMotion));
    const wakeMotion = () => {
      if (RM || motionStarted || !alive) return;
      motionStarted = true;
      stopIntent();
      void motion().catch(() => { /* native scrolling is still available */ });
    };
    if (!RM) {
      const storyObserver = new IntersectionObserver(entries => {
        if (!alive || !entries.some(entry => entry.isIntersecting && entry.intersectionRatio > 0)) return;
        storyObserver.disconnect();
        wakeMotion();
        if (!glOK()) {
          goStatic(true);
          return;
        }
        const timeout = setTimeout(() => {
          if (!w.FV_storyReady && !story.classList.contains("static")) goStatic(true);
        }, 9000);
        offs.push(() => clearTimeout(timeout));
        void import("./story/scene.js").then(({ startStory }) => {
          if (alive && !story.classList.contains("static")) startStory();
        }).catch(() => {
          if (alive) goStatic(true);
        });
      }, { threshold: 0.001 });
      storyObserver.observe($("#story")!);
      intent.forEach(event => addEventListener(event, wakeMotion, { passive: true }));
      offs.push(stopIntent, () => storyObserver.disconnect());
    }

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
