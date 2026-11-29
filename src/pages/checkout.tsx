import { getValue, isFeatureEnabled } from "../flags";

export function CheckoutPage() {
  // @flag-owner @alice @expires 2026-11-20
  const newCheckout = isFeatureEnabled("new_checkout");
  const buttonColour = isFeatureEnabled("checkout_button") ? getValue("checkout_button") : "blue";
  const showPricingGrid = isFeatureEnabled("checkout_pricing");
  const expressPay = isFeatureEnabled("new_chekout"); // typo

  return (
    <main>
      <h1>{newCheckout ? "Checkout" : "Your basket"}</h1>
      {showPricingGrid ? <section className="grid" /> : <section className="list" />}
      <button style={{ background: buttonColour }}>{expressPay ? "Express pay" : "Pay now"}</button>
    </main>
  );
}
