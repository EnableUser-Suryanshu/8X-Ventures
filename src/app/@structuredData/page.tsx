import { OrganizationSchema } from "@/components/seo/OrganizationSchema";

/** The home page's structured data. This slot is rendered inside `<head>` by
 *  the root layout, where the client asked for it; a page's own markup can
 *  only reach the body. */
export default function HomeStructuredData() {
  return <OrganizationSchema />;
}
