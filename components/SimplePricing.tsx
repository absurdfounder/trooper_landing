import PriceExplorer from '@/components/pricing/PriceExplorer';

type SimplePricingProps = {
  /** Link through to the full pricing page. Used on the homepage and marketing tails. */
  showFullPricingLink?: boolean;
};

export default function SimplePricing({ showFullPricingLink = true }: SimplePricingProps) {
  return <PriceExplorer showFullPricingLink={showFullPricingLink} />;
}
