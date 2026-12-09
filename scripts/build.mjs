import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const project = new URL("../", import.meta.url);
const source = new URL("src/", project);
const output = new URL("dist/", project);
const escape = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

let page = await readFile(new URL("index.html", source), "utf8");
const assets = [
  "styles.css",
  "theme.js",
  "main.js",
  "assets/favicon.png",
  "assets/fonts/plus-jakarta-sans.woff2",
  "assets/fonts/OFL.txt",
  "assets/social-preview.png",
  "assets/projects/rent-a-ride-catalog.webp",
  "assets/projects/manito-health-staff-navigation.webp",
];

async function hasAsset(asset) {
  try {
    await readFile(new URL(asset, source));
    return true;
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

const profile = "assets/profile/profile.webp";
if (await hasAsset(profile)) {
  assets.push(profile);
  page = page.replace(
    "<!-- profile-portrait -->",
    `<img class="portrait" src="./${profile}" width="768" height="768" alt="Portrait of Mark Ian Daguiso">`,
  );
}

const resume = "assets/resume/mark-ian-daguiso-resume.pdf";
if (await hasAsset(resume)) {
  assets.push(resume);
  page = page.replace(
    "<!-- resume-link -->",
    `<a class="text-link" href="./${resume}">Résumé (PDF)</a>`,
  );
}

const certificates = JSON.parse(
  await readFile(new URL("certificates.json", source), "utf8"),
);
const cards = certificates.map(
  ({ title, issuer, date, description, image }) => {
    if (
      ![title, issuer, date, description].every(
        (value) => typeof value === "string" && value.trim(),
      )
    ) {
      throw new Error(
        "Each certificate needs a title, issuer, date, and description.",
      );
    }
    if (!/^[a-z0-9][a-z0-9-]*\.(webp|png|jpg)$/.test(image)) {
      throw new Error(
        "Use a lowercase certificate image filename with a supported extension.",
      );
    }
    const path = `assets/certificates/${image}`;
    assets.push(path);
    return `<article><h3>${escape(title)}</h3><p>${escape(issuer)} · ${escape(date)}</p>
    <p>${escape(description)}</p>
    <a href="./${path}"><img class="certificate-image" src="./${path}" loading="lazy"
       alt="${escape(`View certificate: ${title}`)}"></a></article>`;
  },
);
page = page.replace("<!-- certificates -->", cards.join("\n"));

const siteUrl = process.env.PORTFOLIO_SITE_URL;
if (siteUrl) {
  const base = new URL(siteUrl);
  if (
    base.protocol !== "https:" ||
    !base.pathname.endsWith("/") ||
    base.search ||
    base.hash ||
    base.username ||
    base.password
  ) {
    throw new Error(
      "PORTFOLIO_SITE_URL must be a clean HTTPS URL with a trailing slash.",
    );
  }
  const canonical = escape(base.href);
  const preview = escape(new URL("assets/social-preview.png", base).href);
  page = page.replace(
    "<!-- site-url -->",
    [
      `<link rel="canonical" href="${canonical}">`,
      `<meta property="og:url" content="${canonical}">`,
      `<meta property="og:image" content="${preview}">`,
      `<meta name="twitter:image" content="${preview}">`,
    ].join("\n    "),
  );
}

page = page.replace(
  /<!-- (?:site-url|resume-link|rental-repository|profile-portrait) -->/g,
  "",
);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await writeFile(new URL("index.html", output), page);
await writeFile(new URL(".nojekyll", output), "");

for (const asset of new Set(assets)) {
  const destination = new URL(asset, output);
  await mkdir(new URL("./", destination), { recursive: true });
  await copyFile(new URL(asset, source), destination);
}
