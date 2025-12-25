import { routes } from "app/router/routes";
import { Link } from "react-router";
import css from "./styles.module.scss";

export function Footer() {
  return (
    <div className={css.footer}>
      <div className={css.top}>
        <div className={css.column}>
          <div className={css.heading}>Контакты</div>
          <div className={css.info}>
            <div className={css.address}>
              ООО «Курганский завод механической обработки» Юридический адрес:
              г. Курган, ул. 2-я Часовая, д. 50
            </div>
            <div className={css.contacts}>
              <div className={css.contact}>
                <span className={css.label}>Тел.:</span>
                <a
                  className={css.value}
                  itemProp="telephone"
                  href="tel:+73522443910"
                >
                  +7 (3522) 44-39-10
                </a>
              </div>
              <div className={css.contact}>
                <span className={css.label}>Email:</span>
                <a
                  className={css.value}
                  itemProp="telephone"
                  href="mailto:zmo45@inbox.ru"
                >
                  zmo45@inbox.ru
                </a>
              </div>
            </div>
            <div className={css.tax}>ИНН/КПП: [4501159102]/[450101001]</div>
          </div>
        </div>
        <div className={css.column}>
          <div className={css.heading}>О компании</div>
          <div className={css.description}>
            Производим редукторы и приводы для трубопроводной арматуры: серийные
            РН-2 - РН-32, P1MO, P2MO, РПМО1-1000. Поставка по РФ, техподдержка,
            документы.
          </div>
          <div className={css.links}>
            <Link to={routes.catalog}>Продукция</Link>
            <Link to="">Цены</Link>
            <Link to="">Качество</Link>
            <Link to={routes.about}>Лицензии и сертификаты</Link>
            <Link to={routes.contacts}>Контакты</Link>
          </div>
        </div>
      </div>
      <div className={css.bottom}>
        <div className={css.notice}>
          ООО «Курганский завод механической обработки»,{" "}
          <span className={css.year}>{new Date().getFullYear()}</span>
        </div>
        <div className={css.legal}>
          <a href="">Политика конфиденциальности</a>
          <span>·</span>
          <a href="">Пользовательское соглашение</a>
          <span>·</span>
          <a href="">Реквизиты</a>
        </div>
      </div>
    </div>
  );
}
