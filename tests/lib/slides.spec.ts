import { test, expect } from "@playwright/test";
import { deckSchema } from "../../src/features/slides/schema";
import { stepCount } from "../../src/features/slides/steps";
import { ACCENT_PRESETS, accentTokens, contrast, hexToRgb } from "../../src/features/slides/theme";
import { testPresentation } from "../../src/features/slides/decks/test-presentation";
import { toDeckSummary } from "../../src/features/slides/summary";
import { gitGithubGitflow } from "../../src/features/slides/decks/git-github-gitflow";
import { pythonTyping } from "../../src/features/slides/decks/python-typing";
import { firebaseVsSupabase } from "../../src/features/slides/decks/firebase-vs-supabase";
import { ideaMicroSaas } from "../../src/features/slides/decks/idea-micro-saas";
import { agentsBackendGcp } from "../../src/features/slides/decks/agents-backend-gcp";
import { juniorsAgents } from "../../src/features/slides/decks/juniors-agents";

// Code-only checks (no page): the deck contract and the accent math behind every deck's colors.

test.describe("Deck schema", () => {
  for (const talk of [gitGithubGitflow, pythonTyping, firebaseVsSupabase, ideaMicroSaas, agentsBackendGcp, juniorsAgents]) {
    test(`the ${talk.slug} talk seed is valid and starts as a draft`, () => {
      const result = deckSchema.safeParse(talk);
      expect(result.success, result.success ? "" : JSON.stringify(result.error.issues)).toBe(true);
      expect(talk.status).toBe("draft");
      // The English translation covers every slide that has text of its own.
      const deck = deckSchema.parse(talk);
      const untranslated = deck.slides.filter((slide) => !deck.translations?.en?.slides[slide.id]).map((slide) => slide.id);
      expect(untranslated).toEqual([]);
    });
  }

  test("the seed deck is valid", () => {
    const deck = deckSchema.parse(testPresentation);
    expect(deck.slides.length).toBeGreaterThan(0);
  });

  test("rejects unknown layouts, duplicate ids, bad icons and foreign embeds", () => {
    const base = { ...testPresentation, slides: [...testPresentation.slides] };
    expect(deckSchema.safeParse({ ...base, slides: [{ id: "x", layout: "canvas" }] }).success).toBe(false);
    expect(deckSchema.safeParse({ ...base, slides: [base.slides[0], base.slides[0]] }).success).toBe(false);
    expect(
      deckSchema.safeParse({ ...base, slides: [{ id: "i", layout: "icons-grid", title: "T", items: [{ icon: "Not An Icon", title: "a" }, { icon: "keyboard", title: "b" }] }] }).success,
    ).toBe(false);
    expect(deckSchema.safeParse({ ...base, slides: [{ id: "e", layout: "embed", url: "https://evil.example/x" }] }).success).toBe(false);
    expect(deckSchema.safeParse({ ...base, slides: [{ id: "e", layout: "embed", url: "https://www.youtube-nocookie.com/embed/abcdefghijk" }] }).success).toBe(true);
    expect(deckSchema.safeParse({ ...base, slug: "Not A Slug" }).success).toBe(false);
    expect(deckSchema.safeParse({ ...base, accent: "blue" }).success).toBe(false);
  });

  test("build steps count list items only when build is on", () => {
    const deck = deckSchema.parse(testPresentation);
    const goals = deck.slides.find((slide) => slide.id === "goals")!;
    expect(stepCount(goals)).toBe(4);
    expect(stepCount({ ...goals, build: false })).toBe(0);
    expect(stepCount(deck.slides[0])).toBe(0);
  });
});

test.describe("Accent tokens", () => {
  const grounds = { light: hexToRgb("#f5f5f7"), dark: hexToRgb("#242426") } as const;
  const accents = [...Object.values(ACCENT_PRESETS), "#facc15", "#22d3ee", "#1e1b4b", "#ff00ff"];

  for (const accent of accents) {
    for (const theme of ["light", "dark"] as const) {
      test(`${accent} on ${theme}: ink passes AA and text on the fill reads`, () => {
        const { primary, ink, foreground } = accentTokens(accent, theme);
        expect(contrast(ink, grounds[theme])).toBeGreaterThanOrEqual(4.5);
        expect(contrast(foreground, primary)).toBeGreaterThanOrEqual(3);
      });
    }
  }

  test("the brand amber keeps its hand-tuned tokens", () => {
    expect(accentTokens("#D97706", "light").ink).toEqual([168, 75, 10]);
    expect(accentTokens("#d97706", "dark").ink).toEqual([232, 137, 12]);
  });

  test("a fill too faint for its ground is flagged", () => {
    expect(accentTokens("#fef9c3", "light").warning).toBe("low-fill-contrast");
    expect(accentTokens("#2563eb", "light").warning).toBeUndefined();
  });
});

test.describe("Deck summaries", () => {
  test("carry the talk's first statement as the card, without speaker notes, and nothing else of the deck", () => {
    const deck = deckSchema.parse(testPresentation);
    const summary = toDeckSummary(deck);
    // The title slide would repeat the card's own title, so the card shows the talk's hook instead.
    expect(summary.cover.id).toBe("why");
    expect(summary.cover).not.toHaveProperty("notes");
    for (const other of deck.slides.filter((slide) => slide.id !== "why")) {
      expect(JSON.stringify(summary)).not.toContain(`"id":"${other.id}"`);
    }
  });

  test("fall back to a quote or figures, then to the title slide", () => {
    const deck = deckSchema.parse(testPresentation);
    const noStatement = { ...deck, slides: deck.slides.filter((slide) => slide.layout !== "statement") };
    expect(toDeckSummary(noStatement).cover.layout).toBe("quote");
    const onlyCover = { ...deck, slides: deck.slides.slice(0, 2) };
    expect(toDeckSummary(onlyCover).cover.id).toBe(deck.slides[0].id);
  });
});

test.describe("Diagram slides", () => {
  const withSvg = (svg: string) => ({
    ...testPresentation,
    slides: [{ id: "d", layout: "diagram", source: "flowchart LR\n  A --> B", svg }],
  });

  test("accept a rendered SVG", () => {
    expect(deckSchema.safeParse(withSvg('<svg xmlns="http://www.w3.org/2000/svg"><g><text>A</text></g></svg>')).success).toBe(true);
  });

  test("refuse anything that could run code", () => {
    for (const svg of [
      "<svg><script>alert(1)</script></svg>",
      '<svg><g onclick="alert(1)"/></svg>',
      '<svg><a href="javascript:alert(1)"><text>x</text></a></svg>',
      '<svg><foreignObject><iframe src="https://evil.example"/></foreignObject></svg>',
      "<div>not an svg</div>",
    ]) {
      expect(deckSchema.safeParse(withSvg(svg)).success, svg).toBe(false);
    }
  });
});
