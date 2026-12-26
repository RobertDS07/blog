import rss from "@astrojs/rss";
import type { APIContext } from "astro";

import { toDate } from "@utils/date";
import { getPosts } from "@utils/posts";

export const GET = async (context: APIContext) => {
  const posts = await getPosts();

  return rss({
    title: "Robert Damaceno",
    description:
      "Textos sobre IA no fluxo de desenvolvimento, code review, arquitetura e liderança técnica.",
    site: context.site ?? context.url.origin,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: toDate(post.data.createdAt),
      link: `/blog/${post.slug}/`,
      categories: post.data.tags,
    })),
    customData: "<language>pt-br</language>",
  });
};
