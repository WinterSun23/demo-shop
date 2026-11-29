import { useState } from "react";
import { search } from "../search";
import { Card } from "../ui";

export function SearchPage() {
  const [query, setQuery] = useState("mug");
  return (
    <Card title="Search" flags={["search_v2"]}>
      <input value={query} onChange={(e: any) => setQuery(e.target.value)} />
      <p>
        Engine result: <code>{search(query)}</code>
      </p>
    </Card>
  );
}
