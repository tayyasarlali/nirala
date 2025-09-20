import Image from "next/image";

export default function Page() {
  return (
    <div className="text-center">
      <h1 className="mb-4 text-3xl font-bold">About Sweet Bakery</h1>
      <Image
        src="/images/about.jpg"
        alt="Bakery"
        width={600}
        height={300}
        className="mb-4 rounded-lg shadow"
      />
      <p className="text-lg">
        Sweet Bakery has been serving fresh and delicious baked goods for over 10 years. 
        We specialize in breads, cakes, cookies, and pastries, all baked with love.
      </p>
    </div>
  );
}
