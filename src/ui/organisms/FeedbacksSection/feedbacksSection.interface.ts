import { type Props as FeedbackCardProps } from "@ui/molecules/FeedbackCard/feedbackCard.interface";

export interface Props {
  feedbacks: Array<
    Pick<
      FeedbackCardProps,
      "feedback" | "name" | "photoSrc" | "socialMediaData"
    >
  >;
}
