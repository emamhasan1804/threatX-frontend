import GuidePage from "@/components/GuidePage";

export const metadata = {
  title: "Facebook Account Suspended? What to Do | ThreatX",
  description:
    "Understand what a Facebook account suspension means, what to avoid, and how to handle the appeal process.",
  alternates: {
    canonical: "https://threatxbd.vercel.app/en/facebook-account-suspended",
  },
};

// Paste the image URL between the quotes.
const image =
  "https://drive.google.com/thumbnail?id=1rzu9A8wZfiD2pmO90-zxZJzStW39NmgC&sz=w1200";

const sections = [
  {
    heading: "What it means",
    points: [
      "Facebook has suspended your account, making it inaccessible to you and preventing others from viewing your profile.",
    ],
  },
  {
    heading: "What to avoid",
    points: [
      "Do not submit an appeal on your own without understanding the process. Meta may reject your submitted documents or face verification.",
      "If you have already submitted an appeal, do not submit another one without proper guidance. You may have only one opportunity left to resolve the issue.",
      "Save screenshots of the suspension notice and any related emails for future reference.",
      "Never pay anyone in advance to recover your account.",
    ],
  },
];

export default function Page() {
  return (
    <GuidePage
      title="Facebook account suspended:"
      highlight="what to do"
      image={image}
      sections={sections}
    />
  );
}