import { Feature } from "../features";
import { isFeatureEnabled } from "../flags";
import { Card } from "../ui";

export function CartPage() {
  const express = isFeatureEnabled("express_shipping");
  const carousel = isFeatureEnabled(Feature.CAROUSEL);
  const ranked = isFeatureEnabled(Feature.RANKING_MODEL);
  const saved = isFeatureEnabled("saved_carts"); // not created in Flagsmith yet
  const picks = ranked ? ["Cap", "Mug", "Shirt"] : ["Mug", "Shirt", "Cap"];

  return (
    <>
      <Card title="Your cart" flags={["express_shipping", "saved_carts"]}>
        <p>2 items, $30</p>
        {express && <p className="note">Express shipping available: arrives tomorrow.</p>}
        {saved && <button>Save this cart</button>}
      </Card>
      {carousel && (
        <Card title={ranked ? "Picked for you" : "Popular items"} flags={["recommendations_carousel", "search_ranking"]}>
          <div className="grid">
            {picks.map((p) => (
              <div key={p}>{p}</div>
            ))}
          </div>
        </Card>
      )}
    </>
  );
}
