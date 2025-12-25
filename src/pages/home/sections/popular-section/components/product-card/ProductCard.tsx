import { Card } from "shared/ui";
import css from "./styles.module.scss";

interface IProductCardProps {
  imageUrl: string;
  name: string;
  category: string;
}

export function ProductCard({ imageUrl, name, category }: IProductCardProps) {
  return (
    <Card className={css.productCard} hoverable>
      <div
        className={css.image}
        style={{ backgroundImage: `url("${imageUrl}")` }}
      />
      <div className={css.name}>{name}</div>
      <div className={css.category}>{category}</div>
    </Card>
  );
}
