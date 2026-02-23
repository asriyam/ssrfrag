import { FundingCard } from "./FundingCard";
import { FUNDING_CARDS } from "./cards.config";

export function FundingSection() {
  return (
    <section className="w-full bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-10">
        {/* Heading block */}
        <div className="text-center max-w-3xl flex flex-col gap-4">
          <h2 className="text-3xl font-bold text-gray-900 leading-tight">
            Funding you need to fulfill your mission
          </h2>
          <p className="text-base text-gray-600">
            Drive innovation with flexible payment options that keep technology
            within reach for every classroom
          </p>
        </div>

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {FUNDING_CARDS.map((card) => (
            <FundingCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
