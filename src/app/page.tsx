import { Hero, About, Modules, Solutions, WhyOdoo, WhyChooseUs, FAQ, ContactForm } from '../components';

export default function Home() {
  return (
    <main className="flex-grow flex flex-col w-full h-full min-h-screen">
      <Hero />
      <About />
      <Modules />
      <Solutions />
      <WhyOdoo />
      <WhyChooseUs />
      <FAQ />
      <ContactForm />
    </main>
  );
}
