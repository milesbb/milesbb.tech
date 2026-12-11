import { stops } from "../../content/site";
import RouteMap from "./RouteMap";
import "./Route.css";

/** "The route so far": the animated map and the story of each stop. */
export default function Route() {
  return (
    <section className="section route" aria-labelledby="route-heading">
      <h2 id="route-heading" className="section__title">
        The route so far
      </h2>
      <RouteMap />
      <ol className="route__stops">
        {stops.map((stop, index) => (
          <li className="route__stop" key={stop.place}>
            <span
              className={
                index === stops.length - 1
                  ? "route__number route__number--current"
                  : "route__number"
              }
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div>
              <h3>{stop.place}</h3>
              {stop.when && <p className="route__when">{stop.when}</p>}
              <p className="route__text">{stop.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
