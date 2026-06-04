import aboutShelter from '../assets/images/about-shelter.jpg';
import Button from '../components/Button';

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:flex-row md:items-center">
        <img
          src={aboutShelter}
          alt="About our shelter"
          className="h-52 w-full rounded-2xl object-cover shadow-[0_12px_30px_rgba(15,23,42,0.1)] md:w-80"
        />

        <div className="max-w-xl">
          <h2 className="text-3xl font-bold text-gray-900">About Our Shelter</h2>
          <p className="mt-4 text-base leading-7 text-gray-600">
            Our shelter rescues abandoned animals and helps them find loving homes. Every pet deserves care, safety, and happiness.
          </p>
          <Button className="mt-4">Read More</Button>
        </div>
      </div>
    </section>
  );
};

export default About;
