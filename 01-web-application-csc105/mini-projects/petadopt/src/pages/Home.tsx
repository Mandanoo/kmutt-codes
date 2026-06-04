import heroDog from '../assets/images/hero-dog.jpg';
import Button from '../components/Button';

const Home = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="scroll-mt-20 bg-[linear-gradient(180deg,#f8fafc_0%,#f3f4f6_100%)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Find Your New Best Friend
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-gray-600">
            Adopt a pet and give them a loving home. Thousands of animals are waiting for a caring family.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => scrollTo('pets')}>Adopt Now</Button>
            <Button variant="secondary" onClick={() => scrollTo('about')}>
              Learn More
            </Button>
          </div>
        </div>

        <div className="w-full md:max-w-sm">
          <img
            src={heroDog}
            alt="Dog ready for adoption"
            className="h-64 w-full rounded-2xl object-cover shadow-[0_18px_40px_rgba(249,115,22,0.18)] md:h-56"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
