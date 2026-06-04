import Button from './Button';

type PetCardProps = {
  name: string;
  age: string;
  breed: string;
  image: string;
};

const PetCard = ({ name, age, breed, image }: PetCardProps) => {
  const handleAdoptClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
      <img src={image} alt={name} className="h-56 w-full object-cover" />

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900">{name}</h3>
        <p className="text-gray-600">{age} old • {breed}</p>
        <Button className="mt-3" onClick={handleAdoptClick}>
          Adopt Me
        </Button>
      </div>
    </div>
  );
};

export default PetCard;
