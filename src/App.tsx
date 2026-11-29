import { useEffect, useState } from "react";
import { allFlags, isFeatureEnabled, loadFlags } from "./flags";
import { AccountPage } from "./pages/account";
import { CartPage } from "./pages/cart";
import { CheckoutPage } from "./pages/checkout";
import { SearchPage } from "./pages/search";
import { Card } from "./ui";

const REFRESH_MS = 3000;
const PAGES = ["Shop", "Checkout", "Cart", "Account"];

export function App() {
  const environments = Object.keys(__ENVIRONMENTS__);
  const [environment, setEnvironment] = useState(environments[0]!);
  const [user, setUser] = useState("");
  const [page, setPage] = useState("Shop");
  const [error, setError] = useState("");
  const [, setTick] = useState(0);

  // Poll, so a change in Flagsmith shows up without reloading the page.
  useEffect(() => {
    let stopped = false;
    let timer: number | undefined;
    // The next poll starts after this one ends, so a slow server never piles up requests.
    const load = () =>
      loadFlags(__ENVIRONMENTS__[environment]!, user)
        .then(() => !stopped && (setError(""), setTick((t: number) => t + 1)))
        .catch((e: Error) => !stopped && setError(e.message))
        .finally(() => {
          if (!stopped) timer = window.setTimeout(load, REFRESH_MS);
        });
    load();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [environment, user]);

  // @flag-owner @dana @expires 2026-12-02
  const theme = isFeatureEnabled("dark_mode") ? "dark" : "light";
  const showBeta = isFeatureEnabled("beta_dashboard");
  const showCharts = isFeatureEnabled("beta_dashboard_charts");
  const showPoints = isFeatureEnabled("loyalty_points"); // not created in Flagsmith yet

  return (
    <div className="app" data-theme={theme}>
      <div className="toolbar">
        <label>
          Environment
          <select value={environment} onChange={(e: any) => setEnvironment(e.target.value)}>
            {environments.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          User
          <input list="users" value={user} placeholder="anonymous" onChange={(e: any) => setUser(e.target.value.trim())} />
          <datalist id="users">
            <option value="user_42" />
            <option value="user_7" />
            <option value="user_99" />
          </datalist>
        </label>
        <button onClick={() => setUser("visitor_" + Math.floor(Math.random() * 1000))}>Random visitor</button>
        <button onClick={() => setUser("")}>Anonymous</button>
        {error && <strong className="error">{error}</strong>}
      </div>

      <nav>
        <h1>Demo Shop</h1>
        {PAGES.map((name) => (
          <button key={name} className={name === page ? "active" : ""} onClick={() => setPage(name)}>
            {name}
          </button>
        ))}
      </nav>

      <div className="layout">
        <main>
          {page === "Shop" && (
            <>
              <SearchPage />
              {showPoints && (
                <Card title="Your points" flags={["loyalty_points"]}>
                  <p>You have 240 loyalty points.</p>
                </Card>
              )}
              {showBeta && (
                <Card title="Beta dashboard" flags={["beta_dashboard", "beta_dashboard_charts"]}>
                  {showCharts ? (
                    <div className="chart">
                      {[40, 70, 55, 90, 65].map((h) => (
                        <i key={h} style={{ height: h }} />
                      ))}
                    </div>
                  ) : (
                    <p>Charts are off.</p>
                  )}
                </Card>
              )}
            </>
          )}
          {page === "Checkout" && <CheckoutPage />}
          {page === "Cart" && <CartPage />}
          {page === "Account" && <AccountPage />}
        </main>

        <aside>
          <h3>
            Flags: {environment} / {user || "anonymous"}
          </h3>
          <ul>
            {allFlags().map(([name, state]) => (
              <li key={name} className={state.enabled ? "on" : ""}>
                <span>{name}</span>
                <b>{state.enabled ? "on" : "off"}</b>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
