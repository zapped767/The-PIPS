import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./AdvertisementModal.scss";

const SCROLL_SCREENS = 1;

export default function AdvertisementModal() {
  const [isOpen, setIsOpen] = useState(false);
  const hasOpened = useRef(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (hasOpened.current) return;

      if (window.scrollY >= window.innerHeight * SCROLL_SCREENS) {
        hasOpened.current = true;
        window.removeEventListener("scroll", handleScroll);
        setIsOpen(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="pips-scroll-ad-overlay"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="pips-scroll-ad-modal"
        role="dialog"
        aria-modal="true"
        aria-label="The PIPS Christmas and New Year promotion"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="pips-scroll-ad-close"
          aria-label="Close advertisement"
          onClick={() => setIsOpen(false)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6L18 18M18 6L6 18" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <img
          className="pips-scroll-ad-image"
          src={`${process.env.PUBLIC_URL}/images/pips-christmas-ad.png`}
          alt="The PIPS Christmas and New Year trading bonus poster"
          draggable="false"
          onError={() => setIsOpen(false)}
        />
      </div>
    </div>,
    document.body
  );
}
