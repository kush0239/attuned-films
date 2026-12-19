import type { CSSProperties, ReactNode } from "react";

/**
 * Re-creates Squarespace's layout grid so blocks sit exactly where they do
 * on the live site. Areas use CSS grid-area syntax: "rowStart/colStart/rowEnd/colEnd".
 * Desktop has 24 content columns (lines 2-26), mobile 8 (lines 2-10).
 */
export type Area = string;

type SectionProps = {
  /** number of rows on desktop / mobile */
  rows: [number, number];
  /** row gap on desktop / mobile, px (default 11) */
  rowGap?: [number, number];
  /** Squarespace section padding (top & bottom) in tenths of vmax, e.g. 11 = 1.1vmax */
  pad?: number;
  /** minimum section height, CSS value */
  minHeight?: string;
  bg?: string;
  color?: string;
  className?: string;
  style?: CSSProperties;
  background?: ReactNode;
  children: ReactNode;
};

export function FluidSection({ rows, rowGap, pad = 0, minHeight, bg, color, className = "", style, background, children }: SectionProps) {
  const vars = {
    "--rd": rows[0],
    "--rm": rows[1],
    ...(rowGap && { "--rgd": `${rowGap[0]}px`, "--rgm": `${rowGap[1]}px` }),
  } as CSSProperties;
  return (
    <section
      className={`relative flex flex-col justify-center ${className}`}
      style={{ background: bg, color, minHeight, paddingTop: `${pad / 10}vmax`, paddingBottom: `${pad / 10}vmax`, ...style }}
    >
      {background}
      <div className="fe w-full" style={vars}>
        {children}
      </div>
    </section>
  );
}

type BlockProps = {
  d: Area;
  m: Area;
  /** vertical alignment inside the block */
  align?: "start" | "center" | "end";
  hideMobile?: boolean;
  z?: number;
  className?: string;
  children?: ReactNode;
};

export function Block({ d, m, align = "start", hideMobile, z, className = "", children }: BlockProps) {
  const j = align === "center" ? "center" : align === "end" ? "flex-end" : "flex-start";
  const style = { "--ad": d, "--am": m, "--j": j, ...(z && { "--zd": z, "--zm": z }) } as CSSProperties;
  return (
    <div className={`fb ${hideMobile ? "hide-m" : ""} ${className}`} style={style}>
      {children}
    </div>
  );
}

/** Thin horizontal rule block */
export function Line({ d, m, align = "center", color }: { d: Area; m: Area; align?: "start" | "center" | "end"; color?: string }) {
  return (
    <Block d={d} m={m} align={align}>
      <div className="fb-line" style={{ background: color }} />
    </Block>
  );
}

/** Rich text block. `html` is trusted copy from the data files. */
export function Text({ d, m, html, align = "start", className = "", style }: { d: Area; m: Area; html: string; align?: "start" | "center" | "end"; className?: string; style?: CSSProperties }) {
  return (
    <Block d={d} m={m} align={align}>
      <div className={`sq ${className}`} style={style} dangerouslySetInnerHTML={{ __html: html }} />
    </Block>
  );
}

/* --------------------------------------------------------------------------
 * Grid maths for generated layouts (project pages).
 * Measured at the 1440px reference width the live site was designed at.
 * ----------------------------------------------------------------------- */
const REF = { cw: 1324.8, gap: 11 };
const refCol = (REF.cw - REF.gap * 23) / 24;
const refRow = REF.cw * 0.0215;
/** width in px of `n` desktop columns at the reference width */
export const colsPx = (n: number) => n * refCol + (n - 1) * REF.gap;
/** desktop rows needed to fit `h` px */
export const rowsFor = (h: number) => Math.max(1, Math.ceil((h + REF.gap) / (refRow + REF.gap)));
/** mobile rows (24px + 11px gap) needed for `h` px at a 390px wide phone */
export const mRowsFor = (h: number) => Math.max(1, Math.ceil((h + 11) / 35));
export const MOBILE_W = 390 - 2 * 23.4;
export const area = (r1: number, c1: number, r2: number, c2: number) => `${r1}/${c1}/${r2}/${c2}`;
