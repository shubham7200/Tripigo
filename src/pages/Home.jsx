
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MapPin,
  CalendarDays,
  Users,
  Sparkles,
  Compass,
  Globe2,
  ShieldCheck,
  Clock3,
  Plane,
  ChevronRight,
  Star,
} from "lucide-react";

const destinations = [
  {
    name: "Bali",
    country: "Indonesia",
    price: "₹24,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=85",
    tag: "Trending",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    price: "₹54,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&q=85",
    tag: "Adventure",
  },
  {
    name: "Goa",
    country: "India",
    price: "₹8,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=85",
    tag: "Popular",
  },
  {
    name: "Dubai",
    country: "UAE",
    price: "₹32,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85",
    tag: "Luxury",
  },
];

const features = [
  {
    icon: Sparkles,
    title: "AI-powered planning",
    description:
      "Get personalized travel itineraries tailored to your interests and budget.",
  },
  {
    icon: Globe2,
    title: "Discover amazing places",
    description:
      "Find inspiring destinations and experiences worth travelling for.",
  },
  {
    icon: ShieldCheck,
    title: "Travel with confidence",
    description:
      "Keep your plans organized with useful travel information in one place.",
  },
  {
    icon: Clock3,
    title: "Save planning time",
    description:
      "Spend less time researching and more time enjoying your adventures.",
  },
];

