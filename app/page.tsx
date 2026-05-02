import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

const cards = [
  { icon: "⚡", title: "快速", description: "基於 Turbopack，開發體驗極速" },
  { icon: "🔒", title: "型別安全", description: "TypeScript 全程保護" },
  { icon: "🎨", title: "樣式簡單", description: "Tailwind CSS utility-first" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4">
        <HeroSection />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-16">
          {cards.map((card) => (
            <Card key={card.title} {...card} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
