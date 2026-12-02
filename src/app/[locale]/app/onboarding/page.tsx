import { ComingSoon, comingSoonMetadata } from '@/components/common/ComingSoon';

// TEMPORARY placeholder: the real page is built in a later phase (plan.md).

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => comingSoonMetadata(params, 'onboarding');

export default function Page({ params }: Props) {
  return <ComingSoon params={params} page="onboarding" area="app" />;
}
