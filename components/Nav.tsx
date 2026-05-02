"use client";

import { useEffect, useRef } from "react";

export function Nav() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const onScroll = () => {
      if (window.scrollY > 8) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="top" ref={navRef} id="nav">
      <div className="wrap nav-inner">
        <a href="#" className="logo">
          <span className="mark">v</span>
          <span>
            vibestack
            <span style={{ color: "var(--ink-3)", fontWeight: 400 }}>.dev</span>
          </span>
        </a>
        <div className="nav-links">
          <a href="#why">차별화</a>
          <a href="#services">서비스</a>
          <a href="#pricing">가격</a>
          <a href="#process">프로세스</a>
          <a href="#faq">FAQ</a>
        </div>
        <a href="#contact" className="btn btn-primary btn-sm">
          무료 상담
          <span className="arrow">→</span>
        </a>
      </div>
    </nav>
  );
}
