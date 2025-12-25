import cn from "classnames";
import { Card } from "shared/ui";
import css from "./styles.module.scss";

interface IEpochsCardProps {
  className?: string;
}

export function EpochsCard({ className }: IEpochsCardProps) {
  return (
    <Card className={cn(css.epochsCard, className)}>
      <div className={css.title}>Ключевые вехи</div>
      <ul className={css.list}>
        <li className={css.item}>2025 - Создан редуктор</li>
        <li className={css.item}>2025 - Создан редуктор</li>
        <li className={css.item}>2025 - Создан редуктор</li>
      </ul>
    </Card>
  );
}
