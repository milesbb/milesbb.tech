import profile from "../../assets/profile.png";
import { bio } from "../../content/about";
import { cv } from "../../content/links";
import "./Bio.css";

export default function Bio() {
  return (
    <section className="full-width mainContainer" aria-label="Bio">
      <div className="band band--bio bio d-flex py-5 mb-5 mt-5" id="projects">
        <div className="mx-auto d-flex imageCont">
          <img className="mx-auto faceImg" alt="Miles Bailey-Braendgaard" src={profile} />
        </div>
        <div className="w-75 d-flex mx-auto mt-5">
          <p className="text-white pr-md-4 mx-auto mt-2">{bio}</p>
        </div>
        <div className="bioButtonCont d-flex mx-auto mt-5">
          <div>
            <a href={cv.url} download={cv.downloadName} className="btn btn-light btn-cta mx-auto">
              RESUME
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
