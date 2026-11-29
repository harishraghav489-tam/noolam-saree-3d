import Photo from "./Photo";
import { products } from "@/lib/catalog";
import { ArrowUR } from "./Icons";
import CampaignSilk from "./three/CampaignSilk";

export default function Hero() {
  return (
    <section id="home" className="hero campaign">
      <CampaignSilk />
      <Photo
        priority
        className="campaign-portrait"
        src={products[1].image}
        alt={products[1].name}
      />
      <div className="hero-content">
        <span className="eyebrow">Aadai Alankara · The Kolam edit</span>
        <h1>
          Tradition, <em>in colour.</em>
        </h1>
        <p>
          Explore Kalyani silk cotton, Chettinad checks and flowing dupattas. A
          wardrobe for everyday rituals and days of celebration.
        </p>
        <div className="hero-ctas">
          <a href="#look" className="btn btn-white btn-lg">
            Try the look <ArrowUR size={16} />
          </a>
          <a href="#rack" className="campaign-link">
            Browse the rack ↗
          </a>
        </div>
      </div>
      <a className="campaign-credit" href={products[1].url}>
        01 / Kolam Kurti &amp; Dupatta ↗
      </a>
    </section>
  );
}
