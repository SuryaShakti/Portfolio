import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Surya Shakti — Portfolio · Issue Nº 02',
  description:
    'A 12-spread horizontal-scrolling editorial magazine — broadsheet aesthetic, type specimen skills, and five shipped projects.',
};

export default function MagazineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
