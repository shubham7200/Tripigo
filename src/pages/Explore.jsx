
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Star,
  ArrowUpRight,
  Compass,
  Sparkles,
  X,
} from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    category: "Beaches",
    rating: 4.9,
    price: 24999,
    duration: "5-7 days",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=85",
    description: "Tropical escapes, beautiful temples and stunning beaches.",
    tag: "Trending",
  },
  {
    id: 2,
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Mountains",
    rating: 4.9,
    price: 54999,
    duration: "6-8 days",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&q=85",
    description: "Experience breathtaking mountains and peaceful landscapes.",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Goa",
    country: "India",
    category: "Beaches",
    rating: 4.8,
    price: 8999,
    duration: "3-5 days",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=85",
    description: "Relax on sunny beaches and explore vibrant coastal culture.",
    tag: "Best value",
  },
  {
    id: 4,
    name: "Dubai",
    country: "UAE",
    category: "Cities",
    rating: 4.8,
    price: 32999,
    duration: "4-6 days",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85",
    description: "Discover modern architecture, luxury and desert adventures.",
    tag: "Luxury",
  },
  {
    id: 5,
    name: "Manali",
    country: "India",
    category: "Mountains",
    rating: 4.8,
    price: 11999,
    duration: "3-5 days",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900&q=85",
    description: "Explore mountain valleys, snow and beautiful hill scenery.",
    tag: "Adventure",
  },
  {
    id: 6,
    name: "Paris",
    country: "France",
    category: "Cities",
    rating: 4.9,
    price: 64999,
    duration: "5-7 days",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=85",
    description: "Experience timeless architecture, cafés and city romance.",
    tag: "Romantic",
  },
  {
    id: 7,
    name: "Phuket",
    country: "Thailand",
    category: "Beaches",
    rating: 4.8,
    price: 28999,
    duration: "4-6 days",
    image:
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=900&q=85",
    description: "Explore turquoise waters, island escapes and tropical beauty.",
    tag: "Trending",
  },
  {
    id: 8,
    name: "Singapore",
    country: "Singapore",
    category: "Cities",
    rating: 4.9,
    price: 39999,
    duration: "4-5 days",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900&q=85",
    description: "Discover futuristic attractions and beautiful city gardens.",
    tag: "Popular",
  },
];

const categories = [
  "All",
  "Beaches",
  "Mountains",
  "Cities",
  "Adventure",
];

