import { useEffect, useRef, useState } from "react";
import { cx } from "../lib/cx.js";
import { prefersReducedMotion } from "../lib/env.js";
import { profile } from "../data/content.js";
import cutout from "../assets/vishal-cutout.webp";
import Fade from "./Fade.jsx";
import Btn from "./Btn.jsx";

// Hero: intro screen -> big name settles in -> cut-out photo rises in front of it.
// After the intro the hero stays pinned while the next sections slide over it.
export default function Hero({ onIntroDone }) {
  const nameRef = useRef(null);
  const stageRef = useRef(null);
  const nameWrapRef = useRef(null);
  const photoRef = useRef(null);

  const [intro, setIntro] = useState(false); // name is centred on the dark intro screen
  const [go, setGo] = useState(false); // letters slide up
  const [off, setOff] = useState(false); // intro screen fades out
  const [back, setBack] = useState(false); // name drops behind the photo
  const [ready, setReady] = useState(false); // photo rises in

  // ---- Intro sequence -------------------------------------------------------
  useEffect(() => {
    const timers = [];
    let cancelled = false;
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    const unlock = () => {
      document.body.classList.remove("lock");
      onIntroDone();
    };

    const finishNow = () => {
      setGo(true);
      setBack(true);
      setReady(true);
      setOff(true);
      unlock();
    };

    if (prefersReducedMotion()) {
      finishNow();
      return undefined;
    }

    const settle = () => {
      const el = nameRef.current;
      el.style.transition =
        "transform 1.4s cubic-bezier(.76,0,.24,1),--n1 1.4s,--n2 1.4s";
      el.style.transform = "none";
      setIntro(false);
      setOff(true);
      later(unlock, 900);
      later(() => {
        setBack(true);
        setReady(true);
      }, 1450);
    };

    const start = () => {
      if (cancelled) return;
      const el = nameRef.current;
      window.scrollTo(0, 0);
      const r = el.getBoundingClientRect();
      const scale = Math.min((innerWidth * 0.9) / r.width, 1.25);
      const dx = innerWidth / 2 - (r.left + r.width / 2);
      const dy = innerHeight / 2 - (r.top + r.height / 2);
      el.style.transform = `translate(${dx}px,${dy}px) scale(${scale})`;
      setIntro(true);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => !cancelled && setGo(true)),
      );
      later(settle, 2300);
    };

    (document.fonts?.ready ?? Promise.resolve()).then(start);
    // Safety net: never leave the visitor stuck on the intro screen.
    later(finishNow, 7000);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [onIntroDone]);

  // ---- Scroll effects: the pinned hero shrinks and fades as cards cover it ---
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let busy = false;
    const update = () => {
      busy = false;
      const stage = stageRef.current;
      const nameWrap = nameWrapRef.current;
      const photo = photoRef.current;
      if (!stage) return;
      const p = Math.min(Math.max(scrollY / innerHeight, 0), 1.2);
      if (p < 0.002) {
        stage.style.transform = stage.style.opacity = "";
        nameWrap.style.transform = photo.style.transform = "";
        return;
      }
      stage.style.transform = `scale(${(1 - 0.07 * p).toFixed(4)})`;
      stage.style.opacity = (1 - 0.55 * Math.min(p, 1)).toFixed(3);
      nameWrap.style.transform = `translateY(${(p * 70).toFixed(1)}px)`;
      photo.style.transform = `translateY(${(p * -30).toFixed(1)}px)`;
    };
    const onScroll = () => {
      if (!busy) {
        busy = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cx("hero2", ready && "ready")} id="top">
      <div id="ov" className={off ? "off" : undefined} aria-hidden="true">
        <span>Portfolio</span>
        <span>
          {profile.location} · {profile.year}
        </span>
      </div>

      <div className="hstage" ref={stageRef}>
        <Fade as="p" className="hl">
          <span className="tag">{profile.role}</span>
          <br />
          <span>{profile.stack}</span>
        </Fade>
        <Fade as="p" className="hr">
          {profile.name}
          <br />
          <span>Portfolio — {profile.year}</span>
        </Fade>

        <div className="nwrap" ref={nameWrapRef}>
          <h1
            id="name"
            ref={nameRef}
            className={cx(intro && "intro", go && "go", back && "back")}
            aria-label={profile.first}
          >
            {profile.first
              .toUpperCase()
              .split("")
              .map((letter, i) => (
                <span className="l" key={i} aria-hidden="true">
                  <span style={{ "--i": i }}>{letter}</span>
                </span>
              ))}
          </h1>
        </div>

        <div className="cw" ref={photoRef}>
          <img
            className="cut"
            src={
              "https://res.cloudinary.com/ddglanrrg/image/upload/v1795342374/vishal-cutout_nca7xq.webp"
            }
            alt={profile.name}
          />
        </div>

        <Fade as="p" className="hint">
          {profile.intro}
        </Fade>
        <Fade className="hcta">
          <Btn primary href="#work">
            View my work
          </Btn>
          <Btn href="#contact">Get in touch</Btn>
        </Fade>
        <Fade as="a" className="scue" href="#about">
          <span>Scroll</span>
          <i />
        </Fade>
      </div>
    </header>
  );
}
