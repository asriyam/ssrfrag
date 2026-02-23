import Image from "next/image";
import type { CardConfig } from "./cards.config";

interface FundingCardProps {
  card: CardConfig;
  fragmentMode?: boolean;
}

export function FundingCard({ card, fragmentMode = false }: FundingCardProps) {
  return (
    <div className="flex flex-col bg-white rounded-lg overflow-hidden shadow-md">
      <div className="relative w-full aspect-[4/3]">
        {fragmentMode ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={card.imageSrc}
            alt={card.imageAlt}
            className="object-cover w-full h-full"
          />
        ) : (
          <Image
            src={card.imageSrc}
            alt={card.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        )}
      </div>
      <div className="flex flex-col flex-1 p-6 gap-4">
        <h3 className="text-lg font-semibold text-gray-900 leading-snug">
          {card.title}
        </h3>
        <a
          href={card.learnMoreHref}
          className="mt-auto inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-5 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-fit"
        >
          Learn More
        </a>
      </div>
    </div>
  );
}
