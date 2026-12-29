import { organizationSchema } from "@/content/structured-data";

/** 8X's Organization markup as JSON-LD. `<` is escaped so no string in the
 *  data could ever close the script tag. */
export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
