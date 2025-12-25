import { Footer } from "app/footer";
import { Header } from "app/header";
import css from "./styles.module.scss";

type IBaseLayoutProps = React.PropsWithChildren;

export function BaseLayout({ children }: IBaseLayoutProps) {
  return (
    <div className={css.baseLayout}>
      <Header />
      <main className={css.content}>{children}</main>
      <Footer />
    </div>
  );
}
