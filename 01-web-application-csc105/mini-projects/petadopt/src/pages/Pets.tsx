import dog1 from '../assets/images/dog1.jpg';
import dog2 from '../assets/images/dog2.jpg';
import cat1 from '../assets/images/cat1.jpg';
import cat2 from '../assets/images/cat2.jpg';
import rabbit1 from '../assets/images/rabbit1.jpg';
import rabbit2 from '../assets/images/rabbit2.jpg';
import PetCard from '../components/PetCard';

const pets = [
  { id: 'buddy', name: 'Buddy', age: '2 years', breed: 'Golden Retriever', image: dog1 },
  { id: 'max', name: 'Max', age: '3 years', breed: 'Labrador', image: dog2 },
  { id: 'luna', name: 'Luna', age: '1 year', breed: 'Persian Cat', image: cat2 },
  { id: 'milo', name: 'Milo', age: '2 years', breed: 'British Shorthair', image: cat1 },
  { id: 'snow', name: 'Snow', age: '1 year', breed: 'White Rabbit', image: rabbit1 },
  { id: 'coco', name: 'Coco', age: '2 years', breed: 'Mini Rabbit', image: rabbit2 },
];

const Pets = () => {
  return (
    <section id="pets" className="scroll-mt-20 bg-[linear-gradient(180deg,#f9fafb_0%,#f3f4f6_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">Pets Available for Adoption</h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {pets.map((pet) => (
            <PetCard key={pet.id} {...pet} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pets;
