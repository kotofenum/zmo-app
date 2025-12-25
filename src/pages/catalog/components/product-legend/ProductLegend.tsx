import cn from "classnames";
import css from "./styles.module.scss";

interface IProductLegendProps {
  name: string;
  entries: { label: string; value: string; isGeneric?: boolean }[];
}

export function ProductLegend({ name, entries }: IProductLegendProps) {
  return (
    <div className={css.productLegend}>
      <div className={css.name}>{name}</div>
      <div className={css.entries}>
        {entries.map((entry, idx) =>
          entry.isGeneric ? (
            <div key={idx} className={css.entry}>
              <span className={css.label}>{entry.label}: </span>
              <span className={css.value}>{entry.value}</span>
            </div>
          ) : (
            <div key={idx} className={css.entry}>
              <span className={cn(css.value, css.badge)}>{entry.value}</span>
              <span className={css.label}> — {entry.label}</span>
            </div>
          )
        )}
      </div>
    </div>
  );
}
