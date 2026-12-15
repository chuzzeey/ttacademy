import { notFound } from 'next/navigation';
import Site from '../../../../ttacademy-website/components/site';
import { courses } from '../../../../ttacademy-website/lib/content';

export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}

export default async function AcademyCourseDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const [{ slug }, { tab }] = await Promise.all([params, searchParams]);
  if (!courses.some((course) => course.slug === slug)) notFound();

  const initialTab = tab === 'curriculum' ? 'curriculum' : 'overview';
  return <Site page="course-detail" courseSlug={slug} initialTab={initialTab} />;
}
