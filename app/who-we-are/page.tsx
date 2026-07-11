import PlaceholderPage from "@/components/PlaceholderPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Who We Are",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Who We Are"
      description="Independent applied chemistry and engineering expertise for modern manufacturing."
    />
  );
}
