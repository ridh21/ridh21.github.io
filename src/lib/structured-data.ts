import { absoluteUrl, sameAs, site } from "./site";

const home = absoluteUrl("/");

/** The Person and WebSite nodes, shared by every page that describes the person. */
export const identityNodes = [
  {
    "@type": "Person",
    "@id": `${home}#person`,
    name: site.name,
    ...(site.alternateNames.length ? { alternateName: site.alternateNames } : {}),
    url: home,
    image: absoluteUrl(site.ogImage),
    jobTitle: site.jobTitle,
    description: site.description,
    affiliation: { "@type": "EducationalOrganization", ...site.affiliation },
    alumniOf: site.alumniOf.map((org) => ({ "@type": "Organization", ...org })),
    knowsAbout: site.knowsAbout,
    sameAs,
  },
  {
    "@type": "WebSite",
    "@id": `${home}#website`,
    url: home,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${home}#person` },
    inLanguage: "en",
  },
];
