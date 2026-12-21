import { revalidateTag, unstable_cache } from "next/cache";
import { getDb } from "@/lib/server/firebase";
import { parseDeck, type Deck, type DeckInput } from "./schema";
import { createDeckRepo, memoryBackend, type DeckRepo } from "./repo";
import { firestoreBackend } from "./firestore-backend";
import { testPresentation } from "./decks/test-presentation";
import { gitGithubGitflow } from "./decks/git-github-gitflow";
import { pythonTyping } from "./decks/python-typing";
import { firebaseVsSupabase } from "./decks/firebase-vs-supabase";
import { ideaMicroSaas } from "./decks/idea-micro-saas";
import { agentsBackendGcp } from "./decks/agents-backend-gcp";
import { juniorsAgents } from "./decks/juniors-agents";

/**
 * Server-side entry point for decks. Public reads are cached per deck and invalidated on save; owner reads and writes
 * go straight to storage. Writes are not exposed anywhere until the owner-only editor routes call them (with auth).
 */

// Seeds are validated once, at module load, so a broken seed fails loudly in dev and in the build.
const seeds: Deck[] = [parseDeck(testPresentation), parseDeck(gitGithubGitflow), parseDeck(pythonTyping), parseDeck(firebaseVsSupabase), parseDeck(ideaMicroSaas), parseDeck(agentsBackendGcp), parseDeck(juniorsAgents)];

let repo: DeckRepo | undefined;
function decks(): DeckRepo {
  if (repo) return repo;
  const db = getDb();
  if (!db && process.env.NODE_ENV === "production") {
    console.warn(
      "[slides] Firebase isn't configured: decks are read from repo seeds and saves last until the server restarts.",
    );
  }
  repo = createDeckRepo(db ? firestoreBackend(db) : memoryBackend(), seeds);
  return repo;
}

export const deckTag = (slug: string) => `deck:${slug}`;
const LIST_TAG = "decks";
// Saves invalidate by tag right away; the hour only bounds how long an entry can outlive a deploy (the data cache
// persists across deployments, so a code or seed change would otherwise never show).
const CACHE_SECONDS = 3600;

const isPublic = (deck: Deck | undefined): deck is Deck =>
  !!deck && deck.status !== "draft";

/** A deck anyone can open: published or unlisted. Drafts stay private. */
export async function getPublicDeck(slug: string): Promise<Deck | undefined> {
  const cached = unstable_cache(
    async () => {
      const deck = await decks().get(slug);
      return isPublic(deck) ? deck : null;
    },
    ["slides", "public-deck", slug],
    { tags: [deckTag(slug)], revalidate: CACHE_SECONDS },
  );
  return (await cached()) ?? undefined;
}

/** Published decks, newest first, for listings and the sitemap. */
export const listPublishedDecks = unstable_cache(
  async (): Promise<Deck[]> =>
    (await decks().list()).filter((deck) => deck.status === "published"),
  ["slides", "published-decks"],
  { tags: [LIST_TAG], revalidate: CACHE_SECONDS },
);

// ── Owner only: callers must have checked the session (requireOwner) ──────────

export const getDeckForOwner = (slug: string) => decks().get(slug);
export const listDecksForOwner = () => decks().list();
export const deckHistory = (slug: string) => decks().history(slug);

export async function saveDeck(
  input: DeckInput,
  expectedVersion: number | null,
): Promise<Deck> {
  const deck = await decks().save(input, expectedVersion);
  revalidateTag(deckTag(deck.slug));
  revalidateTag(LIST_TAG);
  return deck;
}

export async function deleteDeck(slug: string): Promise<void> {
  await decks().remove(slug);
  revalidateTag(deckTag(slug));
  revalidateTag(LIST_TAG);
}
