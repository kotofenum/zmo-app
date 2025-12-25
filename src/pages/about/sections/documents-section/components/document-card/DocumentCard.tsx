import { Card } from "shared/ui";
import css from "./styles.module.scss";

interface IDocumentCardProps {
  category: string;
  imageUrl: string;
}

export function DocumentCard({ category, imageUrl }: IDocumentCardProps) {
  return (
    <Card className={css.documentCard}>
      <div className={css.category}>{category}</div>
      <div
        className={css.image}
        style={{ backgroundImage: `url("${imageUrl}")` }}
      />
    </Card>
  );
}
