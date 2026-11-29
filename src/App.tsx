import { isFeatureEnabled } from "./flags";

export function App() {
  // @flag-owner @dana @expires 2026-12-02
  const theme = isFeatureEnabled("dark_mode") ? "dark" : "light";
  const showBeta = isFeatureEnabled("beta_dashboard");
  const showCharts = isFeatureEnabled("beta_dashboard_charts");
  const showPoints = isFeatureEnabled("loyalty_points"); // not created in Flagsmith yet

  return (
    <div data-theme={theme}>
      {showBeta && <section>Beta dashboard {showCharts && <canvas />}</section>}
      {showPoints && <aside>Your points</aside>}
    </div>
  );
}
