import type { ScoreboardModel } from "../types";

/** True for tracks that no longer compete (§8 status). Absent status means a
 *  pre-field artifact, so only an explicit value counts as inactive. */
export const isInactive = (m: ScoreboardModel): boolean =>
  m.status === "eliminated" || m.status === "retired";
