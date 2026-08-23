import { lazy, Suspense } from "react";
import { siteConfig } from "../config/site";

const HERO_COMPONENTS = {
  "editorial-split": lazy(() => import("./heroes/EditorialSplitHero")),
  "centered-spotlight": lazy(() => import("./heroes/CenteredSpotlightHero")),
  "bento-grid": lazy(() => import("./heroes/BentoGridHero")),
  "orbit-showcase": lazy(() => import("./heroes/OrbitShowcaseHero")),
  "minimal-type": lazy(() => import("./heroes/MinimalTypeHero")),
  "mesh-gradient": lazy(() => import("./heroes/MeshGradientHero")),
  "product-dashboard": lazy(() => import("./heroes/ProductDashboardHero")),
  "creative-collage": lazy(() => import("./heroes/CreativeCollageHero")),
  "immersive-image": lazy(() => import("./heroes/ImmersiveImageHero")),
  "cursor-trail": lazy(() => import("./heroes/CursorTrailHero")),
};

function HeroFallback() {
  return (
    <section className="hero-loading page-width" aria-label="Loading introduction">
      <span />
    </section>
  );
}

export default function HeroSection(props) {
  const SelectedHero =
    HERO_COMPONENTS[siteConfig.heroStyle] ||
    HERO_COMPONENTS["editorial-split"];

  return (
    <Suspense fallback={<HeroFallback />}>
      <SelectedHero {...props} />
    </Suspense>
  );
}
