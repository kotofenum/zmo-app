import cn from "classnames";
import css from "./styles.module.scss";

type ITextInputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function TextInput({ className, ...props }: ITextInputProps) {
  return <input className={cn(css.textInput, className)} {...props} />;
}
