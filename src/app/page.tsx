
import Image from "next/image";
import Card from "./components/card";

export default function Page() {
  const items = [
    { title: "Fresh Bread", image: "/images/bread.jpg" },
    { title: "Delicious Cakes", image: "/images/cake.jpg" },
    { title: "Cookies", image: "/images/cookies.jpg" },
    { title: "Pastries", image: "/images/pastry.jpg" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative mb-10">
        <Image
          src="/images/nirala.jpg"
          alt="Hero"
          width={1200}
          height={500}
          className="rounded-lg shadow-md"
        />
        <h1 className="absolute top-1/2 left-1/2 text-4xl font-bold text-white -translate-x-1/2 -translate-y-1/2 drop-shadow-lg md:text-5xl">
          Welcome to Sweet Bakery
        </h1>
      </div>

      {/* Highlights Section */}
      <h2 className="mb-6 text-3xl font-bold text-center">Our Specialties</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
        {items.map((item) => (
          <Card key={item.title} title={item.title} image={item.image} />
        ))}
      </div>
    </div>
  );
}
