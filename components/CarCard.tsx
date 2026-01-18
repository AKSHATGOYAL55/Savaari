import Image from "next/image";
import Link from "next/link";

export default function CarCard({ car }: any) {
  return (
    <Link href={`/cars/${car.id}`}>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

        <Image
          src={car.image_url ||"public/fallback-car.jpg"}
          alt={car.name}
          width={400}
          height={250}
          className="w-full h-48 object-cover rounded-t-xl transition-transform duration-300 hover:scale-105"
        />

        <div className="p-4">
          <h2 className="text-lg font-semibold">{car.name}</h2>
          <p className="text-sm text-slate-500">{car.brand}</p>

          <p className="mt-2 text-indigo-600 font-bold text-lg">
  ₹{car.price_per_day}/day
</p>

        </div>
      </div>
    </Link>
  );
}
