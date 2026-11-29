import { getValue, isFeatureEnabled } from "../flags";
import { Card } from "../ui";

export function AccountPage() {
  const tracking = isFeatureEnabled("order_tracking");
  const reorder = isFeatureEnabled("one_click_reorder");
  const wishlist = isFeatureEnabled("wishlist"); // not created in Flagsmith yet
  const autocomplete = isFeatureEnabled("address_autocomplete");
  const giftCards = isFeatureEnabled("gift_cards"); // not created in Flagsmith yet
  const chat = isFeatureEnabled("chat_support") ? getValue("chat_support") : "";

  return (
    <>
      <Card title="Orders" flags={["order_tracking", "one_click_reorder"]}>
        {tracking && <p>Order #1042 is out for delivery.</p>}
        {reorder && <button>Order again</button>}
      </Card>
      <Card title="Address" flags={["address_autocomplete"]}>
        <input placeholder={autocomplete ? "Start typing for suggestions" : "Enter your address"} list={autocomplete ? "streets" : undefined} />
        <datalist id="streets">
          <option value="1 Market Street" />
          <option value="22 Station Road" />
        </datalist>
      </Card>
      {wishlist && (
        <Card title="Wishlist" flags={["wishlist"]}>
          <p>Saved: Shirt, Cap</p>
        </Card>
      )}
      {giftCards && (
        <Card title="Gift cards" flags={["gift_cards"]}>
          <button>Use a gift card</button>
        </Card>
      )}
      {chat && (
        <Card title="Support" flags={["chat_support"]}>
          <p>Chat with us through: {chat}</p>
        </Card>
      )}
    </>
  );
}
