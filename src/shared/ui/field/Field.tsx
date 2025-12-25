import css from "./styles.module.scss";

interface IFieldProps extends React.PropsWithChildren {
  label: string;
  required?: boolean;
}

export function Field({ label, required, children }: IFieldProps) {
  return (
    <div className={css.field}>
      <div className={css.label}>
        {label} {required ? <span>*</span> : <span>(необязательно)</span>}
      </div>
      {children}
    </div>
  );
}
