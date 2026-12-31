import GuidePage from "@/components/GuidePage";

export const metadata = {
  title: "Facebook Account Locked? How to Unlock | ThreatX",
  description:
    "Understand why Facebook locks accounts, how to confirm your identity, and what to avoid during the unlocking process.",
  alternates: {
    canonical: "https://threatxbd.vercel.app/en/facebook-account-locked",
  },
};

// Paste the image URL between the quotes.
const image =
  "https://drive.google.com/thumbnail?id=1FN1D00BeygV0G-rPQ2rsWAxEPsV8mRe8&sz=w1200";

const sections = [
  {
    heading: "What it means",
    points: [
      "Facebook may lock your account for security reasons, such as unusual login activity or suspicious behavior.",
    ],
  },
  {
    heading: "Steps to try",
    points: [
      "Try logging in from a phone or computer you have used to access your account before.",
      "Follow the on-screen instructions to verify your identity.",
    ],
  },
  {
    heading: "What to avoid",
    points: [
     "If Facebook asks you to complete a face scan or submit identification documents, do not proceed, as doing so may put your account at risk of suspension.",
      "Never pay anyone in advance to unlock your account.",
    ],
  },
];

export default function Page() {
  return (
    <GuidePage
      title="Facebook account locked:"
      highlight="how to unlock"
      image={image}
      sections={sections}
    />
  );
}