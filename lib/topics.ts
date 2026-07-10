// Short display labels for the small badge/pill contexts (article cards, list
// rows, detail header) where the full topic string wraps awkwardly. Filter
// buttons and body copy keep the full topic name. Display-only — frontmatter
// `topic` values are unchanged.
const TOPIC_BADGE_LABELS: Record<string, string> = {
  "GDPR & Data Privacy": "GDPR & Privacy",
  "E-Commerce & Consumer Protection": "E-Commerce",
};

export function topicBadgeLabel(topic: string): string {
  return TOPIC_BADGE_LABELS[topic] ?? topic;
}
