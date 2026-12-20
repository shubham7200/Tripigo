
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  CalendarDays,
  Users,
  Wallet,
  MapPin,
  Plane,
  Clock3,
  Compass,
  Sparkles,
  Bookmark,
  Trash2,
  AlertCircle,
} from "lucide-react";

const TripDetails = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
  console.log("URL tripId:", tripId);

  try {
    const savedTrips = JSON.parse(
      localStorage.getItem("tripigo_saved_trips") || "[]"
    );

    console.log("Saved trips:", savedTrips);

    const selectedTrip = savedTrips.find(
      (item) =>
        String(item.id).trim() === String(tripId).trim()
    );

    console.log("Selected trip:", selectedTrip);

    setTrip(selectedTrip || null);
  } catch (error) {
    console.error("Unable to load trip:", error);
    setTrip(null);
  } finally {
    setLoading(false);
  }
}, [tripId]);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const calculateDuration = () => {
    if (!trip?.startDate || !trip?.endDate) return "Not specified";

    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end < start
    ) {
      return "Not specified";
    }

    const days = Math.round(
      (end - start) / (1000 * 60 * 60 * 24)
    ) + 1;

    return `${days} ${days === 1 ? "Day" : "Days"}`;
  };

  const handleDeleteTrip = () => {
    try {
      const savedTrips = JSON.parse(
        localStorage.getItem("tripigo_saved_trips") || "[]"
      );

      const updatedTrips = savedTrips.filter(
        (item) => String(item.id) !== String(tripId)
      );

      localStorage.setItem(
        "tripigo_saved_trips",
        JSON.stringify(updatedTrips)
      );

      navigate("/my-trips");
    } catch (error) {
      console.error("Unable to delete trip:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading your journey...
          </p>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-5">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <AlertCircle size={30} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Trip not found
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            We couldn't find this saved trip. It may have been deleted or
            removed from your browser storage.
          </p>

          <Link
            to="/my-trips"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft size={17} />
            Back to My Trips
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101828]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full bg-blue-500 blur-[120px]" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-500 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <Link
            to="/my-trips"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to My Trips
          </Link>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-200">
                <Sparkles size={14} />
                Your saved journey
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {trip.destination}
              </h1>

              <p className="mt-5 flex items-center gap-2 text-sm text-slate-300 sm:text-base">
                <MapPin size={18} className="text-blue-400" />
                Your next adventure starts here.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowDeleteConfirm(true)}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
            >
              <Trash2 size={17} />
              Delete Trip
            </button>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        {/* TRIP OVERVIEW */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <OverviewCard
            icon={<CalendarDays size={21} />}
            label="Travel Dates"
            value={`${formatDate(trip.startDate)} – ${formatDate(
              trip.endDate
            )}`}
          />

          <OverviewCard
            icon={<Clock3 size={21} />}
            label="Duration"
            value={calculateDuration()}
          />

          <OverviewCard
            icon={<Users size={21} />}
            label="Travellers"
            value={`${trip.travelers || 1} ${
              Number(trip.travelers) === 1 ? "Person" : "People"
            }`}
          />

          <OverviewCard
            icon={<Wallet size={21} />}
            label="Budget"
            value={
              trip.budget
                ? `₹${Number(trip.budget).toLocaleString("en-IN")}`
                : "Not specified"
            }
          />
        </div>

        {/* TRAVEL STYLES */}
        {trip.styles?.length > 0 && (
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Compass size={20} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Your Travel Preferences
                </h2>
                <p className="text-xs text-slate-500">
                  The experiences you selected
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {trip.styles.map((style, index) => (
                <span
                  key={`${style}-${index}`}
                  className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium capitalize text-blue-700"
                >
                  {style}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ITINERARY */}
        <section className="mt-10">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
                <Sparkles size={16} />
                AI GENERATED
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Your Travel Itinerary
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Your personalized travel plan, all in one place.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
              <Bookmark size={14} />
              Saved Trip
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
            {trip.itinerary ? (
              <div className="trip-markdown">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => (
                      <h1 className="mb-6 mt-2 border-b border-slate-200 pb-4 text-3xl font-extrabold tracking-tight text-slate-900">
                        {children}
                      </h1>
                    ),

                    h2: ({ children }) => (
                      <h2 className="mb-5 mt-10 flex items-center gap-3 border-b border-slate-100 pb-3 text-2xl font-bold text-slate-900">
                        <span className="h-7 w-1.5 rounded-full bg-blue-600" />
                        {children}
                      </h2>
                    ),

                    h3: ({ children }) => (
                      <h3 className="mb-3 mt-7 text-lg font-bold text-slate-800">
                        {children}
                      </h3>
                    ),

                    p: ({ children }) => (
                      <p className="mb-4 text-[15px] leading-8 text-slate-600">
                        {children}
                      </p>
                    ),

                    ul: ({ children }) => (
                      <ul className="mb-6 ml-1 space-y-3">
                        {children}
                      </ul>
                    ),

                    ol: ({ children }) => (
                      <ol className="mb-6 ml-5 list-decimal space-y-3 text-slate-600">
                        {children}
                      </ol>
                    ),

                    li: ({ children }) => (
                      <li className="flex items-start gap-3 text-[15px] leading-7 text-slate-600">
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>{children}</span>
                      </li>
                    ),

                    strong: ({ children }) => (
                      <strong className="font-bold text-slate-900">
                        {children}
                      </strong>
                    ),

                    blockquote: ({ children }) => (
                      <blockquote className="my-6 rounded-r-xl border-l-4 border-blue-500 bg-blue-50/70 px-5 py-4 text-slate-700">
                        {children}
                      </blockquote>
                    ),

                    hr: () => (
                      <hr className="my-8 border-slate-200" />
                    ),

                    table: ({ children }) => (
                      <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full min-w-[500px] text-left text-sm">
                          {children}
                        </table>
                      </div>
                    ),

                    thead: ({ children }) => (
                      <thead className="bg-slate-50 text-slate-800">
                        {children}
                      </thead>
                    ),

                    th: ({ children }) => (
                      <th className="border-b border-slate-200 px-5 py-4 font-bold">
                        {children}
                      </th>
                    ),

                    td: ({ children }) => (
                      <td className="border-b border-slate-100 px-5 py-4 text-slate-600">
                        {children}
                      </td>
                    ),

                    a: ({ href, children }) => (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-blue-600 underline underline-offset-4 hover:text-blue-800"
                      >
                        {children}
                      </a>
                    ),
                  }}
                >
                  {trip.itinerary}
                </ReactMarkdown>
              </div>
            ) : (
              <p className="py-10 text-center text-slate-500">
                No itinerary content is available for this trip.
              </p>
            )}
          </div>
        </section>

        {/* BOTTOM ACTION */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#101828] p-7 sm:flex-row sm:p-9">
          <div>
            <h3 className="text-xl font-bold text-white">
              Ready for your next adventure?
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Create another personalized travel experience with Tripigo.
            </p>
          </div>

          <Link
            to="/planner"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <Plane size={17} />
            Plan Another Trip
          </Link>
        </div>
      </main>

      {/* DELETE CONFIRMATION */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-5 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={23} />
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              Delete this trip?
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Are you sure you want to delete your trip to{" "}
              <strong className="text-slate-800">
                {trip.destination}
              </strong>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteTrip}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const OverviewCard = ({ icon, label, value }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        {icon}
      </div>

      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-2 break-words text-base font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
};

export default TripDetails;