const Explore = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("popular");

  const filteredDestinations = useMemo(() => {
    let results = destinations.filter((place) => {
      const matchesSearch =
        place.name.toLowerCase().includes(search.toLowerCase()) ||
        place.country.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        place.category === activeCategory ||
        (activeCategory === "Adventure" &&
          place.tag === "Adventure");

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "price-low") {
      results = [...results].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      results = [...results].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      results = [...results].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "name") {
      results = [...results].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return results;
  }, [search, activeCategory, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSortBy("popular");
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC]">

      {/* PAGE HERO */}
<section className="relative isolate overflow-hidden px-5 py-20 md:px-10 md:py-28 lg:px-16">

  {/* Background Image */}
  <div
    className="absolute inset-0 -z-20 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=2000&q=90')",
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081426]/95 via-[#101828]/75 to-[#101828]/40" />

  {/* Blue Glow */}
  <div className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-500/20 blur-[100px]" />

  <div className="relative mx-auto max-w-[1440px] animate-fade-up">

    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-200 backdrop-blur-md">
      <Compass size={15} />
      Discover the world
    </div>

    <h1 className="max-w-3xl font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
      Find places that
      <br />
      <span className="text-blue-300">
        inspire your soul.
      </span>
    </h1>

    <p className="mt-6 max-w-xl text-sm leading-8 text-slate-200 sm:text-base">
      Explore extraordinary destinations, uncover hidden
      gems and discover where your next adventure begins.
    </p>

    {/* SEARCH */}
    <div className="mt-9 flex max-w-2xl items-center gap-3 rounded-2xl border border-white/20 bg-white p-2 shadow-2xl">

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Search size={21} />
      </div>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search destinations or countries..."
        className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-slate-400"
      />

      {search && (
        <button
          onClick={() => setSearch("")}
          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>

    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-200">
      <span>Popular searches:</span>
      {["Bali", "Goa", "Dubai", "Paris"].map((item) => (
        <button
          key={item}
          onClick={() => setSearch(item)}
          className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 transition hover:border-blue-300 hover:bg-white/20 hover:text-white"
        >
          {item}
        </button>
      ))}
    </div>

  </div>
</section>

      {/* DESTINATIONS */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-16">

        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-brand-600">
              <span className="h-1.5 w-6 rounded-full bg-brand-600" />
              Curated destinations
            </div>

            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Explore somewhere
              <span className="text-brand-600"> new.</span>
            </h2>

            <p className="mt-3 text-sm text-muted">
              Find your perfect destination for your next getaway.
            </p>
          </div>

          <div className="text-sm font-semibold text-slate-500">
            {filteredDestinations.length} destinations found
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mt-10 flex flex-wrap items-center gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                activeCategory === category
                  ? "bg-brand-600 text-white shadow-lg shadow-blue-500/20"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-brand-500 hover:text-brand-600"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* SORT */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-bold text-ink">
              {filteredDestinations.length}
            </span>{" "}
            places to explore
          </p>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 outline-none transition focus:border-brand-500"
          >
            <option value="popular">Sort: Recommended</option>
            <option value="rating">Highest rated</option>
            <option value="price-low">Price: Low to high</option>
            <option value="price-high">Price: High to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {/* DESTINATION GRID */}
        {filteredDestinations.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredDestinations.map((place) => (
              <article
                key={place.id}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-200/70"
              >

                {/* Image */}
                <div className="relative h-[225px] overflow-hidden bg-slate-100">

                  <img
                    src={place.image}
                    alt={place.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute left-4 top-4">
                    <span className="rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur-md">
                      {place.tag}
                    </span>
                  </div>

                  <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-ink">
                    <Star
                      size={12}
                      className="fill-amber-400 text-amber-400"
                    />
                    {place.rating}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5">

                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <MapPin size={13} />
                    {place.country}
                  </div>

                  <h3 className="mt-2 font-heading text-xl font-extrabold text-ink">
                    {place.name}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-xs leading-6 text-muted">
                    {place.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">

                    <div>
                      <p className="text-[10px] text-slate-400">
                        Estimated budget
                      </p>
                      <p className="mt-1 text-base font-extrabold text-ink">
                        ₹{place.price.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-400">
                        Per person · Approx.
                      </p>
                    </div>

                    <Link
                      to={`/planner?destination=${encodeURIComponent(place.name)}`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-all hover:bg-brand-600 hover:text-white"
                      aria-label={`Plan a trip to ${place.name}`}
                    >
                      <ArrowUpRight size={19} />
                    </Link>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                    <span>{place.duration}</span>
                    <span className="font-semibold text-brand-600">
                      {place.category}
                    </span>
                  </div>

                </div>
              </article>
            ))}

          </div>
        ) : (
          /* EMPTY STATE */
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <Search size={27} />
            </div>

            <h3 className="mt-6 font-heading text-xl font-extrabold text-ink">
              No destinations found
            </h3>

            <p className="mt-3 text-sm text-muted">
              Try another search term or change your category filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
            >
              Clear all filters
            </button>

          </div>
        )}
      </section>

      {/* AI PROMOTION */}
      <section className="px-5 pb-20 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1312px] flex-col items-start justify-between gap-8 rounded-3xl bg-[#101F3C] p-8 md:flex-row md:items-center md:p-12">

          <div className="max-w-2xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-400/15 px-4 py-2 text-xs font-bold text-blue-200">
              <Sparkles size={15} />
              YOUR PERSONAL AI TRAVEL COMPANION
            </div>

            <h2 className="font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Found your dream destination?
              <span className="text-blue-300">
                {" "}Let's plan it.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-300">
              Turn your travel inspiration into a personalized
              itinerary with Tripigo AI.
            </p>

          </div>

          <Link
            to="/planner"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-ink transition-all hover:-translate-y-1 hover:bg-blue-50"
          >
            Plan with AI
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default Explore;
