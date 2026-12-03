import { notFound } from "next/navigation";
import { CriteriaCategoryView } from "@/components/CriteriaCategoryView";
import { getCriteriaCategories, getCriteriaCategory, getCriteriaFile } from "@/lib/content";

export function generateStaticParams() {
  return getCriteriaCategories().map((category) => ({ category: category.id }));
}

export default async function CriteriaCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categoryId } = await params;
  const category = getCriteriaCategory(categoryId);
  if (!category) notFound();
  const { disclaimer } = getCriteriaFile();
  return <CriteriaCategoryView category={category} disclaimer={disclaimer} />;
}
