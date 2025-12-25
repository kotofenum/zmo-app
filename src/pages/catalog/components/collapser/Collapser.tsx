import cn from "classnames";
import { AnimatePresence, motion } from "motion/react";
import React from "react";
import css from "./styles.module.scss";

interface ICollapserProps extends React.PropsWithChildren {
  label: string;
  isInitiallyOpen?: boolean;
}

export function Collapser({
  label,
  isInitiallyOpen,
  children,
}: ICollapserProps) {
  const [isCollapsed, setIsCollapsed] = React.useState<boolean>(
    !isInitiallyOpen
  );

  return (
    <div className={css.collapser}>
      <div className={css.summary} onClick={() => setIsCollapsed(!isCollapsed)}>
        <div className={css.label}>{label}</div>
        <div className={cn(css.toggle, isCollapsed && css.reversed)}>▸</div>
      </div>
      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            className={css.content}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className={css.wrapper}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
