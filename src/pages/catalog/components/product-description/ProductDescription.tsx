import type { JSX } from "react";
import css from "./styles.module.scss";

interface IProductDescriptionProps {
  imageUrl: string;
  description: JSX.Element;
  bulletPoints: string[];
}

export function ProductDescription({
  imageUrl,
  description,
  bulletPoints,
}: IProductDescriptionProps) {
  return (
    <div className={css.productDescription}>
      <div
        className={css.image}
        style={{ backgroundImage: `url("${imageUrl}")` }}
      />
      <div className={css.description}>{description}</div>
      {bulletPoints.length > 0 && (
        <ul className={css.bulletPoints}>
          {bulletPoints.map((point, idx) => (
            <li key={idx} className={css.point}>
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
