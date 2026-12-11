import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";

import type { TimelineEntry } from "../../content/experience";
import ExternalLink from "../ExternalLink";

/** [skidding, distance] in px: the tooltip sits flush against the logo. */
const TOOLTIP_OFFSET: [number, number] = [0, 0];

/** One experience / award / education row: linked logo(s) beside the write-up. */
export default function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const { id, title, organisation, url, tooltip, logos, logoColumnClassName, body } = entry;

  return (
    <div className="row">
      <div className={["col-sm-12 col-md-4", logoColumnClassName].filter(Boolean).join(" ")}>
        <div>
          <OverlayTrigger
            placement="top"
            offset={TOOLTIP_OFFSET}
            overlay={<Tooltip id={`${id}-tooltip`}>{tooltip}</Tooltip>}
          >
            <a href={url} target="_blank" rel="noopener noreferrer">
              {logos.length === 0 && <span className="timeline__wordmark">{organisation}</span>}
              {logos.map(({ src, width, height, alt, size, className }) => (
                <img
                  key={src}
                  src={src}
                  width={width}
                  height={height}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className={[`timeline__logo--${size}`, className].filter(Boolean).join(" ")}
                />
              ))}
            </a>
          </OverlayTrigger>
        </div>
      </div>
      <div className="col-sm-12 col-md-8">
        <div className="p-4">
          <h4 className="mb-4">
            {title}
            {title && " -"} <ExternalLink href={url}>{organisation}</ExternalLink>
          </h4>
          {body}
        </div>
      </div>
    </div>
  );
}
