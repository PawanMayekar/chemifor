import CapabilityPage from "@/components/CapabilityPage";
import { problemSolving } from "@/lib/capabilities/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chemical Challenges & Problem Solving",
  description: problemSolving.intro[0],
};

export default function Page() {
  return <CapabilityPage content={problemSolving} />;
}
