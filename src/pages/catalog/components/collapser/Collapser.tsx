import cn from "classnames";
import React from "react";
import css from "./styles.module.scss";

interface ICollapserProps extends React.PropsWithChildren {
  label: string;
}

export function Collapser({ label, children }: ICollapserProps) {
  const [isCollapsed, setIsCollapsed] = React.useState<boolean>(true);

  return (
    <div className={css.collapser}>
      <div className={css.summary} onClick={() => setIsCollapsed(!isCollapsed)}>
        <div className={css.label}>{label}</div>
        <div className={cn(css.toggle, isCollapsed && css.reversed)}>▸</div>
      </div>
      {!isCollapsed && <div className={css.content}>{children}</div>}
    </div>
  );
}
