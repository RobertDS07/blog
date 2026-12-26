export interface Props {
  id?: string;
  name: string;
  feedback: string;
  photoSrc: string;
  socialMediaData: {
    username: string;
    link: string;
  };
  isToTruncate?: boolean;
}
