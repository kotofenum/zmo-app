import cn from "classnames";
import css from "./styles.module.scss";

interface IButtonProps extends React.PropsWithChildren {
  variant?: "primary" | "secondary";
}

export function Button({ variant = "primary", children }: IButtonProps) {
  return <button className={cn(css.button, css[variant])}>{children}</button>;
}
