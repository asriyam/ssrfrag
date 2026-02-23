import { FundingSection } from "@/components/funding/FundingSection";

export const dynamic = "force-dynamic";

export default function FundingPage() {
  return (
    <div className="flex flex-col">
      <FundingSection />
    </div>
  );
}
