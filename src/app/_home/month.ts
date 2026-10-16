/* The month deck (six steps, screens moving as a deck), the module cards' tilt, and the loops that run only on screen.
   Used by the home page and by How we work. */
const $ = (s: string, r: ParentNode = document) => r.querySelector(s) as HTMLElement | null;
const $$ = (s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as HTMLElement[];

export function initMonth(offs: (() => void)[], RM: boolean, FINE: boolean) {
    /* loops run only while their part of the page is on screen */
    if (!RM) {
      const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("run", e.isIntersecting)), { threshold: .05 });
      $$(".month, .modules").forEach(el => io.observe(el)); offs.push(() => io.disconnect());
    }

    /* module cards lean toward the pointer */
    if (FINE && !RM) $$(".mcard").forEach(m => {
      const mv = (e: PointerEvent) => { const r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        m.style.setProperty("--ty", ((x - .5) * 10).toFixed(2) + "deg"); m.style.setProperty("--tx", ((.5 - y) * 10).toFixed(2) + "deg"); };
      const lv = () => { m.style.setProperty("--tx", "0deg"); m.style.setProperty("--ty", "0deg"); };
      m.addEventListener("pointermove", mv); m.addEventListener("pointerleave", lv);
      offs.push(() => { m.removeEventListener("pointermove", mv); m.removeEventListener("pointerleave", lv); });
    });

    /* the month: six steps, the screens move as a deck */
    const stepsBox = $("#steps"), notesBox = $("#notes"), deck = $("#deck");
    if (stepsBox && notesBox && deck) {
      const scrs = $$(".scr", deck), btns = $$(".stepbtn", stepsBox), notes = $$(".note", notesBox), N = btns.length, STEP_MS = 5200;
      let cur = -1, playing = !RM, inView = false, timer: any = 0;
      stepsBox.style.setProperty("--step", STEP_MS + "ms");
      const pb = $("#m-play")!;
      const PAUSE = pb.querySelector(".ico")!.innerHTML;
      const PLAY = '<svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"/></svg>';
      const show = (i: number, timed?: boolean) => {
        i = (i + N) % N; const changed = i !== cur; cur = i;
        btns.forEach((b, k) => { b.classList.toggle("done", k < i); b.classList.remove("timed");
          if (k === i) { b.setAttribute("aria-current", "step"); if (timed) { void b.offsetWidth; b.classList.add("timed"); } } else b.removeAttribute("aria-current"); });
        scrs.forEach((s, k) => { let p = k - i; if (p < -1) p = -1; if (p > 3) p = 3; s.dataset.pos = String(p);
          if (k === i && changed && !RM) { s.classList.remove("play"); void s.offsetWidth; s.classList.add("play"); } });
        notes.forEach((n, k) => { n.hidden = k !== i; if (k === i && changed && !RM) { n.classList.remove("in"); void n.offsetWidth; n.classList.add("in"); } });
      };
      const tick = () => { clearTimeout(timer); const b = btns[cur]; if (b) b.classList.remove("timed");
        if (!playing || !inView || RM) return; show(cur, true); timer = setTimeout(() => { show(cur + 1, true); tick(); }, STEP_MS); };
      const setPlay = (p: boolean) => { playing = p; pb.setAttribute("aria-pressed", String(p)); pb.querySelector(".lbl")!.textContent = p ? "Pause" : "Play"; pb.querySelector(".ico")!.innerHTML = p ? PAUSE : PLAY; tick(); };
      const onPlay = () => setPlay(!playing), onPrev = () => { setPlay(false); show(cur - 1); }, onNext = () => { setPlay(false); show(cur + 1); };
      pb.addEventListener("click", onPlay); $("#m-prev")!.addEventListener("click", onPrev); $("#m-next")!.addEventListener("click", onNext);
      const onStep = (e: Event) => { const b = (e.target as HTMLElement).closest(".stepbtn") as HTMLElement | null; if (b) { setPlay(false); show(+b.dataset.i!); } };
      stepsBox.addEventListener("click", onStep);
      const io = new IntersectionObserver(es => { inView = es[0].isIntersecting; tick(); }, { threshold: .3 }); io.observe(deck);
      show(0); if (RM) setPlay(false);
      offs.push(() => { clearTimeout(timer); io.disconnect(); pb.removeEventListener("click", onPlay); stepsBox.removeEventListener("click", onStep); });
    }

}
