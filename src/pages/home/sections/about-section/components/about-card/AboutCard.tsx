import { Card } from "shared/ui";
import css from "./styles.module.scss";

interface IAboutCardProps {
  label: string;
  title: string;
  description: string;
  actions: React.ReactNode;
}

export function AboutCard({
  label,
  title,
  description,
  actions,
}: IAboutCardProps) {
  return (
    <Card className={css.aboutCard}>
      <div className={css.label}>{label}</div>
      <div className={css.title}>{title}</div>
      <div className={css.description}>{description}</div>
      <div className={css.actions}>{actions}</div>
    </Card>
  );
}
