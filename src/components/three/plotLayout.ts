import { villaUnits } from "../../data/sylvanor";

export type Plot = {
  id: string;
  unitId: string;
  row: "A" | "B";
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  facade: string;
  accent: string;
};

const typeMaterial: Record<string, { facade: string; accent: string }> = {
  e1: { facade: "#6c5b64", accent: "#4a3f38" },
  e2: { facade: "#7f7977", accent: "#4a3f38" },
  e3: { facade: "#614f54", accent: "#3a2f2c" },
  w1: { facade: "#6b6665", accent: "#3a3634" },
  w2: { facade: "#777574", accent: "#3a3634" },
};

const typeScale: Record<string, number> = {
  e1: 1,
  e2: 1.08,
  e3: 1.2,
  w1: 1,
  w2: 1.08,
};

const spacing = 3.4;
const positions = [-3, -2, -1, 0, 1, 2, 3].map((n) => n * spacing);

function buildRow(row: "A" | "B", x: number): Plot[] {
  return positions.map((z, i) => {
    const unit = villaUnits[(i + (row === "B" ? 2 : 0)) % villaUnits.length];
    const scale = typeScale[unit.id] ?? 1;
    const mat = typeMaterial[unit.id] ?? { facade: "#7a7370", accent: "#3a3634" };
    return {
      id: `${row}-${i}`,
      unitId: unit.id,
      row,
      x,
      z,
      width: 2.3 * scale,
      depth: 2.6 * scale,
      height: 1.15 * scale,
      facade: mat.facade,
      accent: mat.accent,
    };
  });
}

export const plots: Plot[] = [...buildRow("A", -9), ...buildRow("B", 9)];

export const spineLength = positions[positions.length - 1] - positions[0] + spacing * 2;
