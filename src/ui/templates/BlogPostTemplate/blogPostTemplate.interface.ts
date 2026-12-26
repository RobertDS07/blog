import type { CollectionEntry } from "astro:content";

import type { Props as PostListItemProps } from "@ui/molecules/PostListItem/postListItem.interface";

export type Props = Omit<CollectionEntry<"posts">, "render"> & {
  minutesToRead: number;
  otherPosts: PostListItemProps[];
};
