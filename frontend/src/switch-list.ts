// Logic behind the switch list, free of DOM and Home Assistant so it can be
// unit tested on its own. Rows must stay plain, cloneable data: ha-data-table
// hands them to a worker for filtering and sorting.
import type { SwitchConfig, SwitchListItem } from "./types";
import { switchError, t } from "./localize";

export type SortDirection = "asc" | "desc";

export interface ListSorting {
  column: string;
  direction: SortDirection;
}

const DEFAULT_SORTING: ListSorting = { column: "name", direction: "asc" };
const SORTABLE_COLUMNS = ["name", "service", "type", "state"];

export function toListItems(
  configs: Record<string, SwitchConfig>
): SwitchListItem[] {
  return Object.values(configs).map((sw) => {
    // Without a valid blueprint the backend sends just the blueprint id
    const bp = (
      sw.valid_blueprint
        ? sw.blueprint
        : { id: sw.blueprint as unknown as string, service: "", name: "" }
    ) as { id: string; service?: string; name?: string };
    // ha-data-table compares row ids as strings
    const id = String(sw.id);
    return {
      switch: sw,
      blueprint_id: bp.id,
      switch_id: id,
      error: switchError(sw),
      enabled: sw.enabled,
      name: sw.name,
      service: bp.service || "",
      type: bp.name || "",
      state: sw.enabled ? t("common.enabled") : t("common.disabled"),
      actions: id,
    };
  });
}

// Reads the stored sorting. Up to v5.5 the list could store "enabled", which
// is the "state" column now; anything unknown falls back to the default.
export function parseSorting(stored: string | null): ListSorting {
  try {
    const saved = JSON.parse(stored || "{}");
    const column = saved.column === "enabled" ? "state" : saved.column;
    if (
      SORTABLE_COLUMNS.includes(column) &&
      (saved.direction === "asc" || saved.direction === "desc")
    ) {
      return { column, direction: saved.direction };
    }
  } catch {
    // Not valid JSON, use the default
  }
  return { ...DEFAULT_SORTING };
}

// Enabling restarts a switch in the backend, which stops its running actions,
// so only switches whose state really changes may be touched.
export function needsEnabledChange(
  items: SwitchListItem[],
  ids: string[],
  enabled: boolean
): SwitchListItem[] {
  return items.filter(
    (item) => ids.includes(item.switch_id) && item.enabled !== enabled
  );
}

// One after the other, as each call saves the store. A failure does not stop
// the remaining ones; the failed items are returned.
export async function runForEach<T>(
  items: T[],
  action: (item: T) => Promise<unknown>
): Promise<T[]> {
  const failed: T[] = [];
  for (const item of items) {
    try {
      await action(item);
    } catch (err) {
      console.error("switch_manager: bulk action failed", item, err);
      failed.push(item);
    }
  }
  return failed;
}

export function bulkResult(
  result: "enabled" | "disabled" | "deleted",
  count: number,
  failed: SwitchListItem[]
): string {
  if (!failed.length) return t(`bulk.${result}`, { count });
  return t(`bulk.${result}_failed`, {
    failed: failed.length,
    count,
    names: failed.map((item) => item.name).join(", "),
  });
}
