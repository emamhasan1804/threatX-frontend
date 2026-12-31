import GuidePage from "@/components/GuidePage";

export const metadata = {
  title: "Facebook Appeal Pending? What to Do | ThreatX",
  description:
    "Waiting on a Facebook appeal? What it means, what to check, what to avoid and when to get help.",
  alternates: {
    canonical: "https://threatxbd.vercel.app/en/facebook-appeal-pending",
  },
};

const image =
  "https://drive.google.com/thumbnail?id=1KPvQOQ61L9lOJbqSx7XIuS-c42dwKEIt&sz=w1200";

const sections = [
  {
    heading: "What it means",
    text: "Your appeal is awaiting Facebook's decision. If you have already submitted an appeal, you should wait for Facebook to review it. While your account is suspended, you cannot access it, and other people cannot see your profile.",
  },
  {
    heading: "What to avoid",
    points: [
      "If the appeal window opens again, do not submit another appeal on your own.",
      "You may have only one chance left. Submitting another appeal without proper guidance could put your account at further risk.",
      "Never pay anyone in advance to recover your account.",
    ],
  },
];

export default function Page() {
  return (
    <GuidePage
      title="Facebook appeal pending:"
      highlight="what to do"
      image={image}
      sections={sections}
    />
  );
}