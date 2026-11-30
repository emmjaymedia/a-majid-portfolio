"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { connectViewportDistortion } from "./viewport-distortion";

const wheelMotion = { speed: 27, maximumBoost: 12, decay: 0.35 };
const ringMotion = { stiffness: 120, damping: 28, mass: 0.22 };

function connectArtworkMotion() {
  const wheel = document.querySelector<HTMLElement>(".work-deck-wheel");
  const ring = document.querySelector<HTMLElement>(".ring");
  const ringStage = ring?.closest<HTMLElement>(".ring-stage");
  if (!wheel && !ringStage) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let lastFrame = 0;
  let lastScroll = window.scrollY;
  let boost = 1;
  let wheelAngle = 0;
  let ringAngle = 0;
  let ringVelocity = 0;
  let visible = false;

  function queueFrame() {
    if (!frame && visible && !reducedMotion.matches) {
      frame = window.requestAnimationFrame(update);
    }
  }

  function update(time: number) {
    frame = 0;
    if (!visible || reducedMotion.matches) return;

    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, 0.05) : 0;
    lastFrame = time;

    if (wheel) {
      boost = 1 + (boost - 1) * Math.exp(-dt / wheelMotion.decay);
      wheelAngle = (wheelAngle + wheelMotion.speed * boost * dt) % 360;
      wheel.style.setProperty("--deck-turn", `${wheelAngle}deg`);
      queueFrame();
    }

    if (ring && ringStage) {
      const rect = ringStage.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const target = 360 * Math.min(1, Math.max(0, progress));
      const steps = Math.max(1, Math.ceil(dt / 0.006));

      for (let step = 0; step < steps; step += 1) {
        const acceleration = (ringMotion.stiffness * (target - ringAngle) - ringMotion.damping * ringVelocity) / ringMotion.mass;
        ringVelocity += acceleration * dt / steps;
        ringAngle += ringVelocity * dt / steps;
      }

      ring.style.setProperty("--ring-turn", `${ringAngle}deg`);
      if (Math.abs(target - ringAngle) > 0.05 || Math.abs(ringVelocity) > 0.05) queueFrame();
    }

    if (!frame) lastFrame = 0;
  }

  function accelerate(amount: number) {
    if (wheel && amount > 0) {
      boost = Math.max(boost, 1 + (wheelMotion.maximumBoost - 1) * Math.min(1, Math.max(0.15, amount)));
    }
    queueFrame();
  }

  function onScroll() {
    const y = window.scrollY;
    accelerate(Math.abs(y - lastScroll) / 40);
    lastScroll = y;
  }

  const onWheel = (event: WheelEvent) => accelerate(Math.abs(event.deltaY) / 120);
  const onTouchMove = () => accelerate(0.8);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    lastFrame = 0;
    queueFrame();
  });

  const stage = wheel?.closest(".work-deck") ?? ringStage;
  if (stage) observer.observe(stage);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: true });
  reducedMotion.addEventListener("change", queueFrame);

  return () => {
    window.cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("touchmove", onTouchMove);
    reducedMotion.removeEventListener("change", queueFrame);
    wheel?.style.removeProperty("--deck-turn");
    ring?.style.removeProperty("--ring-turn");
  };
}

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.IntersectionObserver) return;

    const entrances = new IntersectionObserver((entries, observer) => {
      entries.forEach(({ isIntersecting, target, intersectionRatio, boundingClientRect }) => {
        // A fast jump can re-enter from the top without ever crossing 14% visibility.
        if (!isIntersecting || (intersectionRatio < 0.14 && boundingClientRect.top >= 0)) return;
        target.classList.add("is-revealed");
        observer.unobserve(target);
      });
    }, { threshold: [0, 0.14] });

    const pending = document.querySelectorAll("[data-reveal]");
    pending.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("is-observed");
      entrances.observe(element);
    });
    const disconnectArtworkMotion = connectArtworkMotion();
    const disconnectDistortion = connectViewportDistortion();

    return () => {
      pending.forEach((element) => element.classList.remove("is-observed", "is-revealed"));
      entrances.disconnect();
      disconnectArtworkMotion?.();
      disconnectDistortion?.();
    };
  }, [pathname]);

  return null;
}
