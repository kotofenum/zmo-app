import cn from "classnames";
import { Card } from "shared/ui";
import css from "./styles.module.scss";

interface IPhotosCardProps {
  className?: string;
}

export function PhotosCard({ className }: IPhotosCardProps) {
  return (
    <Card className={cn(css.photosCard, className)}>
      <div className={css.title}>Ключевые вехи</div>
      <div className={css.photo} />
    </Card>
  );
}
