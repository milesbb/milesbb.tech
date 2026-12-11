/**
 * Generates the route map geometry used by src/components/Route.
 *
 * Country outlines come from Natural Earth (via the world-atlas package) and are
 * projected with d3-geo. Run `npm run generate:map` after changing anything here;
 * the two output files are committed so the site build does not need map data.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";

const require = createRequire(import.meta.url);
const topology = JSON.parse(
  readFileSync(require.resolve("world-atlas/countries-50m.json"), "utf8"),
);
const countries = feature(topology, topology.objects.countries).features;

const HIGHLIGHTED = new Set(["United Kingdom", "Denmark", "Sweden", "Australia"]);

/** Height shared by every panel, and the vertical slice of the projection it shows. */
const PANEL = { top: 130, bottom: 570 };
/** Desktop: Europe on the left, Australia on the right. */
const DESKTOP = { europe: [0, 625], australia: [690, 1100] };
/** Mobile: Australia moves under Europe by this offset and both panels span 0 to 625. */
const MOBILE_SHIFT = [-542, 470];

const STOPS = {
  poole: [-1.98, 50.72],
  jutland: [9.75, 57.1],
  jonkoping: [14.16, 57.78],
  oxford: [-1.26, 51.75],
  melbourne: [144.96, -37.81],
};

function fit(extent, [west, south, east, north], zoom = 1) {
  const [[x0], [, y1]] = extent;
  const corners = {
    type: "MultiPoint",
    coordinates: [
      [west, south],
      [east, north],
    ],
  };
  const projection = geoMercator().fitExtent(extent, corners);
  if (zoom !== 1) {
    // Zoom in while keeping the south-west corner pinned to the panel's bottom-left.
    projection.scale(projection.scale() * zoom);
    const [px, py] = projection([west, south]);
    const [tx, ty] = projection.translate();
    projection.translate([tx + x0 - px, ty + y1 - py]);
  }
  return projection;
}

function outlines(projection, clip) {
  const path = geoPath(projection.clipExtent(clip)).digits(1);
  const highlighted = {};
  let others = "";
  for (const country of countries) {
    const d = path(country);
    if (!d) continue;
    if (HIGHLIGHTED.has(country.properties.name)) highlighted[country.properties.name] = d;
    else others += d;
  }
  return { highlighted, others };
}

const europeProjection = fit(
  [
    [0, 10],
    [470, 570],
  ],
  [-10.8, 49.3, 24.6, 69.4],
  1.15,
);
const australiaProjection = fit(
  [
    [610, 60],
    [1100, 570],
  ],
  [111.5, -44.6, 155.5, -9.3],
);

const europe = outlines(europeProjection, [
  [-20, PANEL.top - 20],
  [645, PANEL.bottom + 20],
]);
// Clipped wide enough for the full-width mobile panel as well as the narrower desktop one.
const australia = outlines(australiaProjection, [
  [-MOBILE_SHIFT[0] - 20, PANEL.top - 20],
  [-MOBILE_SHIFT[0] + 645, PANEL.bottom + 20],
]);

const point = (projection, stop) => projection(stop).map(Math.round);
const pins = {
  poole: point(europeProjection, STOPS.poole),
  jutland: point(europeProjection, STOPS.jutland),
  jonkoping: point(europeProjection, STOPS.jonkoping),
  oxford: point(europeProjection, STOPS.oxford),
  melbourne: point(australiaProjection, STOPS.melbourne),
};
const melbourneMobile = [pins.melbourne[0] + MOBILE_SHIFT[0], pins.melbourne[1] + MOBILE_SHIFT[1]];

/** Quadratic curve from a to b whose control point is offset sideways by `bend` × length. */
function leg(a, b, bend) {
  const control = [
    Math.round((a[0] + b[0]) / 2 - (b[1] - a[1]) * bend),
    Math.round((a[1] + b[1]) / 2 + (b[0] - a[0]) * bend),
  ];
  return { from: a, control, to: b };
}

function legLength({ from, control, to }) {
  let length = 0;
  let previous = from;
  for (let step = 1; step <= 200; step++) {
    const t = step / 200;
    const x = (1 - t) ** 2 * from[0] + 2 * (1 - t) * t * control[0] + t * t * to[0];
    const y = (1 - t) ** 2 * from[1] + 2 * (1 - t) * t * control[1] + t * t * to[1];
    length += Math.hypot(x - previous[0], y - previous[1]);
    previous = [x, y];
  }
  return length;
}

