import Image from "next/image";

export default function Card({
  title,
  image,
}: {
  title: string;
  image: string;
}) {
  return (
    <div className="rounded-lg transition-transform duration-300 border shadow hover:scale-105">
      <Image
        src={image}
        alt={title}
        width={300}
        height={200}
        className="rounded-t-lg"
      />
      <h2 className="my-2 text-xl font-semibold text-center">{title}</h2>
    </div>
  );
}
