import { Feature } from "../features";
import { isFeatureEnabled } from "../flags";

export function CartPage() {
  const express = isFeatureEnabled("express_shipping");
  const carousel = isFeatureEnabled(Feature.CAROUSEL);
  const ranked = isFeatureEnabled(Feature.RANKING_MODEL);
  const saved = isFeatureEnabled("saved_carts"); // not created in Flagsmith yet

  return (
    <main>
      {express && <p>Express shipping available</p>}
      {saved && <button>Save this cart</button>}
      {carousel && <ul data-ranked={ranked} />}
    </main>
  );
}
