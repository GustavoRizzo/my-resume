// @vitest-environment node
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import OldResume from "./OldResume.astro";

const render = async (lang: "en" | "pt") => {
  const container = await AstroContainer.create();
  return container.renderToString(OldResume, { props: { lang } });
};

describe("OldResume.astro", () => {
  it("renders a trigger that controls a labelled dialog", async () => {
    const html = await render("en");
    expect(html).toMatch(/<button[^>]*aria-haspopup="dialog"[^>]*aria-controls="old-resume-en"/);
    expect(html).toMatch(/<dialog id="old-resume-en"[^>]*aria-labelledby="old-resume-en-title"/);
    expect(html).toContain('id="old-resume-en-title"');
  });

  it("names the hidden trigger for assistive tech, per language", async () => {
    expect(await render("en")).toContain('aria-label="psst… a secret: my old creative résumé"');
    const pt = await render("pt");
    expect(pt).toContain('aria-label="psiu… um segredo: meu antigo currículo criativo"');
    expect(pt).toContain("curriculo_FINAL_v3_agoravai.gif");
  });

  it("serves the animated GIF lazily, with intrinsic size and alt text", async () => {
    const html = await render("en");
    const img = html.match(/<img[^>]*>/)?.[0] ?? "";
    expect(img).toMatch(/src="[^"?]*\.gif[?"]/);
    expect(img).toContain('loading="lazy"');
    expect(img).toMatch(/width="\d+"/);
    expect(img).toMatch(/height="\d+"/);
    expect(img).toMatch(/alt="My old creative résumé[^"]*black bars\."/);
  });
});
