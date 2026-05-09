export type ClaimedDate = {
  slug: string;
  displayDate: string;
  eventTitle: string;
  owner: string;
  message: string;
  claimNumber: number;
  claimedAt: string;
  onThisDay: string[];
};

export const claimedDates: ClaimedDate[] = [
  {
    slug: "1776-07-04",
    displayDate: "04 Jul 1776",
    eventTitle: "USA Independence Day",
    owner: "Zarto",
    message: "America was born. So was chaos.",
    claimNumber: 1,
    claimedAt: "May 20, 2025",
    onThisDay: [
      "1776 - The United States Declaration of Independence is adopted.",
      "1826 - Thomas Jefferson and John Adams die on the same day.",
      "1946 - The U.S. flag is officially recognized.",
    ],
  },
  {
    slug: "1969-07-20",
    displayDate: "20 Jul 1969",
    eventTitle: "Moon Landing",
    owner: "AstroMan",
    message: "One giant leap deserves permanent ownership.",
    claimNumber: 2,
    claimedAt: "May 18, 2025",
    onThisDay: [
      "1969 - Apollo 11 lands on the Moon.",
      "1976 - Viking 1 successfully lands on Mars.",
      "2005 - Canada legalizes same-sex marriage nationwide.",
    ],
  },
  {
    slug: "2001-09-11",
    displayDate: "11 Sep 2001",
    eventTitle: "World Trade Center Attack",
    owner: "Ghost",
    message: "A date the world never forgot.",
    claimNumber: 3,
    claimedAt: "May 15, 2025",
    onThisDay: [
      "2001 - Coordinated attacks strike the U.S.",
      "1973 - Chilean coup d'etat begins.",
      "1989 - Hungarian border opens for East Germans.",
    ],
  },
  {
    slug: "0000-02-14",
    displayDate: "14 Feb",
    eventTitle: "Valentine's Day",
    owner: "LoveAgent",
    message: "Love is timeless. This date is mine.",
    claimNumber: 4,
    claimedAt: "May 10, 2025",
    onThisDay: [
      "Valentine's Day is celebrated globally.",
      "1876 - Alexander Graham Bell files for a telephone patent.",
      "1929 - St. Valentine's Day Massacre in Chicago.",
    ],
  },
  {
    slug: "1999-12-31",
    displayDate: "31 Dec 1999",
    eventTitle: "End of the Millennium",
    owner: "MillenniumKid",
    message: "I own the moment the century closed.",
    claimNumber: 5,
    claimedAt: "May 8, 2025",
    onThisDay: [
      "1999 - Final day before the year 2000.",
      "1879 - Thomas Edison demonstrates incandescent lighting.",
      "1946 - President Truman officially declares end of WWII hostilities.",
    ],
  },
];

export function getClaimedDateBySlug(slug: string) {
  return claimedDates.find((entry) => entry.slug === slug);
}