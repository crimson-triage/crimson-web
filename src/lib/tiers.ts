export type TierId = "crimson" | "amber" | "green" | "blue";

export type Tier = {
  id: TierId;
  code: string;
  label: string;
  /** Card background */
  bg: string;
  /** Text colour on that background */
  ink: string;
};

export const TIER_ORDER: readonly TierId[] = ["crimson", "amber", "green", "blue"];

export const TIERS: Record<TierId, Tier> = {
  crimson: { id: "crimson", code: "CRIMSON", label: "Emergency", bg: "#8C000F", ink: "#FFFFFF" },
  amber: { id: "amber", code: "AMBER", label: "Same day", bg: "#E0A526", ink: "#111111" },
  green: { id: "green", code: "GREEN", label: "Routine", bg: "#008D00", ink: "#000000" },
  blue: { id: "blue", code: "BLUE", label: "Follow-up", bg: "#0637F3", ink: "#FFFFFF" },
};