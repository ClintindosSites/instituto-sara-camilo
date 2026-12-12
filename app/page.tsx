import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import About from "@/components/home/About";
import EducationLevels from "@/components/home/EducationLevels";
import PedagogicalProposal from "@/components/home/PedagogicaProposal";
import Differentials from "@/components/home/Diferentials";
import SchoolStructure from "@/components/home/SchoolStructure";
import Activities from "@/components/home/Activities";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <About />
      <EducationLevels />
      <PedagogicalProposal />
      <Differentials />
      <SchoolStructure />
      <Activities />
    </main>
  );
}
