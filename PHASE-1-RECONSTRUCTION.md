# AquiraCraft source reconstruction · Phase 1

Reconstructed **117 files from 117 marked sections** of `aquiracraft base44.md` on November 28, 2026. The sections contain 8,747 decoded lines in total. The homepage, about page, collection, and product-detail route are present, together with the auth components, UI kit, server entry, integrations, and configuration.

## Source verification

- The input was 398,959 bytes. Its SHA-256 was `731e363e101c4e1e770758f716b244bdbae274007b53a6d2e5ed1fb89a0a2779`.
- An independent comparison read each destination from disk and compared every decoded line, including internal blank lines, indentation, trailing spaces, inline first lines and the final content line. All 117 matched. Every heading produced exactly one destination. There were zero duplicate destinations and zero identical file bodies.
- The export was plain Markdown with a blank physical line between every pair of source rows. Recovery removed that paragraph spacing, decoded the leading `&#x20;` and one layer of Markdown backslash escapes, retained source blank lines inside each section, removed empty padding around sections, and supplied a final newline. This also restored literal backslashes in strings and regular expressions. The dump does not establish the pre-export line endings or the exact number of trailing blank lines in the originals.
- The 112 newly created files use LF. The five existing destinations retained CRLF. The SHA-256 of the on-disk inventory was `4807865dfa072d60ff3a3098fecf5fa3e8f1bf1ec6d95eb3e81df918ba344e81`, calculated by hashing the concatenated UTF-8 lines `<lowercase SHA-256 of file bytes>  <relative/path>\n` in dump order.
- All 107 JavaScript/JSX files, six JSON/JSONC files, and one stylesheet parsed. The other three files are the two Markdown documents and the ignore file. The check resolved 183 local import declarations against case-sensitive paths and checked their named/default imports where applicable. The sole additional local import, `./routeTree.gen` in `src/router.jsx`, refers to TanStack's generated `src/routeTree.gen.ts`.
- All 56 distinct external npm packages directly imported by those files are declared in the recovered manifest. `base44:document` and `cloudflare:workers` are runtime-provided modules. `node:fs` is a Node built-in.

## Heading corrections and source gaps

