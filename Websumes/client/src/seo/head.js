const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const serializeSchema = (schema) =>
  JSON.stringify(schema).replace(/</g, "\\u003c");

export function getSeoHeadMarkup(config) {
  if (!config) return "";

  const tags = [
    `<title>${escapeHtml(config.title)}</title>`,
    `<meta name="description" content="${escapeHtml(config.description)}" data-seo-prerender="true">`,
    `<meta name="robots" content="${escapeHtml(config.robots)}" data-seo-prerender="true">`,
    `<link rel="canonical" href="${escapeHtml(config.canonical)}" data-seo-prerender="true">`,
    `<meta property="og:type" content="website" data-seo-prerender="true">`,
    `<meta property="og:url" content="${escapeHtml(config.canonical)}" data-seo-prerender="true">`,
    `<meta property="og:title" content="${escapeHtml(config.ogTitle)}" data-seo-prerender="true">`,
    `<meta property="og:description" content="${escapeHtml(config.ogDescription)}" data-seo-prerender="true">`,
    `<meta property="og:image" content="${escapeHtml(config.ogImage)}" data-seo-prerender="true">`,
    `<meta name="twitter:card" content="${escapeHtml(config.twitterCard)}" data-seo-prerender="true">`,
    `<meta name="twitter:title" content="${escapeHtml(config.ogTitle)}" data-seo-prerender="true">`,
    `<meta name="twitter:description" content="${escapeHtml(config.ogDescription)}" data-seo-prerender="true">`,
    `<meta name="twitter:image" content="${escapeHtml(config.ogImage)}" data-seo-prerender="true">`,
  ];

  for (const schema of config.schema || []) {
    tags.push(
      `<script type="application/ld+json" data-seo-prerender="true">${serializeSchema(schema)}</script>`
    );
  }

  return tags.join("\n    ");
}

function appendManagedElement(tagName, attributes, textContent = "") {
  const element = document.createElement(tagName);
  element.setAttribute("data-seo-managed", "true");

  for (const [key, value] of Object.entries(attributes)) {
    if (value == null) continue;
    element.setAttribute(key, value);
  }

  if (textContent) {
    element.textContent = textContent;
  }

  document.head.appendChild(element);
}

export function applySeoToDocument(config) {
  if (typeof document === "undefined" || !config) return;

  document.title = config.title;
  document
    .querySelectorAll("[data-seo-managed]")
    .forEach((element) => element.remove());

  appendManagedElement("meta", {
    name: "description",
    content: config.description,
  });
  appendManagedElement("meta", {
    name: "robots",
    content: config.robots,
  });
  appendManagedElement("link", {
    rel: "canonical",
    href: config.canonical,
  });
  appendManagedElement("meta", {
    property: "og:type",
    content: "website",
  });
  appendManagedElement("meta", {
    property: "og:url",
    content: config.canonical,
  });
  appendManagedElement("meta", {
    property: "og:title",
    content: config.ogTitle,
  });
  appendManagedElement("meta", {
    property: "og:description",
    content: config.ogDescription,
  });
  appendManagedElement("meta", {
    property: "og:image",
    content: config.ogImage,
  });
  appendManagedElement("meta", {
    name: "twitter:card",
    content: config.twitterCard,
  });
  appendManagedElement("meta", {
    name: "twitter:title",
    content: config.ogTitle,
  });
  appendManagedElement("meta", {
    name: "twitter:description",
    content: config.ogDescription,
  });
  appendManagedElement("meta", {
    name: "twitter:image",
    content: config.ogImage,
  });

  for (const schema of config.schema || []) {
    appendManagedElement(
      "script",
      { type: "application/ld+json" },
      serializeSchema(schema)
    );
  }
}
