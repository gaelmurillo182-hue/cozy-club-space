// Yandex Metrika goal tracking helper
// Все цели уходят в единственный счётчик 106585613
export const YM_COUNTER_ID = 106585613;

declare global {
  interface Window {
    ym?: (counterId: number, action: string, ...args: unknown[]) => void;
  }
}

export type MetrikaGoal =
  | "click_phone"
  | "click_whatsapp"
  | "click_telegram"
  | "click_vk"
  | "click_max"
  | "click_email"
  | "click_booking";

export function trackGoal(goal: MetrikaGoal, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.ym === "function") {
      if (params) {
        window.ym(YM_COUNTER_ID, "reachGoal", goal, params);
      } else {
        window.ym(YM_COUNTER_ID, "reachGoal", goal);
      }
    }
    // eslint-disable-next-line no-console
    console.debug("[ym]", goal, params ?? "");
  } catch (e) {
    // ignore
  }
}
