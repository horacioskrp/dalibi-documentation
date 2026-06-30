import { Footer, Layout, Navbar } from "nextra-theme-docs";
import { Head } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import "nextra-theme-docs/style.css";

export const metadata = {
  title: {
    default: "Documentation Dalibi",
    template: "%s — Dalibi Docs",
  },
  description:
    "Documentation de Dalibi, logiciel de gestion scolaire open source pour les écoles d'Afrique de l'Ouest.",
};

const navbar = (
  <Navbar
    logo={<span style={{ fontWeight: 700 }}>Dalibi&nbsp;Docs</span>}
    projectLink="https://github.com/horacioskrp/dalibi"
  />
);

const footer = (
  <Footer>
    GPL v3 © {new Date().getFullYear()} Dalibi — Logiciel de gestion scolaire open source.
  </Footer>
);

export default async function RootLayout({ children }) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/horacioskrp/dalibi/tree/main"
          editLink="Modifier cette page sur GitHub"
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
