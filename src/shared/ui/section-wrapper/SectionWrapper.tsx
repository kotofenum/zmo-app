import cn from "classnames";
import css from "./styles.module.scss";

interface ISectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "plain" | "light";
  orientation?: "vertical" | "horizontal";
  borderless?: boolean;
}

export function SectionWrapper({
  variant = "plain",
  orientation = "vertical",
  borderless,
  className,
  children,
  ...props
}: ISectionWrapperProps) {
  return (
    <div
      className={cn(
        css.sectionWrapper,
        css[variant],
        css[orientation],
        borderless && css.borderless,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
