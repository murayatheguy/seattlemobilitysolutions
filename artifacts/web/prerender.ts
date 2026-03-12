import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ROUTES = [
  { url: "/", file: "index.html" },
  { url: "/services", file: "services/index.html" },
  { url: "/about", file: "about/index.html" },
  { url: "/contact", file: "contact/index.html" },
  { url: "/why-choose-us", file: "why-choose-us/index.html" },
  { url: "/rentals", file: "rentals/index.html" },
];

// react-helmet-async prepends head tags before actual body content in SSR output.
// Extract them by splitting at the first element tag that is NOT a head tag.
function extractHeadTags(html: string): { headTags: string; bodyHtml: string } {
  // Head-safe tags: link, meta, title, style, script
  // Body starts at first div, nav, header, main, section, footer, span, p, h1-h6, ul, article, etc.
  // Use exact tag names with word boundaries (avoid matching <link> via <li, etc.)
  const bodyStartRe = /<(div|nav|header|main|section|footer|article|h1|h2|h3|h4|h5|h6|figure|aside)[\s>]/;
  const match = bodyStartRe.exec(html);
  if (match) {
    const headTags = html.slice(0, match.index);
    const bodyHtml = html.slice(match.index);
    return { headTags, bodyHtml };
  }
  return { headTags: "", bodyHtml: html };
}

async function prerender() {
  const distDir = path.resolve(__dirname, "dist/public");
  const ssrDir = path.resolve(__dirname, "dist/server");

  // Use the SOURCE index.html as template (Vite strips HTML comments from built output)
  const sourceTemplatePath = path.resolve(__dirname, "index.html");
  const distTemplatePath = path.join(distDir, "index.html");

  // Read the dist index.html to get the correct asset hashes, then reconstruct
  // by merging source template placeholders with dist asset tags
  const distHtml = fs.readFileSync(distTemplatePath, "utf-8");
  const sourceHtml = fs.readFileSync(sourceTemplatePath, "utf-8");

  // Extract asset tags from the built file (script + link for CSS)
  const assetTagMatch = distHtml.match(/((?:<script[^>]*crossorigin[^>]*><\/script>|<link[^>]*crossorigin[^>]*>)\s*)+/);
  const assetTags = assetTagMatch ? assetTagMatch[0] : "";

  // Build the SSR template from source (with comments) but using dist asset paths
  const rawTemplate = sourceHtml
    .replace(/<script type="module" src="[^"]*"><\/script>/, assetTags.trim());

  const { render } = await import(path.join(ssrDir, "entry-server.js") + "?t=" + Date.now());

  for (const route of ROUTES) {
    const { html: rawHtml } = render(route.url);

    const { headTags, bodyHtml } = extractHeadTags(rawHtml);

    let template = rawTemplate;

    // Strip static fallback tags that per-page Helmet tags will replace.
    // Use global multiline-safe regex (dot matches \n via [\s\S] is not needed here,
    // [^<] stops at tag boundary which works fine across lines)
    template = template.replace(/<title>[\s\S]*?<\/title>/g, "");
    template = template.replace(/<meta\s+name="description"[^>]*>/g, "");
    template = template.replace(/<meta\s+property="og:title"[^>]*>/g, "");
    template = template.replace(/<meta\s+property="og:description"[^>]*>/g, "");

    // Inject per-page head tags and body HTML
    // Use split/join to avoid $-character issues in replacement strings
    const inject = (tpl: string, marker: string, value: string) =>
      tpl.split(marker).join(value);

    template = inject(template, "<!--app-head-title-->", headTags ? `\n    ${headTags}` : "");
    template = inject(template, "<!--app-head-meta-->", "");
    template = inject(template, "<!--app-html-->", bodyHtml);

    const outPath = path.join(distDir, route.file);
    const outDir = path.dirname(outPath);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(outPath, template);
    console.log(`Pre-rendered: ${route.url} → ${route.file}`);
    if (headTags) {
      const titleMatch = headTags.match(/<title>([^<]*)<\/title>/);
      console.log(`  Title: ${titleMatch ? titleMatch[1] : "(none found in head tags)"}`);
    }
  }

  console.log("Pre-rendering complete.");
}

prerender().catch((err) => {
  console.error("Pre-render failed:", err);
  process.exit(1);
});
