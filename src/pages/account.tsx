import { getValue, isFeatureEnabled } from "../flags";

export function AccountPage() {
  const tracking = isFeatureEnabled("order_tracking");
  const reorder = isFeatureEnabled("one_click_reorder");
  const wishlist = isFeatureEnabled("wishlist"); // not created in Flagsmith yet
  const autocomplete = isFeatureEnabled("address_autocomplete");
  const giftCards = isFeatureEnabled("gift_cards"); // not created in Flagsmith yet
  const chat = isFeatureEnabled("chat_support") ? getValue("chat_support") : "none";

  return (
    <main data-chat={chat}>
      {tracking && <section>Where is my order?</section>}
      {reorder && <button>Order again</button>}
      {wishlist && <section>Saved items</section>}
      <input autoComplete={autocomplete ? "on" : "off"} />
      {giftCards && <button>Use a gift card</button>}
    </main>
  );
}