const toPath = (legs) =>
  `M${legs[0].from.join(" ")}` +
  legs.map((l) => `Q${l.control.join(" ")} ${l.to.join(" ")}`).join("");

const europeanLegs = [
  leg(pins.poole, pins.jutland, -0.34),
  leg(pins.jutland, pins.jonkoping, -0.5),
  leg(pins.jonkoping, pins.oxford, -0.36),
];
const desktopLegs = [...europeanLegs, leg(pins.oxford, pins.melbourne, 0.17)];
const mobileLegs = [...europeanLegs, leg(pins.oxford, melbourneMobile, 0.3)];

// Timing: the European legs share one speed; the long final leg flies faster.
const EUROPE_SECONDS = 3.31;
const DESKTOP_FINAL_SECONDS = 2.33;
const HOLD_SECONDS = 2.4;
const desktopFinalLength = legLength(desktopLegs.at(-1));

function timing(legs, finalSeconds) {
  const lengths = legs.map(legLength);
  const total = lengths.reduce((sum, value) => sum + value, 0);
  const europeShare = (total - lengths.at(-1)) / total;
  const duration = EUROPE_SECONDS + finalSeconds + HOLD_SECONDS;
  return {
    duration: duration.toFixed(2),
    europeEnd: ((100 * EUROPE_SECONDS) / duration).toFixed(2),
    flightEnd: ((100 * (EUROPE_SECONDS + finalSeconds)) / duration).toFixed(2),
    europeShare,
  };
}

function animationCss(name, routePath, t) {
  return `@keyframes route-fly-${name} {
  0% { offset-distance: 0%; }
  ${t.europeEnd}% { offset-distance: ${(t.europeShare * 100).toFixed(2)}%; }
  ${t.flightEnd}%, 100% { offset-distance: 100%; }
}
@keyframes route-draw-${name} {
  0% { stroke-dashoffset: 1; }
  ${t.europeEnd}% { stroke-dashoffset: ${(1 - t.europeShare).toFixed(4)}; }
  ${t.flightEnd}%, 100% { stroke-dashoffset: 0; }
}
.route-map--${name} .route-map__plane {
  offset-path: path("${routePath}");
  animation: route-fly-${name} ${t.duration}s linear infinite paused;
}
.route-map--${name} .route-map__line {
  animation: route-draw-${name} ${t.duration}s linear infinite paused;
}
`;
}

const desktopRoute = toPath(desktopLegs);
const mobileRoute = toPath(mobileLegs);
const mobileFinalSeconds =
  ((DESKTOP_FINAL_SECONDS * legLength(mobileLegs.at(-1))) / desktopFinalLength) * 1.25;

const header = "/* Generated by scripts/generate-route-map.mjs. Do not edit by hand. */\n";

writeFileSync(
  "src/components/Route/routeMap.generated.css",
  header +
    animationCss("desktop", desktopRoute, timing(desktopLegs, DESKTOP_FINAL_SECONDS)) +
    animationCss("mobile", mobileRoute, timing(mobileLegs, mobileFinalSeconds)),
);

const data = {
  panel: PANEL,
  desktopPanels: DESKTOP,
  mobileShift: MOBILE_SHIFT,
  europe: {
    others: europe.others,
    highlighted: [
      europe.highlighted["United Kingdom"],
      europe.highlighted["Denmark"],
      europe.highlighted["Sweden"],
    ],
  },
  australia: { others: australia.others, highlighted: [australia.highlighted["Australia"]] },
  europePins: [pins.poole, pins.jutland, pins.jonkoping, pins.oxford],
  melbourne: { desktop: pins.melbourne, mobile: melbourneMobile },
  route: { desktop: desktopRoute, mobile: mobileRoute },
};

writeFileSync(
  "src/components/Route/routeMap.generated.ts",
  `${header}export const routeMap = ${JSON.stringify(data)} as const;\n`,
);

console.log("Route map written:", { pins, melbourneMobile, desktopRoute, mobileRoute });
