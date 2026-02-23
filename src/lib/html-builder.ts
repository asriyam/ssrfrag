import type { CardConfig } from "@/components/funding/cards.config";

interface CardHtmlOptions {
  card: CardConfig;
  baseUrl: string;
}

/**
 * Generate raw HTML for a card without React
 */
export function generateCardHtml({ card, baseUrl }: CardHtmlOptions): string {
  const imageSrc = card.imageSrc.startsWith("http")
    ? card.imageSrc
    : `${baseUrl}${card.imageSrc}`;

  const learnMoreHref = card.learnMoreHref.startsWith("http")
    ? card.learnMoreHref
    : `${baseUrl}${card.learnMoreHref}`;

  return `<div class="flex flex-col bg-white rounded-lg overflow-hidden shadow-md">
  <div class="relative w-full aspect-[4/3]">
    <img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(card.imageAlt)}" class="object-cover w-full h-full" />
  </div>
  <div class="flex flex-col flex-1 p-6 gap-4">
    <h3 class="text-lg font-semibold text-gray-900 leading-snug">${escapeHtml(card.title)}</h3>
    <a href="${escapeHtml(learnMoreHref)}" class="mt-auto inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-5 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-fit">
      Learn More
    </a>
  </div>
</div>`;
}

/**
 * Generate full HTML document with Tailwind CDN
 */
export function generateFragmentHtml({
  card,
  baseUrl,
}: CardHtmlOptions): string {
  const cardHtml = generateCardHtml({ card, baseUrl });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="bg-transparent p-0 m-0">
  ${cardHtml}
</body>
</html>`;
}

/**
 * Escape HTML special characters for safe output
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}
