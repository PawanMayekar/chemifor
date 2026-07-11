import PlaceholderPage from "@/components/PlaceholderPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why CHEMIFOR",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Why CHEMIFOR"
      description="Technically sound, safer and more sustainable solutions for modern manufacturing."
    />
  );
}
