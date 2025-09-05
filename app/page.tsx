import Hero from "@/src/components/Hero";
import InputForm from "@/src/components/InputForm";

export default function Home() {
  return (
    <div className='space-y-12 md:space-y-16 '>
      <Hero />
      <div className='scroll-mt-24' id='start-anchor' />
      <InputForm />
    </div>
  );
}
