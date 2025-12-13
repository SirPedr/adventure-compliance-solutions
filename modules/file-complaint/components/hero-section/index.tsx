import { Sun } from "lucide-react";
import Image from "next/image";

export const HeroSection = () => (
  <section className="relative flex-col items-center justify-center basis-1/2 hidden md:flex md:p-20 after:bg-black/85 after:absolute after:inset-0 after:-z-10">
    <Image
      src="/hero-illustration.jpg"
      alt=""
      width={1500}
      height={2318}
      className="object-cover h-full absolute -z-10"
    />
    <Sun className="w-16 h-auto text-primary mb-4" />

    <h1 className="text-center text-2xl font-bold mb-4">
      Adventure Compliance Solutions - HR For Heroes
    </h1>
    <p className="text-center">
      Adventure Compliance Solutions delivers scalable governance solutions for
      high-risk, low-oversight professions. By formalizing conduct, consequence,
      and escalation pathways, we reduce ambiguity during moments of crisis.
      Compliance is not optional, even in emergencies.
    </p>
  </section>
);
