"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { RollLink } from "./roll-link";

export function SiteHeader() {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const links = site.navigation.map((link) => link.href === "/work"
    ? { ...link, label: `${link.label}(${String(projects.length).padStart(2, "0")})` }
    : link);
  const talk = { ...site.email, label: site.talk };

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 810px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="site-header shell" id="top">
      <RollLink className="mono nav-enter" link={{ label: site.brand, href: "/" }} />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <RollLink key={link.href} link={link} className="mono nav-enter" current={path === link.href} />
        ))}
      </nav>
      <RollLink className="mono header-contact nav-enter" link={talk} />
      <button
        className="mobile-toggle mono"
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        ref={trigger}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        {links.map(({ label }) => <span key={label}>{label}</span>)}
        <span className="sr-only">Open menu</span>
      </button>
      <dialog
        id="mobile-navigation"
        aria-label="Site menu"
        ref={dialog}
        className="mobile-menu"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a[href]")) {
            dialog.current?.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
          const first = controls[0];
          const last = controls[controls.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
      >
        <div className="mobile-menu-top">
          <RollLink className="mono" link={{ label: site.brand, href: "/" }} />
          <button autoFocus className="mobile-toggle mono" type="button" onClick={() => dialog.current?.close()}>
            Close <span aria-hidden="true">−</span>
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map((link) => <RollLink key={link.href} link={link} current={path === link.href} />)}
          <RollLink link={talk} />
        </nav>
      </dialog>
    </header>
  );
}
