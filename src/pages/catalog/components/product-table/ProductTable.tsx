import type { JSX } from "react";
import css from "./styles.module.scss";

interface IProductTableProps {
  table: JSX.Element;
}

export function ProductTable({ table }: IProductTableProps) {
  return <div className={css.productTable}>{table}</div>;
}
