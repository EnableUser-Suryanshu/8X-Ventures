import { OrganizationSchema } from "@/components/seo/OrganizationSchema";

/** The markup names Chirag as founder and links to his page, so his is the
 *  one profile that carries it. */
export default async function TeamMemberStructuredData({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return id === "chirag-gupta" ? <OrganizationSchema /> : null;
}
