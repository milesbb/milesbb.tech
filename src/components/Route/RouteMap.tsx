import { useRef } from "react";

import { useInView } from "../../hooks/useInView";
import { routeMap } from "./routeMap.generated";
import "./routeMap.generated.css";

type Point = readonly [number, number];

interface Layout {
  name: "desktop" | "mobile";
  viewBox: string;
  /** x and width of the Europe and Australia panels. */
  europe: { x: number; width: number };
  australia: { x: number; y: number; width: number };
  /** Offset applied to the Australia outlines. */
  australiaShift: Point;
  melbourne: Point;
  route: string;
  cornerRadius: number;
  pinRadius: number;
  label: { x: number; y: number; rotate: number };
}

const { panel, desktopPanels, mobileShift } = routeMap;
const panelHeight = panel.bottom - panel.top;

const layouts: Layout[] = [
  {
    name: "desktop",
    viewBox: `0 ${panel.top - 10} 1100 ${panelHeight + 20}`,
    europe: {
      x: desktopPanels.europe[0],
      width: desktopPanels.europe[1] - desktopPanels.europe[0],
    },
    australia: {
      x: desktopPanels.australia[0],
      y: panel.top,
      width: desktopPanels.australia[1] - desktopPanels.australia[0],
    },
    australiaShift: [0, 0],
    melbourne: routeMap.melbourne.desktop,
    route: routeMap.route.desktop,
    cornerRadius: 22,
    pinRadius: 11,
    label: { x: 800, y: 548, rotate: -9 },
  },
  {
    name: "mobile",
    viewBox: `0 ${panel.top - 10} 625 ${panelHeight * 2 + 50}`,
    europe: { x: 0, width: 625 },
    australia: { x: 0, y: panel.top + mobileShift[1], width: 625 },
    australiaShift: mobileShift,
    melbourne: routeMap.melbourne.mobile,
    route: routeMap.route.mobile,
    cornerRadius: 30,
    pinRadius: 14,
    label: { x: 170, y: 1010, rotate: -4 },
  },
];

function Country({ id, accent }: { id: string; accent: "visited" | "home" }) {
  return (
    <>
      <use href={`#${id}`} className="route-map__shadow" transform="translate(5 6)" />
      <use href={`#${id}`} className={`route-map__country route-map__country--${accent}`} />
    </>
  );
}

function Pin({ at, number, radius }: { at: Point; number: number; radius: number }) {
  return (
    <g className={number === 5 ? "route-map__pin route-map__pin--current" : "route-map__pin"}>
      <circle cx={at[0]} cy={at[1]} r={radius} strokeWidth={radius / 4.5} />
      <text x={at[0]} y={at[1] + radius * 0.42} fontSize={radius * 1.2} textAnchor="middle">
        {number}
      </text>
    </g>
  );
}

function MapSvg({ layout }: { layout: Layout }) {
  const { name, europe, australia, cornerRadius: rx } = layout;
  const id = (suffix: string) => `route-${name}-${suffix}`;
  const shift = `translate(${layout.australiaShift.join(" ")})`;

  return (
    <svg className={`route-map route-map--${name}`} viewBox={layout.viewBox} aria-hidden="true">
      <defs>
        {routeMap.europe.highlighted.map((d, index) => (
          <path key={d.slice(0, 24)} id={id(`eu${index}`)} d={d} />
        ))}
        <path id={id("au")} d={routeMap.australia.highlighted[0]} />
        <clipPath id={id("clip-eu")}>
          <rect x={europe.x} y={panel.top} width={europe.width} height={panelHeight} rx={rx} />
        </clipPath>
        <clipPath id={id("clip-au")}>
          <rect
            x={australia.x}
            y={australia.y}
            width={australia.width}
            height={panelHeight}
            rx={rx}
          />
        </clipPath>
      </defs>

      <rect
        className="route-map__sea"
        x={europe.x}
        y={panel.top}
        width={europe.width}
        height={panelHeight}
        rx={rx}
      />
      <rect
        className="route-map__sea"
        x={australia.x}
        y={australia.y}
        width={australia.width}
        height={panelHeight}
        rx={rx}
      />

      <g clipPath={`url(#${id("clip-eu")})`}>
        <path className="route-map__land" d={routeMap.europe.others} />
        {routeMap.europe.highlighted.map((d, index) => (
          <Country key={d.slice(0, 24)} id={id(`eu${index}`)} accent="visited" />
        ))}
      </g>
      <g clipPath={`url(#${id("clip-au")})`}>
        <g transform={shift}>
          <path className="route-map__land" d={routeMap.australia.others} />
          <Country id={id("au")} accent="home" />
        </g>
      </g>

      <path className="route-map__line" pathLength={1} d={layout.route} />
      <path className="route-map__plane" d="M-15 -10l30 10-30 10 7-10z" />

      {routeMap.europePins.map((at, index) => (
        <Pin key={at.join()} at={at} number={index + 1} radius={layout.pinRadius} />
      ))}
      <Pin at={layout.melbourne} number={5} radius={layout.pinRadius} />

      <text
        className="route-map__label hand"
        x={layout.label.x}
        y={layout.label.y}
        textAnchor="middle"
        transform={`rotate(${layout.label.rotate} ${layout.label.x} ${layout.label.y})`}
      >
        16,900 km later
      </text>
    </svg>
  );
}

/**
 * Animated map of the five stops. The side-by-side layout is used on wide
 * screens and a stacked one on phones; CSS shows whichever fits. The route
 * starts drawing the first time the map scrolls into view.
 */
export default function RouteMap() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { rootMargin: "-120px 0px", once: true });

  return (
    <div
      ref={ref}
      className={seen ? "route-maps is-playing" : "route-maps"}
      role="img"
      aria-label="Map of the route: Poole, northern Jutland, Jönköping, Oxford, then Melbourne"
    >
      {layouts.map((layout) => (
        <MapSvg key={layout.name} layout={layout} />
      ))}
    </div>
  );
}
