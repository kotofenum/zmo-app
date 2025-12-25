import cn from "classnames";
import css from "./styles.module.scss";

interface ISectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "plain" | "light";
  orientation?: "vertical" | "horizontal";
}

export function SectionWrapper({
  variant = "plain",
  orientation = "vertical",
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
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
