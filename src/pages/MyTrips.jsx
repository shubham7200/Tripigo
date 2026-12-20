import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plane,
  CalendarDays,
  Users,
  Wallet,
  Search,
  Trash2,
  Eye,
  Plus,
  Sparkles,
  Compass,
  ArrowRight,
  Clock3,
} from "lucide-react";

const STORAGE_KEY = "tripigo_saved_trips";

const MyTrips = () => {
  const [trips, setTrips] = useState([]);
  const [search, setSearch] = useState("");

  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setTrips(Array.isArray(saved) ? saved : []);
    } catch {
      setTrips([]);
    }
  }, []);

  const deleteTrip = (id) => {
    const updatedTrips = trips.filter((trip) => trip.id !== id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTrips));
    setTrips(updatedTrips);
    setDeleteId(null);
  };

  const filteredTrips = trips.filter((trip) =>
    trip.destination?.toLowerCase().includes(search.toLowerCase()),
  );

  const formatDate = (date) => {
    if (!date) return "Date not set";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101828] px-5 py-16 text-white md:px-10 lg:px-16">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101828] via-[#101828]/90 to-transparent" />

        <div className="relative mx-auto max-w-[1440px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-blue-200">
            <Plane size={15} />
            YOUR TRAVEL COLLECTION
          </div>

          <h1 className="mt-6 font-heading text-4xl font-extrabold sm:text-5xl">
            Every journey has
            <span className="block text-blue-300">a story.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
            All your planned adventures, saved in one place. Pick up where your
            next journey begins.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <div className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur">
              <p className="text-2xl font-extrabold">{trips.length}</p>
              <p className="mt-1 text-xs text-slate-300">Saved trips</p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur">
              <p className="text-2xl font-extrabold">
                {trips.reduce(
                  (total, trip) => total + Number(trip.travelers || 0),
                  0,
                )}
              </p>
              <p className="mt-1 text-xs text-slate-300">Travel companions</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRIPS */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 lg:px-16">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-brand-600">
              YOUR COLLECTION
            </p>
            <h2 className="font-heading text-3xl font-extrabold text-ink">
              My saved trips
            </h2>
            <p className="mt-2 text-sm text-muted">
              Manage and revisit your travel plans.
            </p>
          </div>

          <Link
            to="/planner"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            <Plus size={17} />
            Plan a new trip
          </Link>
        </div>

        {trips.length > 0 && (
          <div className="mb-7 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your destinations..."
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-slate-400"
            />
          </div>
        )}

        {trips.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-brand-600">
              <Compass size={36} />
            </div>

            <h3 className="mt-6 font-heading text-2xl font-extrabold text-ink">
              Your adventures start here
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
              You haven't saved any trips yet. Create your first personalized
              itinerary and save it here for later.
            </p>

            <Link
              to="/planner"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700"
            >
              <Sparkles size={17} />
              Create my first trip
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : filteredTrips.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center">
            <Search className="mx-auto text-slate-400" size={30} />
            <p className="mt-3 font-bold text-ink">No matching destinations</p>
            <p className="mt-1 text-sm text-slate-500">
              Try searching for another destination.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredTrips.map((trip) => (
              <article
                key={trip.id}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  <img
                    src={`https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=85`}
                    alt={trip.destination}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                    <Sparkles size={12} className="mr-1 inline" />
                    AI Planned
                  </span>

                  <button
                    type="button"
                    onClick={() => setDeleteId(trip.id)}
                    aria-label="Delete trip"
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>

                  <h3 className="absolute bottom-4 right-4 max-w-[65%] text-right font-heading text-xl font-extrabold text-white">
                    {trip.destination}
                  </h3>
                </div>

                <div className="p-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-2">
                      <CalendarDays
                        size={17}
                        className="mt-0.5 text-brand-600"
                      />
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400">
                          Departure
                        </p>
                        <p className="mt-1 text-xs font-bold text-ink">
                          {formatDate(trip.startDate)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Users size={17} className="mt-0.5 text-brand-600" />
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400">
                          Travellers
                        </p>
                        <p className="mt-1 text-xs font-bold text-ink">
                          {trip.travelers || 1} people
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Wallet size={17} className="mt-0.5 text-brand-600" />
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400">
                          Budget
                        </p>
                        <p className="mt-1 text-xs font-bold text-ink">
                          {trip.budget || "Not specified"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Clock3 size={17} className="mt-0.5 text-brand-600" />
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400">
                          Return
                        </p>
                        <p className="mt-1 text-xs font-bold text-ink">
                          {formatDate(trip.endDate)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {(trip.styles || []).map((style) => (
                      <span
                        key={style}
                        className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-brand-700"
                      >
                        {style}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => navigate(`/trip/${trip.id}`)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white transition hover:bg-brand-600"
                    >
                      <Eye size={15} />
                      View itinerary
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* DELETE CONFIRMATION */}
      {deleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-lg font-extrabold text-ink">
              Delete this trip?
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              This saved itinerary will be permanently removed from My Trips.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => deleteTrip(deleteId)}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                Delete trip
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default MyTrips;
