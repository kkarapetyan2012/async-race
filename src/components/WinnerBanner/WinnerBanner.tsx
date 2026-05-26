import { PageTitle, Text } from '@/components';

interface WinnerBannerProps {
  name: string;
  time: number;
}

function WinnerBanner({ name, time }: WinnerBannerProps) {
  return (
    <section className="winner-banner">
      <PageTitle as="h2" className="winner-banner__title" text={`Winner: ${name}`} />

      <Text as="p" className="winner-banner__text" text={`Best time: ${time} seconds`} />
    </section>
  );
}

export default WinnerBanner;
