import preview from "../../assets/playlist-transfer.gif";
import { featuredProject } from "../../content/about";
import "./FeaturedProject.css";

export default function FeaturedProject() {
  return (
    <section className="featured-project full-width d-flex flex-column py-5 mb-5">
      <a href={featuredProject.url} target="_blank" rel="noopener noreferrer">
        <h3>{featuredProject.title}</h3>
        <img
          className="featured-project__image mt-2"
          src={preview}
          alt={featuredProject.imageAlt}
        />
      </a>
    </section>
  );
}
