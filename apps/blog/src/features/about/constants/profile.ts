import { getSiteUrl, SITE_METADATA, SITE_SOCIALS } from "@/shared/config/site";
import { buildProfilePageJsonLd } from "@/shared/seo/json-ld";

export const PROFILE_PAGE_JSON_LD = buildProfilePageJsonLd({
	siteUrl: getSiteUrl(),
	name: SITE_METADATA.author,
	alternateName: SITE_METADATA.name,
	image: SITE_METADATA.avatar,
	sameAs: SITE_SOCIALS.filter((social) => !social.href.startsWith("mailto:")).map((social) => social.href)
});
