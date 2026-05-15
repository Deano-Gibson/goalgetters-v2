import { useCallback, useEffect, useState } from "react";
import * as SQLite from "expo-sqlite";

const database = SQLite.openDatabaseSync("goalgetters-matchday.db");

export function useOfflineQueue() {
  const [queuedCount, setQueuedCount] = useState(0);

  const refresh = useCallback(() => {
    const result = database.getFirstSync<{ count: number }>("select count(*) as count from offline_actions");
    setQueuedCount(result?.count ?? 0);
  }, []);

  useEffect(() => {
    database.execSync(`
      create table if not exists offline_actions (
        id integer primary key autoincrement,
        type text not null,
        local_client_id text not null unique,
        payload text not null,
        client_created_at text not null
      );
    `);
    refresh();
  }, [refresh]);

  const enqueuePlaceholderAction = useCallback(() => {
    const clientCreatedAt = new Date().toISOString();
    const localClientId = `local-${clientCreatedAt}`;
    database.runSync(
      "insert or ignore into offline_actions (type, local_client_id, payload, client_created_at) values (?, ?, ?, ?)",
      "MATCH_EVENT_CREATED",
      localClientId,
      JSON.stringify({ source: "foundation-placeholder" }),
      clientCreatedAt
    );
    refresh();
  }, [refresh]);

  return { queuedCount, enqueuePlaceholderAction };
}
