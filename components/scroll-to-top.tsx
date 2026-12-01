"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/locale-context";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { dictionary } = useLocale();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-[14px] bg-surface/90 text-ink backdrop-blur-[10px] transition-colors duration-150 ease-out hover:bg-surface sm:right-8"
      aria-label={dictionary.scrollToTop.ariaLabel}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 15l7-7 7 7"
        />
      </svg>
    </button>
  );
}
