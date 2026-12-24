import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LandingPage from '@/components/LandingPage';
import { LANDINGS, getLanding } from '@/lib/landing';
import { getCourses } from '@/lib/data';

export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ landing: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ landing: string }> }): Promise<Metadata> {
  const l = getLanding((await params).landing);
  if (!l) return {};
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: `/${l.slug}` },
    openGraph: { title: `${l.metaTitle} | K-Tech Digital`, description: l.metaDescription, url: `/${l.slug}`, type: 'website' },
  };
}

export default async function Page({ params }: { params: Promise<{ landing: string }> }) {
  const l = getLanding((await params).landing);
  if (!l) notFound();
  const courses = l.group ? (await getCourses()).filter((c) => c.group === l.group) : [];
  return <LandingPage l={l} courses={courses} />;
}
