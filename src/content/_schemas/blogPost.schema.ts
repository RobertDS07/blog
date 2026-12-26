import { z, reference } from "astro:content";

const blogPostSchema = z.object({
  title: z.string(),
  description: z.string(),
  imageUrl: z.string().optional(),
  tags: z.array(z.string()).default([]),
  timeToReadInMinutes: z.number().optional(),
  relatedPosts: z.array(reference("posts")).optional(),
  createdAt: z.string(),
  draft: z.boolean().default(false),
});

export default blogPostSchema;
