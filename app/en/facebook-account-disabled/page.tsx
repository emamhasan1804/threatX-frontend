import GuidePage from "@/components/GuidePage";

export const metadata = {
  title: "Facebook Account Disabled? What to Do | ThreatX",
  description: "What a disabled Facebook account means and what you can check.",
  alternates: { canonical: "https://threatxbd.vercel.app/en/facebook-account-disabled" },
};

// paste the image address between the quotes
const image = 
  "https://drive.google.com/thumbnail?id=14M7mhELM5ybh8TuBvba1ZqnqLddDGLYY&sz=w1200";

const sections = [
  {
    heading: "What it means",
    points: [
      "Your account is not visible and you can’t use it.",
    ],
  },
//   {
//     heading: "Steps to try",
//     points: [
//       "Log in and check your email for the notice.",
//       "If an appeal option is shown, use it before the deadline.",
//       "If the notice says it is permanently disabled, Facebook may not review it again.",
//     ],
//   },
//   {
//     heading: "Stay safe",
//     points: [
//       "Never share your password or login codes.",
//       "Don’t send fake documents or trust anyone who guarantees recovery.",
//     ],
//   },
];

export default function Page() {
  return <GuidePage title="Facebook account disabled:" highlight="what to do" image={image} sections={sections} />;
}