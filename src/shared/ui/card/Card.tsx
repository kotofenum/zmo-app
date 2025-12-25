import cn from "classnames";
import css from "./styles.module.scss";

interface ICardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ hoverable, children, className, ...props }: ICardProps) {
  return (
    <div
      className={cn(css.card, hoverable && css.hoverable, className)}
      {...props}
    >
      {children}
    </div>
  );
}
