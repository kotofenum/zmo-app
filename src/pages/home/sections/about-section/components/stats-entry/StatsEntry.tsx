import css from "./styles.module.scss";

interface IStatsEntryProps {
  label: string;
  value: number;
}

export function StatsEntry({ label, value }: IStatsEntryProps) {
  return (
    <div className={css.statsEntry}>
      <div className={css.value}>{value}</div>
      <div className={css.label}>{label}</div>
    </div>
  );
}
