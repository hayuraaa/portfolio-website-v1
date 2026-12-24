"use client";

import { useEffect } from "react";

/** Page content streams in after the browser has looked for #hash, so jump again once it is here. */
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return null;
}
