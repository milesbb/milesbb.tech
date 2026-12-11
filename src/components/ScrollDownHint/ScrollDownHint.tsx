import { useState } from "react";

import { useWindowScroll } from "../../hooks/useWindowScroll";
import { ChevronDownIcon } from "../icons";
import "./ScrollDownHint.css";

const HIDE_AFTER_PX = 50;

/** Bouncing chevron pinned to the bottom of the screen until the visitor scrolls. */
export default function ScrollDownHint() {
  const [visible, setVisible] = useState(true);
  useWindowScroll(() => setVisible(window.scrollY <= HIDE_AFTER_PX));

  return (
    <div className={`scroll-hint-fixed ${visible ? "visible" : "hidden"}`} aria-hidden="true">
      <div className="scroll-hint text-center">
        <ChevronDownIcon size={40} className="text-dark" fill="currentColor" />
      </div>
    </div>
  );
}
