import PlaceholderPage from "@/components/PlaceholderPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Let's Connect",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Let's Connect"
      description="Schedule a technical discussion and explore practical engineering solutions."
    />
  );
}
