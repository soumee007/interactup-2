import InnerPage from "@/components/inner-page";
import CommunityExplorer from "@/components/community-explorer";

export default function CommunityPage() {
  return (
    <InnerPage
      eyebrow="THE PEOPLE BEHIND THE IDEAS"
      title="Find your people. Build together."
      description="A connected community of ambitious individuals, emerging leaders, professionals and changemakers."
    >
      <CommunityExplorer />
    </InnerPage>
  );
}
