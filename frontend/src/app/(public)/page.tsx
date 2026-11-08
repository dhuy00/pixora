import HeroBanner from "@/components/HeroBanner";
import Navbar from "@/components/Navbar";

export default function ExplorePage() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Navbar />
      <HeroBanner/>
    </main>
  );
}
