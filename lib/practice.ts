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
  },
];
