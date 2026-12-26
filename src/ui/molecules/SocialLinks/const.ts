export const SOCIAL_LINKS = [
  {
    text: "GitHub",
    href: import.meta.env.PUCLIC_MY_GITHUB_URL,
    external: true,
  },
  {
    text: "LinkedIn",
    href: import.meta.env.PUCLIC_MY_LINKEDIN_URL,
    external: true,
  },
  { text: "X", href: import.meta.env.PUCLIC_MY_TWITTER_URL, external: true },
  {
    text: "E-mail",
    href: `mailto:${import.meta.env.PUCLIC_MY_EMAIL}`,
    external: false,
  },
  { text: "RSS", href: "/rss.xml", external: false },
];
