import CapabilityPage from "@/components/CapabilityPage";
import { safetyEhs } from "@/lib/capabilities/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chemical Safety, EHS & Sustainability",
  description: safetyEhs.intro[0],
};

export default function Page() {
  return <CapabilityPage content={safetyEhs} />;
}
