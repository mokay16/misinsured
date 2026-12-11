import type { ArtName } from "@/components/LineArt";

export type PracticeArea = {
  id: string;
  art: ArtName;
  title: string;
  /** Short line used on the homepage strip. */
  blurb: string;
  /** Longer intro used on the How We Help page. */
  intro: string;
  issues: string[];
  /** Photo shown beside the area on the How We Help page. */
  photo: { src: string; alt: string; focus?: string };
  /** Four illustrated beats telling the typical story of this kind of claim. */
  story: { art: ArtName; title: string; body: string }[];
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "homeowners",
    art: "house",
    title: "Homeowners",
    blurb: "Coverage disputes, claim denials & underpayments.",
    intro:
      "Your homeowners policy is a contract, and the insurer wrote every word of it. When a claim is denied, delayed, or paid for less than it takes to put your home back together, we read the fine print and push back.",
    issues: [
      "Denied or partially denied claims",
      "Low-ball estimates and underpaid rebuilding costs",
      "Additional Living Expense (ALE) / Loss of Use claims",
      "Contents inventory for lost or damaged personal property",
      "Reservation of rights letters and coverage disputes",
    ],
    photo: { src: "/images/kathleen-barn.jpg", alt: "Kathleen DeFever inspecting the side of a wooden building", focus: "30% 50%" },
    story: [
      { art: "house", title: "Something happens at home", body: "A pipe bursts, a storm tears off the roof, a tree comes down." },
      { art: "doc", title: "You file the claim", body: "The insurer sends its own adjuster, who works for the insurance company, not for you." },
      { art: "stamp", title: "The offer comes in low", body: "Exclusions, depreciation, and a repair estimate that won't cover the work." },
      { art: "shield", title: "We push back", body: "We document every loss, read the policy line by line, and negotiate what you're owed." },
    ],
  },
  {
    id: "tenants-landlords",
    art: "door",
    title: "Tenants + Landlords",
    blurb: "Rental property claims, responsibility & more.",
    intro:
      "Rental property claims raise a question insurers love to exploit: whose policy pays? Whether you rent or own the building, we sort out responsibility and make sure the right coverage responds.",
    issues: [
      "Renters insurance claims for personal property",
      "Landlord and rental dwelling policy claims",
      "Disputes over which party's insurance is responsible",
      "Loss of rental income after a covered event",
      "Liability claims between tenants and owners",
    ],
    photo: { src: "/images/kathleen-doorway.jpg", alt: "Kathleen DeFever standing in a doorway", focus: "50% 45%" },
    story: [
      { art: "door", title: "Damage in a rental", body: "A leak from upstairs, a kitchen fire, a break-in: the unit is damaged." },
      { art: "doc", title: "Whose policy pays?", body: "Renter's, landlord's, a neighbor's: each insurer points at another." },
      { art: "stamp", title: "Everyone says no", body: "Belongings, lost rent and repairs fall through the gaps between policies." },
      { art: "shield", title: "We sort it out", body: "We match each loss to the right policy and make sure that coverage responds." },
    ],
  },
  {
    id: "fire",
    art: "flame",
    title: "Fire",
    blurb: "Fire loss claims, smoke damage and more.",
    intro:
      "After a fire you are asked to inventory a lifetime of belongings while living out of a suitcase. We handle the documentation, valuation and negotiation so you can focus on your family.",
    issues: [
      "Total loss and partial fire damage claims",
      "Smoke, soot and ash damage that insurers overlook",
      "Wildfire claims and non-renewal issues in California",
      "Rebuilding cost estimates with construction experts",
      "Business interruption after a fire",
    ],
    photo: { src: "/images/kathleen-boots.jpg", alt: "Kathleen pulling on her yellow fire boots beside her car", focus: "50% 60%" },
    story: [
      { art: "flame", title: "Fire changes everything", body: "A house fire or wildfire takes your home and a lifetime of belongings." },
      { art: "doc", title: "The paperwork begins", body: "Inventory every item, room by room, while you live out of a suitcase." },
      { art: "stamp", title: "Damage gets overlooked", body: "Smoke, soot and ash are missed, and rebuilding costs are under-estimated." },
      { art: "shield", title: "We carry the load", body: "We document, value and negotiate, so you can focus on your family." },
    ],
  },
];
