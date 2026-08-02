import CapabilityPage from "@/components/CapabilityPage";
import { processDesign } from "@/lib/capabilities/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chemical Process Design & Optimization",
  description: processDesign.intro[0],
};

export default function Page() {
  return <CapabilityPage content={processDesign} />;
}
