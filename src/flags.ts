/** Reads flags from Flagsmith with an environment's public client key. */
interface State {
  enabled: boolean;
  value: unknown;
}

let current = new Map<string, State>();
let latest = 0;

export const isFeatureEnabled = (key: string): boolean => current.get(key)?.enabled ?? false;
export const getValue = (key: string): string => String(current.get(key)?.value ?? "");
export const allFlags = (): [string, State][] => [...current].sort(([a], [b]) => a.localeCompare(b));

/** With a user, Flagsmith applies segments, percentage rollouts and per-user overrides. */
export async function loadFlags(environmentKey: string, user: string): Promise<void> {
  const request = ++latest;
  const headers = { "X-Environment-Key": environmentKey, "Content-Type": "application/json" };
  const res = user
    ? await fetch("/api/v1/identities/", { method: "POST", headers, body: JSON.stringify({ identifier: user }) })
    // The URL is the same for every environment, so the browser must not reuse a cached reply.
    : await fetch("/api/v1/flags/", { headers, cache: "no-store" });
  if (!res.ok) throw new Error("Flagsmith returned " + res.status);
  const body = await res.json();
  const list = user ? body.flags : body;
  if (request !== latest) return; // a newer environment or user was asked for
  current = new Map(list.map((f: any) => [f.feature.name, { enabled: f.enabled, value: f.feature_state_value }]));
}
