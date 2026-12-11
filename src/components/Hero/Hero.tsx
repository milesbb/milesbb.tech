import { useRef } from "react";

import pronunciation from "../../assets/pronunciation.png";
import { cv } from "../../content/links";
import { useWindowScroll } from "../../hooks/useWindowScroll";
import "./Hero.css";

/**
 * Height of the hero "page" in px. iOS Safari reports an unstable
 * `innerHeight` while its toolbars collapse, so a fixed estimate is used there.
 */
function getViewportHeight(): number {
  const { userAgent } = window.navigator;
  const isIphoneSafari = /iPhone/.test(userAgent) && /Safari/.test(userAgent);
  return isIphoneSafari ? window.screen.height - 80 : window.innerHeight;
}

/**
 * Full-screen intro. The content is pinned to the centre of the viewport and
 * fades out while drifting 100px upwards over the first screen of scrolling,
 * then is removed entirely so it cannot overlap later sections.
 */
export default function Hero() {
  const pageRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useWindowScroll(() => {
    const page = pageRef.current;
    const sticky = stickyRef.current;
    if (!page || !sticky) return;

    const viewportHeight = getViewportHeight();
    const progress = viewportHeight > 0 ? window.scrollY / viewportHeight : 0;

    page.style.height = `${viewportHeight}px`;
    sticky.style.setProperty("--hero-top", `${viewportHeight / 2}px`);
    sticky.style.setProperty("--hero-progress", String(Math.max(progress, 0)));
    sticky.hidden = progress < 0 || progress >= 1;
  });

  return (
    <header>
      <div className="hero__page" ref={pageRef}>
        <div className="hero__sticky" ref={stickyRef}>
          <div className="hero__frame d-flex">
            <div className="text-left position-relative mx-auto respTitleCont">
              <h1 className="mt-4 font-weight-bold respTitle">
                Miles Bailey-
                <span className="lastName">Braendgaard</span>
              </h1>

              <div className="w-100 d-flex">
                <img
                  className="responsiveTitleImg"
                  alt="Pronounced 'Brand-Guard'"
                  src={pronunciation}
                />
              </div>
              <p className="h1 mb-5 respSubtitle">Software Engineer</p>
              <div className="d-flex respTitleButtonsCont">
                <div className="mx-2">
                  <a
                    href={cv.url}
                    download={cv.downloadName}
                    className="btn btn-dark font-weight-bold respTitleButtons hero__button w-100"
                  >
                    RESUME/CV
                  </a>
                </div>
                <a
                  className="btn btn-dark font-weight-bold mx-2 respTitleButtons hero__button"
                  href="#about"
                >
                  ABOUT ME
                </a>
                <a
                  className="btn btn-dark font-weight-bold mx-2 respTitleButtons hero__button"
                  href="#contact"
                >
                  GET IN TOUCH
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__spacer my-5" />
    </header>
  );
}
