// BrickWall: three courses of real brick, laid one by one as the closing section scrolls in.
import { asset } from "@/lib/site";
import css from "./alive.module.css";

const PER_ROW = 24;
const ROWS = 3;

export default function BrickWall() {
  return (
    <div className={css.wall} style={{ "--bricks": `url(${asset("/images/bricks.avif")})` } as React.CSSProperties} aria-hidden="true">
      {Array.from({ length: PER_ROW * ROWS }, (_, i) => {
        const fromBottom = Math.floor(i / PER_ROW);
        const row = ROWS - 1 - fromBottom;
        const col = i % PER_ROW;
        return <i key={i} className={css.brick} style={{ "--at": (i / (PER_ROW * ROWS)).toFixed(3), "--row": row, "--col": col - (row % 2 ? 0.5 : 0), "--pick": (i * 7 + row * 3) % 10 } as React.CSSProperties} />;
      })}
    </div>
  );
}
