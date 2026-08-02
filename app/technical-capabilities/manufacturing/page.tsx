import CapabilityPage from "@/components/CapabilityPage";
import { manufacturing } from "@/lib/capabilities/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chemistry for Manufacturing",
  description: manufacturing.intro[0],
};

export default function Page() {
  return <CapabilityPage content={manufacturing} />;
}
