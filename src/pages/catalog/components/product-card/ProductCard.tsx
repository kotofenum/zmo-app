import css from "./styles.module.scss";

interface IProductCardProps {
  name: string;
  description: string;
  imageUrl: string;
}

export function ProductCard({
  name,
  description,
  imageUrl,
}: IProductCardProps) {
  return (
    <div className={css.productCard}>
      <div
        className={css.image}
        style={{ backgroundImage: `url("${imageUrl}")` }}
      />
      <div className={css.content}>
        <div className={css.name}>{name}</div>
        <div className={css.description}>{description}</div>
      </div>
    </div>
  );
}
