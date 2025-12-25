import { Card } from "shared/ui";
import css from "./styles.module.scss";

interface IAdvantageCardProps {
  title: string;
  description: string;
}

export function AdvantageCard({ title, description }: IAdvantageCardProps) {
  return (
    <Card className={css.advantageCard}>
      <div className={css.title}>{title}</div>
      <div className={css.description}>{description}</div>
    </Card>
  );
}
