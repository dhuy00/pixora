import CommunityHome from "@/components/CommunityHome";
import HeroBanner from "@/components/HeroBanner";
import Navbar from "@/components/Navbar";
import Divider from "@/components/ui/Divider";

export default function ExplorePage() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Navbar />
      <HeroBanner />
      <Divider customStyle="my-12" />
      <CommunityHome />
    </main>
  );
}
