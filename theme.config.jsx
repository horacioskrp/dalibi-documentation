const Logo = () => (
  <span className="dalibi-logo" style={{ display: "inline-flex", alignItems: "center" }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/dalibi.svg" alt="Dalibi" className="dalibi-logo-light" style={{ height: 26, width: "auto" }} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/dalibi-blanc.svg" alt="Dalibi" className="dalibi-logo-dark" style={{ height: 26, width: "auto" }} />
  </span>
);

export default {
  logo: <Logo />,
  project: {
    link: "https://github.com/horacioskrp/dalibi",
  },
  docsRepositoryBase: "https://github.com/horacioskrp/dalibi/tree/main",
  footer: {
    content: "GPL v3 © Dalibi — Logiciel de gestion scolaire open source.",
  },
  editLink: {
    content: "Modifier cette page sur GitHub",
  },
  feedback: {
    content: null,
  },
  toc: {
    title: "Sur cette page",
  },
  search: {
    placeholder: "Rechercher dans la documentation…",
  },
  // Bascule clair / sombre (icône dans la barre latérale).
  darkMode: true,
  nextThemes: {
    defaultTheme: "light",
  },
  i18n: [],
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="Documentation Dalibi" />
      <meta
        property="og:description"
        content="Documentation de Dalibi, logiciel de gestion scolaire open source."
      />
      <style>{`
        .dalibi-logo-dark { display: none; }
        html.dark .dalibi-logo-dark { display: inline-block; }
        html.dark .dalibi-logo-light { display: none; }
      `}</style>
    </>
  ),
};
