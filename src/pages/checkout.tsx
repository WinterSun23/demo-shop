import { useState } from "react";
import { getValue, isFeatureEnabled } from "../flags";
import { charge } from "../payments/charge";
import { Card } from "../ui";

export function CheckoutPage() {
  const [receipt, setReceipt] = useState("");
  // @flag-owner @alice @expires 2026-11-20
  const newCheckout = isFeatureEnabled("new_checkout");
  const buttonColour = isFeatureEnabled("checkout_button") ? getValue("checkout_button") : "royalblue";
  const showPricingGrid = isFeatureEnabled("checkout_pricing");
  const expressPay = isFeatureEnabled("new_checkout"); // typo

  const pay = () => charge({ userId: "demo", amountCents: 4200 }).then((r) => setReceipt(r.reference));

  return (
    <>
      <Card title={newCheckout ? "New checkout" : "Your basket"} flags={["new_checkout"]}>
        <p>{newCheckout ? "One page: address, delivery and payment together." : "Classic three-step checkout."}</p>
      </Card>
      <Card title="Prices" flags={["checkout_pricing"]}>
        <div className={showPricingGrid ? "grid" : "list"}>
          <div>Mug $12</div>
          <div>Shirt $18</div>
          <div>Cap $12</div>
        </div>
      </Card>
      <Card title="Payment" flags={["checkout_button"]}>
        <button className="pay" style={{ background: buttonColour }} onClick={pay}>
          {expressPay ? "Express pay" : "Pay $42"}
        </button>
        {receipt && <p>Paid. Reference {receipt}</p>}
      </Card>
    </>
  );
}
