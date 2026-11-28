import { Breadcrumbs } from "../Breadcrumbs";
import Footer from "../Footer";

type PageLayoutProps = {
  children: React.ReactNode;
};

export const PageLayout = ({ children }: PageLayoutProps) => (
  <main className={`p-6 container`}>
    <Breadcrumbs />
    {children}
    <Footer />
  </main>
);
