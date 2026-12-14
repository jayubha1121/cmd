"use client";

import { useEffect } from "react";

export function ScrollToSection({ section }: { section: string }) {
  useEffect(() => {
    document.getElementById(section)?.scrollIntoView();
  }, [section]);

  return null;
}