const Home = () => {
  const [destination, setDestination] = useState("");
  const [travelers, setTravelers] = useState("2 Travelers");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!destination.trim()) {
      alert("Please enter your dream destination.");
      return;
    }

    window.location.href = `/planner?destination=${encodeURIComponent(
      destination
    )}&travelers=${encodeURIComponent(travelers)}`;
  };

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative min-h-[680px] overflow-hidden bg-[#101828] lg:min-h-[760px]">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=2200&q=90')",
          }}
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/90 via-[#071426]/55 to-[#071426]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/70 via-transparent to-[#071426]/10" />

        <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-center px-5 pb-28 pt-20 md:px-10 lg:min-h-[760px] lg:px-16">

          {/* Hero Content */}
          <div className="max-w-3xl animate-fade-up">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold tracking-wide text-white backdrop-blur-xl">
              <Sparkles size={15} className="text-blue-300" />
              YOUR NEXT ADVENTURE STARTS HERE
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>

            <h1 className="font-heading text-5xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-[76px]">
              The world is
              <br />
              waiting for
              <br />
              <span className="bg-gradient-to-r from-blue-300 via-cyan-200 to-white bg-clip-text text-transparent">
                your story.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              Discover extraordinary destinations and create
              personalized journeys with your own AI travel companion.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/planner"
                className="group inline-flex items-center gap-3 rounded-full bg-brand-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-900/30 transition-all hover:-translate-y-1 hover:bg-brand-500"
              >
                Start planning
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                <Compass size={17} />
                Explore destinations
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-white/20 pt-7 text-white mb-5">
              <div>
                <p className="font-heading text-2xl font-extrabold">AI</p>
                <p className="mt-1 text-xs text-white/60">Smart planning</p>
              </div>

              <div className="h-9 w-px bg-white/20" />

              <div>
                <p className="font-heading text-2xl font-extrabold">24/7</p>
                <p className="mt-1 text-xs text-white/60">Travel inspiration</p>
              </div>

              <div className="h-9 w-px bg-white/20" />

              <div>
                <p className="font-heading text-2xl font-extrabold">1 place</p>
                <p className="mt-1 text-xs text-white/60">All your plans</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Search Panel */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-5 pb-6 md:px-10 lg:px-16 mt-5">
          <form
            onSubmit={handleSearch}
            className="mx-auto grid max-w-[1250px] gap-3 rounded-2xl border border-white/70 bg-white p-4 shadow-2xl shadow-slate-950/20 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-center md:gap-4 md:rounded-2xl md:px-6 md:py-5"
          >
            {/* Destination */}
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3 md:border-b-0 md:pb-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <MapPin size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <label className="block text-xs font-bold text-ink">
                  Where to?
                </label>
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination"
                  className="mt-1 w-full bg-transparent text-sm text-slate-600 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Dates */}
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3 md:border-b-0 md:border-l md:pl-4 md:pb-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <CalendarDays size={20} />
              </div>

              <div>
                <p className="text-xs font-bold text-ink">When?</p>
                <p className="mt-1 text-sm text-slate-400">
                  Plan your dates
                </p>
              </div>
            </div>

            {/* Travelers */}
            <div className="flex items-center gap-3 pb-1 md:border-l md:pl-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Users size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <label className="block text-xs font-bold text-ink">
                  Travelers
                </label>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm text-slate-500 outline-none"
                >
                  <option>1 Traveler</option>
                  <option>2 Travelers</option>
                  <option>3 Travelers</option>
                  <option>4 Travelers</option>
                  <option>5+ Travelers</option>
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-brand-700 md:h-[58px]"
            >
              <Search size={18} />
              Find trips
            </button>
          </form>
        </div>
      </section>

      {/* DESTINATIONS SECTION */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28 lg:px-16">

        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-brand-600">
              <span className="h-1.5 w-6 rounded-full bg-brand-600" />
              Explore the world
            </div>

            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Places worth
              <span className="text-brand-600"> discovering.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
              From peaceful beaches to breathtaking mountains,
              find inspiration for your next unforgettable escape.
            </p>
          </div>

          <Link
            to="/explore"
            className="group inline-flex items-center gap-2 text-sm font-bold text-brand-600 transition-all hover:gap-3"
          >
            View all destinations
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place) => (
            <article
              key={place.name}
              className="group relative h-[370px] overflow-hidden rounded-2xl bg-slate-200 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={place.image}
                alt={place.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10" />

              <div className="absolute left-4 top-4">
                <span className="rounded-full border border-white/30 bg-white/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {place.tag}
                </span>
              </div>

              <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1.5 text-xs font-bold text-ink">
                <Star size={12} className="fill-amber-400 text-amber-400" />
                {place.rating}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="mb-1 text-xs font-medium text-white/70">
                  {place.country}
                </p>

                <h3 className="font-heading text-2xl font-extrabold">
                  {place.name}
                </h3>

                <div className="mt-4 flex items-center justify-between border-t border-white/30 pt-4">
                  <div>
                    <p className="text-[10px] text-white/65">
                      Estimated starting budget
                    </p>
                    <p className="mt-1 text-sm font-bold">{place.price}</p>
                  </div>

                  <Link
                    to={`/planner?destination=${encodeURIComponent(place.name)}`}
                    aria-label={`Plan a trip to ${place.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-all hover:rotate-45 hover:bg-brand-600 hover:text-white"
                  >
                    <ArrowUpRight size={19} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AI PLANNER BANNER */}
      <section className="px-5 pb-20 md:px-10 md:pb-28 lg:px-16">
        <div className="relative mx-auto max-w-[1312px] overflow-hidden rounded-[28px] bg-[#101F3C] px-7 py-14 md:px-14 lg:px-20 lg:py-20">

          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-[100px]" />
          <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold text-blue-200">
                <Sparkles size={15} />
                INTRODUCING AI TRIP PLANNER
              </div>

              <h2 className="font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                Your dream trip,
                <br />
                <span className="text-blue-300">planned by AI.</span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-slate-300">
                Tell us where you want to go, your budget and the
                experiences you love. Our AI travel companion will
                create a personalized itinerary just for you.
              </p>

              <Link
                to="/planner"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-ink transition-all hover:-translate-y-1 hover:bg-blue-50"
              >
                Create my itinerary
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* AI Preview Card */}
            <div className="animate-float">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white">
                      <Sparkles size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-white">
                        Your AI itinerary
                      </p>
                      <p className="text-xs text-slate-400">
                        Personalized for you
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[10px] font-bold text-emerald-300">
                    AI GENERATED
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=200&q=80"
                    alt="Goa beach"
                    className="h-16 w-16 rounded-xl object-cover"
                  />

                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      Goa, India
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      3 Days · Beach getaway
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    ["DAY 01", "Explore beautiful beaches"],
                    ["DAY 02", "Discover local culture"],
                    ["DAY 03", "Sunset and seaside cafés"],
                  ].map(([day, title]) => (
                    <div key={day} className="flex items-center gap-4">
                      <div className="flex h-11 w-14 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[10px] font-extrabold text-blue-300">
                        {day}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-white">
                          {title}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Personalized experience
                        </p>
                      </div>

                      <div className="ml-auto text-emerald-300">
                        <ChevronRight size={18} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl bg-blue-500/15 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-blue-100">
                      Estimated trip budget
                    </p>
                    <p className="text-lg font-extrabold text-white">
                      ₹10,000
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY TRIPIGO */}
      <section id="features" className="bg-surface px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto max-w-[1440px]">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[2px] text-brand-600">
              <span className="h-1.5 w-6 rounded-full bg-brand-600" />
              Why Tripigo
              <span className="h-1.5 w-6 rounded-full bg-brand-600" />
            </div>

            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Less planning.
              <span className="text-brand-600"> More exploring.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted">
              Everything you need to turn travel inspiration into
              a journey worth remembering.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-all group-hover:bg-brand-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-heading text-base font-extrabold text-ink">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Plane size={27} className="-rotate-12" />
          </div>

          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Ready for your next adventure?
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
            Your next unforgettable journey is just a few clicks away.
            Let Tripigo help you plan it.
          </p>

          <Link
            to="/planner"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/20 transition-all hover:-translate-y-1 hover:bg-brand-700"
          >
            Plan your journey
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Home;
