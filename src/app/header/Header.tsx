import { routes } from "app/router/routes";
import { Link } from "react-router";
import { Button } from "shared/ui/button";
import css from "./styles.module.scss";

export function Header() {
  return (
    <div className={css.header}>
      <Link to={routes.home} className={css.logo}>
        <div className={css.icon} />
        <span className={css.label}>ЗМО</span>
      </Link>
      <div className={css.navigation}>
        <Link to={routes.about} className={css.item}>
          О компании
        </Link>
        <Link to={routes.catalog} className={css.item}>
          Редукторы
        </Link>
        <Link to={routes.contacts} className={css.item}>
          Контакты
        </Link>
      </div>
      <div className={css.actions}>
        <Button>Перезвоните мне</Button>
      </div>
    </div>
  );
}
