import { getCollection, type CollectionEntry } from "astro:content";

import { toDate } from "./date";
import { readingTimeInMinutes } from "./readingTime";

export type Post = CollectionEntry<"posts">;

export const SHOW_DRAFTS =
  import.meta.env.DEV || process.env.SHOW_DRAFTS === "true";

export const getPosts = async () => {
  const posts = await getCollection(
    "posts",
    ({ data }) => SHOW_DRAFTS || !data.draft,
  );

  return posts.sort(
    (postA, postB) =>
      toDate(postB.data.createdAt).getTime() -
      toDate(postA.data.createdAt).getTime(),
  );
};

export const getMinutesToRead = (post: Post) =>
  post.data.timeToReadInMinutes ?? readingTimeInMinutes(post.body ?? "");

export const toListItem = (post: Post) => ({
  title: post.data.title,
  summary: post.data.description,
  articleSlug: post.slug,
  createdAt: post.data.createdAt,
  minutesToRead: getMinutesToRead(post),
  isDraft: post.data.draft,
});
