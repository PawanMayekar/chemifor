import PlaceholderPage from "@/components/PlaceholderPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knowledge Centre",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Knowledge Centre"
      description="Technical articles, guides, case studies and engineering tools."
    />
  );
}
