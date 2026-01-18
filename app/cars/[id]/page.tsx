import { supabase } from "@/lib/SupabaseClient";
import Image from "next/image";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function CarDetails({ params }: PageProps) {
  const { id } = await params;
  // const car = cars.find((c) => c.id === id);
const {data: car} = await supabase
.from ("cars")
.select ("*")
.eq("id", id)
.single()

  if (!car) notFound();

  return (
    <div className="max-w-4xl mx-auto">
      <Image
        src={car.image_url}
        alt={car.name}
        width={900}
        height={500}
        className="w-full h-96 object-cover rounded-xl"
      />

      <div className="mt-6">
        <h1 className="text-3xl font-bold">{car.name}</h1>
        <p className="text-slate-500">{car.brand}</p>

        <p className="mt-4">{car.description}</p>

        <div className="mt-6 flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600">
            ₹{car.price_per_day}/day
          </span>

          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition">
  Book Now
</button>

        </div>
      </div>
    </div>
  );
}
