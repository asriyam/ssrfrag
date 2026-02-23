export interface CardConfig {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  learnMoreHref: string;
}

export const FUNDING_CARDS: CardConfig[] = [
  {
    id: "grant-support",
    title: "Grant Support Office",
    imageSrc: "/images/grant-support.svg",
    imageAlt: "Students working at laptops in a classroom",
    learnMoreHref: "/funding/grant-support",
  },
  {
    id: "government-contracts",
    title: "State and Local Government Contracts",
    imageSrc: "/images/government-building.svg",
    imageAlt: "A government building with columns",
    learnMoreHref: "/funding/government-contracts",
  },
  {
    id: "payment-solutions",
    title: "Payment Solutions",
    imageSrc: "/images/payment-solutions.svg",
    imageAlt: "Business people collaborating at a laptop",
    learnMoreHref: "/funding/payment-solutions",
  },
];

export function getCardById(id: string): CardConfig | undefined {
  return FUNDING_CARDS.find((card) => card.id === id);
}