| Dump heading | Reconstructed destination | Evidence |
| --- | --- | --- |
| `readme.md`, L331 | `README.md` | Existing starter filename and the recovered `AGENTS.md` reference. |
| `agents.md`, L785 | `AGENTS.md` | Its own title and references in the recovered README. |
| `gitignore`, L1081 | `.gitignore` | Git ignore-pattern content and the existing starter path. The inline `# env` belongs to the file. |
| `src/routes/\_\_root.jsx`, L1597 | `src/routes/__root.jsx` | Markdown escaping, TanStack root route, and recovered documentation. The first import shares the heading line. |
| `src/components/auth/authAuthGate.jsx`, L4497 | `src/components/auth/AuthGate.jsx` | The exact path in `src/lib/AuthContext.jsx` and the matching import in the recovered project notes. |
| `base44/entities/User.jsonc{`, L7779 | `base44/entities/User.jsonc` | The opening brace belongs to the schema. The parsed entity identifies itself as `User`. |
| `src/components/ui**/**skeleton.jsx`, L16721 | `src/components/ui/skeleton.jsx` | The exact `@/components/ui/skeleton` import in `sidebar.jsx`. |
| `base44/entities/config.jsonc`, L18159 | `base44/config.jsonc` | Its `site` object declares the installation, build, serve and output settings. Base44 documents this project configuration path in its [CLI link reference](https://docs.base44.com/developers/skills/base44-cli/references/link.md). |

Five `src/lib` headings used semicolons as delimiters (`AuthContext.jsx`, `authReturnTo.js`, `error-capture.js`, `error-capture.server.js`, and `query-client.js`). The `components.json` heading used “file name”. Across the dump, 31 headings carried source on the same line. The inventory includes every one.

The dump supplied no original lockfile, generated route tree, Base44 local app link, environment values, or image/font binaries. The original code references hosted media and fonts. The two product `experienceUrl` fields are empty in the supplied data. Auth components are present, while standalone login, registration, MFA, password-recovery and consent route files appear only as possibilities in the recovered documentation. No section was visibly truncated, and no missing implementation was fabricated. A file omitted from the manual export and never referenced cannot be detected from this input.

## Project files and configuration

Five tracked starter files were replaced with their corresponding recovered sections: `.gitignore`, `README.md`, `eslint.config.js`, `package.json`, and `src/index.css`. The other 112 recovered files were created. The starter versions can be read from Git commit `a39b60a`.

The recovered configurations are `.gitignore`, `package.json`, `vite.config.js`, `wrangler.jsonc`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `jsconfig.json`, `components.json`, and `base44/config.jsonc`. The `User.jsonc` entity definition and both project documents also come from the dump. All retain their recovered contents.

The starter also supplied `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `src/main.tsx`, `src/App.tsx`, `src/App.css`, `src/vite-env.d.ts`, `src/assets/react.svg`, and `public/vite.svg`. These pre-existing files are separate from the 117. The recovered SSR entry is `src/routes/__root.jsx`. The checkout already contained an untracked `.vite/` cache and an installed `node_modules/` directory.

A newly resolved `package-lock.json` replaces the Vite 6 starter lock. The original Base44 lockfile was unavailable. The generated lock records a local resolution of exactly the 70 dependency and 11 dev-dependency declarations in the recovered `package.json`, including its original `undici` override. This report is a separate Phase 1 artifact.

## Local verification

Package installation is in progress. This section will be updated with the local run result.

## Recovered project tree

Each file appears once below. `L` marks the one-based heading line in the supplied dump. Local verification artifacts and starter files are accounted for separately.

```text
./
├── .gitignore  [L1081]
├── AGENTS.md  [L785]
├── components.json  [L731]
├── eslint.config.js  [L679]
├── jsconfig.json  [L649]
├── package.json  [L441]
├── postcss.config.js  [L421]
├── README.md  [L331]
├── tailwind.config.js  [L125]
├── vite.config.js  [L21]
├── wrangler.jsonc  [L1]
├── base44/
│   ├── config.jsonc  [L18159]
│   └── entities/
│       └── User.jsonc  [L7779]
└── src/
    ├── index.css  [L1269]
    ├── router.jsx  [L1217]
    ├── server.js  [L1179]
    ├── start.js  [L1153]
    ├── api/
    │   └── base44Client.js  [L4385]
    ├── components/
    │   ├── DefaultCatchBoundary.jsx  [L4407]
    │   ├── NotFound.jsx  [L4451]
    │   ├── auth/
    │   │   ├── AuthGate.jsx  [L4497]
    │   │   ├── AuthLayout.jsx  [L4573]
    │   │   ├── ConsentPage.jsx  [L4615]
    │   │   ├── ForgotPasswordPage.jsx  [L5131]
    │   │   ├── GoogleIcon.jsx  [L5249]
    │   │   ├── LoginPage.jsx  [L5273]
    │   │   ├── MfaFlow.jsx  [L5437]
    │   │   ├── MfaManage.jsx  [L5681]
    │   │   ├── MfaMethodSetup.jsx  [L5963]
    │   │   ├── MfaPage.jsx  [L6341]
    │   │   ├── MfaParts.jsx  [L6597]
    │   │   ├── parts.jsx  [L7103]
    │   │   ├── RegisterPage.jsx  [L7243]
    │   │   ├── ResetPasswordPage.jsx  [L7583]
    │   │   └── UserNotRegistered.jsx  [L7741]
    │   ├── home/
    │   │   ├── BrandStory.jsx  [L7819]
    │   │   ├── CollectionShowcase.jsx  [L7999]
    │   │   ├── Hero.jsx  [L8087]
    │   │   └── Process.jsx  [L8391]
    │   ├── site/
    │   │   ├── Footer.jsx  [L8509]
    │   │   ├── Header.jsx  [L8717]
    │   │   ├── PageIntro.jsx  [L8845]
    │   │   ├── PortalCta.jsx  [L8895]
    │   │   ├── ProductCard.jsx  [L8999]
    │   │   └── SiteChrome.jsx  [L9175]
    │   └── ui/
    │       ├── accordion.jsx  [L9203]
    │       ├── alert-dialog.jsx  [L9289]
    │       ├── alert.jsx  [L9489]
    │       ├── aspect-ratio.jsx  [L9587]
    │       ├── avatar.jsx  [L9603]
    │       ├── badge.jsx  [L9679]
    │       ├── breadcrumb.jsx  [L9753]
    │       ├── button.jsx  [L9943]
    │       ├── calendar.jsx  [L10045]
    │       ├── card.jsx  [L10193]
    │       ├── carousel.jsx  [L10299]
    │       ├── chart.jsx  [L10691]
    │       ├── checkbox.jsx  [L11315]
    │       ├── collapsible.jsx  [L11365]
    │       ├── command.jsx  [L11393]
    │       ├── context-menu.jsx  [L11631]
    │       ├── dialog.jsx  [L11949]
    │       ├── drawer.jsx  [L12147]
    │       ├── dropdown-menu.jsx  [L12337]
    │       ├── form.jsx  [L12655]
    │       ├── hover-card.jsx  [L12929]
    │       ├── image-helpers.js  [L12985]
    │       ├── image.jsx  [L13209]
    │       ├── input-otp.jsx  [L13439]
    │       ├── input.jsx  [L13551]
    │       ├── label.jsx  [L13595]
    │       ├── menubar.jsx  [L13633]
    │       ├── navigation-menu.jsx  [L14039]
    │       ├── pagination.jsx  [L14253]
    │       ├── popover.jsx  [L14459]
    │       ├── progress.jsx  [L14517]
    │       ├── radio-group.jsx  [L14569]
    │       ├── resizable.jsx  [L14631]
    │       ├── responsive-image.jsx  [L14721]
    │       ├── scroll-area.jsx  [L14857]
    │       ├── select.jsx  [L14939]
    │       ├── separator.jsx  [L15187]
    │       ├── sheet.jsx  [L15239]
    │       ├── sidebar.jsx  [L15463]
    │       ├── skeleton.jsx  [L16721]
    │       ├── slider.jsx  [L16757]
    │       ├── sonner.jsx  [L16805]
    │       ├── switch.jsx  [L16869]
    │       ├── table.jsx  [L16919]
    │       ├── tabs.jsx  [L17097]
    │       ├── textarea.jsx  [L17185]
    │       ├── toast.jsx  [L17227]
    │       ├── toaster.jsx  [L17435]
    │       ├── toggle-group.jsx  [L17505]
    │       ├── toggle.jsx  [L17599]
    │       ├── tooltip.jsx  [L17679]
    │       ├── use-responsive-image.jsx  [L17741]
    │       └── use-toast.jsx  [L17825]
    ├── data/
    │   └── products.js  [L4175]
    ├── hooks/
    │   ├── use-mobile.jsx  [L4067]
    │   └── use-size.jsx  [L4111]
    ├── lib/
    │   ├── ai.server.js  [L2697]
    │   ├── app-params.js  [L2723]
    │   ├── auth-middleware.js  [L2769]
    │   ├── AuthContext.jsx  [L2893]
    │   ├── authMfa.js  [L3039]
    │   ├── authMfaFlow.js  [L3149]
    │   ├── authReturnTo.js  [L3449]
    │   ├── error-capture.js  [L3569]
    │   ├── error-capture.server.js  [L3651]
    │   ├── query-client.js  [L4019]
    │   └── utils.js  [L4045]
    └── routes/
        ├── __root.jsx  [L1597]
        ├── about.jsx  [L1729]
        ├── index.jsx  [L2019]
        ├── products.$slug.jsx  [L2099]
        └── products.index.jsx  [L2507]
```
