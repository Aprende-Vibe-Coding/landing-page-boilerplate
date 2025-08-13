import AICodingHero from '@/components/AICodingHero';
import About from '@/components/About';
import SignupForm from '@/components/SignupForm';
import pageContent from '@/content/page-content.json';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffbf5]">
      <AICodingHero {...pageContent.hero} />

      <About {...pageContent.about} />

      {/* Signup Section Anchor + Component */}
      <div id="signup" />
      <SignupForm />
    </main>
  );
}
