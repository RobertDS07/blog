import { type Props as FeedbackCardProps } from "@ui/molecules/FeedbackCard/feedbackCard.interface";

import type { Props as PostListProps } from "@ui/organisms/PostList/postList.interface";

export interface Props {
  articles: PostListProps["posts"];
  feedbacks: FeedbackCardProps[];
}
