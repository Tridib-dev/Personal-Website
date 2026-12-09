import SectionWrapper from "@/components/layout/SectionWrapper";
import Navigation from "@/components/layout/Navigation"
import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import WorkSection from "@/components/work/WorkSection";
import SkillsSection from "@/components/skills/SkillSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";


const SWATCHES = [
  { name: 'Tundra', hex: '#EFEBEA', cls: 'bg-tundra text-ink border' },
  { name: 'Summit', hex: '#4C5F6B', cls: 'bg-summit text-tundra' },
  { name: 'Sun Valley', hex: '#F2D079', cls: 'bg-sun text-ink' },
  { name: 'Swiss Alps', hex: '#E22424', cls: 'bg-alps text-paper' },
];


export default function Home() {
  return (
    <>
      <main>
        <Navigation />
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <SkillsSection />
        <ContactSection />
        {/* <SectionWrapper id="about">
          <div className="grid-editorial gap-y-10">
            <p className="label col-span-full ">
              Foundation check.=={">"}  G  {"<"}==
            </p>
            <h1 className="font-serif text-h1 text-moss col-span-full lg:col-span-8">
              Tridib <em>Dey</em>
            </h1>

            <p className="text-lead max-w-[52ch] col-span-full lg:col-span-5 lg:col-start-1">
              A developer, builder and curious mind exploring the intersection of technology, creativity and human potential.
            </p>

            <pre className="font-mono text-small text-stone col-span-full lg:col-start-8 lg:col-span-5">
              {`const create = () => {
                return <Dream />;
              };`}
            </pre>
          </div>
        </SectionWrapper>


        <SectionWrapper tone="paper" className="hairline">
          <div className="grid-editorial gap-y-6">
            {SWATCHES.map((s) => (
              <div key={s.name} className={`${s.cls} col-span-2 md:col-span-2 lg:col-span-3 aspect-4/3 p-4 flex flex-col justify-end`}>
                <span className="font-serif text-h3">{s.name}</span>
                <span className="font-mono text-small">{s.hex}</span>
              </div>
            ))}
          </div>
        </SectionWrapper> */}
      </main>
      <Footer />
    </> 
  );
}
