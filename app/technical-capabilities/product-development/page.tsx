import CapabilityPage from "@/components/CapabilityPage";
import { productDevelopment } from "@/lib/capabilities/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Development & Technical Support",
  description: productDevelopment.intro[0],
};

export default function Page() {
  return <CapabilityPage content={productDevelopment} />;
}
