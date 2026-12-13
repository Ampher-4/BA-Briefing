import { describe, expect, it } from "vitest";

import { teamPalette } from "../src/replay/player-palette";
import { replayThemes } from "../src/replay/theme";

function roster(team: "alpha" | "bravo", count: number) {
  return Array.from({ length: count }, (_, i) => ({ id: (team === "alpha" ? 10 : 20) + i, name: "Player", team }));
}

describe.each(replayThemes)("玩家配色 · $label", theme => {
  const palette = teamPalette(theme);
  const alpha = roster("alpha", 5), bravo = roster("bravo", 5);

  it("互换双方颜色时保留阵营及玩家归属", () => {
    const players = [...bravo, ...alpha].reverse();
    const normal = palette.stylesFor(players);
    const swapped = teamPalette(theme, true);
    expect(swapped.teams).toEqual({ alpha: palette.teams.bravo, bravo: palette.teams.alpha });
    const styles = swapped.stylesFor(players);
    alpha.forEach(({ id }, i) => {
      const other = bravo[i].id;
      expect(styles.get(id)).toEqual({ ...normal.get(id), color: normal.get(other)?.color });
      expect(styles.get(other)).toEqual({ ...normal.get(other), color: normal.get(id)?.color });
    });
  });

  it("给十名玩家分配独立颜色，名册顺序和同名玩家不影响分配", () => {
    const players = [...alpha, ...bravo];
    const styles = palette.stylesFor(players);
    expect(new Set([...styles.values()].map(s => s.color)).size).toBe(10);
    expect(palette.stylesFor(players.reverse())).toEqual(styles);
    expect(alpha.map(p => styles.get(p.id)?.color)).toEqual([theme.players.self, ...theme.players.allies.slice(0, 4)]);
    expect(bravo.map(p => styles.get(p.id)?.color)).toEqual(theme.players.enemies);
    expect(palette.teams).toEqual({ alpha: theme.players.self, bravo: theme.players.enemies[0] });
  });

  it("只有 Bravo 的扩展名册仍使用各自的 Bravo 颜色", () => {
    const styles = [...palette.stylesFor(roster("bravo", 7)).values()];
    expect(styles.every(s => s.label === "Bravo")).toBe(true);
    expect(new Set(styles.map(s => s.color)).size).toBe(7);
  });
});
