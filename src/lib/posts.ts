import { type CollectionEntry, getCollection } from "astro:content";

/** All blog posts, newest first. */
export async function getPosts() {
  const posts = await getCollection("posts");
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Estimated reading time in minutes (~220 words per minute), at least 1. */
export function readingTime(post: CollectionEntry<"posts">) {
  const words = (post.body ?? "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
