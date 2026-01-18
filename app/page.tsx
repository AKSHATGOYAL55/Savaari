import { Car } from "@/types/car";
import CarCard from "@/components/CarCard";
import { supabase } from "@/lib/SupabaseClient";

export default async function HomePage() {
  const { data: cars, error } = await supabase
    .from("cars")
    .select("*");

  if (error) {
    return (
      <p className="text-red-500 text-center mt-10">
        Failed to load cars
      </p>
    );
  }

  return (
    <div className="relative min-h-screen px-4 sm:px-8 py-12">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-900 via-slate-800 to-black" />

      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-center mb-14">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Available Cars
          </span>
        </h1>

        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
          Choose from our wide range of premium and budget cars crafted
          for comfort, style, and performance.
        </p>

        {/* Accent Divider */}
        <div className="mt-6 flex justify-center">
          <div className="h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
        </div>
      </div>

      {/* Cars Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {cars?.map((car: Car) => (
            <div
              key={car.id}
              className="group transform transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative rounded-2xl bg-slate-900/80 backdrop-blur border border-slate-800 shadow-lg hover:shadow-blue-500/20 transition">
                <CarCard car={car} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
