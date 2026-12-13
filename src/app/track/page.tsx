import SectionPlaceholder from "@/components/layout/section-placeholder";

export default function TrackPage() {
  return (
    <SectionPlaceholder
      title={<> Where is <span className="text-[#FF5722]">my order</span> </>}
      body="Enter your order ID in the Track Order dialog in the header, or message us on WhatsApp with the same ID for a human answer."
    />
  );
}
