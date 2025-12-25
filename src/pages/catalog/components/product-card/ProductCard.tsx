import css from "./styles.module.scss";

interface IProductCardProps {
  name: string;
  description: string;
  imageUrl: string;
  onClick: () => void;
}

export function ProductCard({
  name,
  description,
  imageUrl,
  onClick,
}: IProductCardProps) {
  return (
    <div className={css.productCard} onClick={onClick}>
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
