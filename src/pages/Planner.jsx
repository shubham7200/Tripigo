import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import WeatherCard from "../components/WeatherCard";
import { getWeatherByCity } from "../services/weather";

import { generateTripPlan } from "../services/openai";

import { useSearchParams } from "react-router-dom";

import {
  Sparkles,
  X,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Compass,
  Mountain,
  Utensils,
  Camera,
  Heart,
  ArrowRight,
  Check,
  Plane,
  Clock3,
  Bookmark,
  CheckCircle2,
} from "lucide-react";

const travelStyles = [
  { name: "Adventure", icon: Mountain, description: "Explore and experience" },

  { name: "Relaxation", icon: Heart, description: "Slow down and unwind" },

  { name: "Food & Culture", icon: Utensils, description: "Taste local life" },

  { name: "Sightseeing", icon: Camera, description: "Discover iconic places" },
];

const budgetOptions = [
  { label: "Budget", value: "Budget", description: "Smart and affordable" },

  { label: "Moderate", value: "Moderate", description: "Comfort and value" },

  { label: "Luxury", value: "Luxury", description: "Premium experiences" },
];

const Planner = () => {
  const [searchParams] = useSearchParams();

  const [destination, setDestination] = useState(
    searchParams.get("destination") || "",
  );

  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  const [travelers, setTravelers] = useState(2);

  const [budget, setBudget] = useState("Moderate");

  const [selectedStyles, setSelectedStyles] = useState(["Sightseeing"]);

  const [submitted, setSubmitted] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);

  const [itinerary, setItinerary] = useState("");

  const [error, setError] = useState("");
  const [savedTripId, setSavedTripId] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  const fetchWeather = async (city) => {
    setWeatherLoading(true);
    setWeatherError("");
    setWeather(null);

    try {
      const result = await getWeatherByCity(city);
      setWeather(result);

      console.log("Weather Data:", result);
    } catch (error) {
      setWeatherError(error.message);
    } finally {
      setWeatherLoading(false);
    }
  };

  const toggleStyle = (style) => {
    setSelectedStyles((current) =>
      current.includes(style)
        ? current.filter((item) => item !== style)
        : [...current, style],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    fetchWeather(destination);

    setIsGenerating(true);

    setError("");

    setItinerary("");
    setSavedTripId("");
    setSaveMessage("");

    setSubmitted(false);

    try {
      const result = await generateTripPlan({
        destination,

        startDate,

        endDate,

        travelers,

        budget,

        styles: selectedStyles,
      });

      setItinerary(result);

      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Unable to generate your trip plan.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveTrip = () => {
    if (!itinerary) return;

    try {
      const storageKey = "tripigo_saved_trips";
      const existingTrips = JSON.parse(
        localStorage.getItem(storageKey) || "[]",
      );
      const tripId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const newTrip = {
        id: tripId,
        destination: destination.trim(),
        startDate,
        endDate,
        travelers,
        budget,
        styles: selectedStyles,
        itinerary,
        savedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        storageKey,
        JSON.stringify([newTrip, ...existingTrips]),
      );
      setSavedTripId(tripId);
      setSaveMessage("Your trip has been saved to My Trips.");
    } catch (saveError) {
      setSaveMessage(
        "Unable to save this trip. Please check your browser storage settings.",
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* HERO */}

      <section className="relative isolate overflow-hidden px-5 py-16 md:px-10 md:py-20 lg:px-16 ">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081426]/95 via-[#101828]/80 to-[#101828]/50" />

        <div className="mx-auto max-w-[1440px] animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-200 backdrop-blur-md">
            <Sparkles size={15} />
            Your journey, intelligently planned
          </div>

          <h1 className="mt-6 max-w-3xl font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Your next adventure,
            <span className="block text-blue-300">planned by AI.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-8 text-slate-200 sm:text-base">
            Tell us what you love, where you want to go, and your budget. We'll
            help you shape a journey worth remembering.
          </p>

          <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium text-slate-200">
            <span className="flex items-center gap-2">
              <Check size={15} className="text-blue-300" />
              Personalized itineraries
            </span>

            <span className="flex items-center gap-2">
              <Check size={15} className="text-blue-300" />
              Flexible travel preferences
            </span>

            <span className="flex items-center gap-2">
              <Check size={15} className="text-blue-300" />
              Smarter trip planning
            </span>
          </div>
        </div>
      </section>

      {/* PLANNER CONTENT */}

      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* FORM */}

          <div>
            <div className="mb-8">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-brand-600">
                <span className="h-1.5 w-6 rounded-full bg-brand-600" />
                Build your journey
              </div>

              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Let's plan your trip.
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted">
                Share a few details to create your personalized travel plan.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-7 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8"
            >
              {/* DESTINATION */}

              <div>
                <label className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                  <MapPin size={17} className="text-brand-600" />
                  Where do you want to go?
                </label>

                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);

                    setSubmitted(false);
                  }}
                  placeholder="e.g. Manali, Bali, Switzerland..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
                />
              </div>

              {/* DATES */}

              <div>
                <label className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                  <CalendarDays size={17} className="text-brand-600" />
                  When are you travelling?
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <span className="mb-2 block text-xs font-semibold text-slate-500">
                      Departure date
                    </span>

                    <input
                      type="date"
                      required
                      value={startDate}
                      min={new Date().toLocaleDateString("en-CA")}
                      onChange={(e) => {
                        setStartDate(e.target.value);

                        setSubmitted(false);
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-ink outline-none focus:border-brand-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <span className="mb-2 block text-xs font-semibold text-slate-500">
                      Return date
                    </span>

                    <input
                      type="date"
                      required
                      value={endDate}
                      min={startDate || new Date().toLocaleDateString("en-CA")}
                      onChange={(e) => {
                        setEndDate(e.target.value);

                        setSubmitted(false);
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-ink outline-none focus:border-brand-500 focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* TRAVELERS */}

              <div>
                <label className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                  <Users size={17} className="text-brand-600" />
                  How many people are travelling?
                </label>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div>
                    <p className="text-sm font-bold text-ink">Travelers</p>

                    <p className="mt-1 text-xs text-slate-400">
                      Adults and children
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      disabled={travelers <= 1}
                      onClick={() => setTravelers((n) => n - 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-ink transition hover:border-brand-500 disabled:opacity-40"
                    >
                      −
                    </button>

                    <span className="min-w-5 text-center text-sm font-bold text-ink">
                      {travelers}
                    </span>

                    <button
                      type="button"
                      disabled={travelers >= 20}
                      onClick={() => setTravelers((n) => n + 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-ink transition hover:border-brand-500 disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* BUDGET */}

              <div>
                <label className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                  <Wallet size={17} className="text-brand-600" />
                  What's your travel budget?
                </label>

                <div className="grid gap-3 sm:grid-cols-3">
                  {budgetOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setBudget(option.value);

                        setSubmitted(false);
                      }}
                      className={`rounded-xl border p-4 text-left transition-all ${
                        budget === option.value
                          ? "border-brand-600 bg-brand-50 ring-2 ring-brand-500/10"
                          : "border-slate-200 bg-white hover:border-brand-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-ink">
                          {option.label}
                        </span>

                        {budget === option.value && (
                          <Check size={16} className="text-brand-600" />
                        )}
                      </div>

                      <p className="mt-2 text-xs text-slate-500">
                        {option.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* TRAVEL STYLE */}

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-bold text-ink">
                  <Compass size={17} className="text-brand-600" />
                  What kind of trip do you prefer?
                </label>

                <p className="mb-4 text-xs text-slate-400">
                  Select one or more travel interests.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {travelStyles.map((style) => {
                    const Icon = style.icon;

                    const isSelected = selectedStyles.includes(style.name);

                    return (
                      <button
                        key={style.name}
                        type="button"
                        onClick={() => {
                          toggleStyle(style.name);

                          setSubmitted(false);
                        }}
                        className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                          isSelected
                            ? "border-brand-600 bg-brand-50"
                            : "border-slate-200 bg-white hover:border-brand-300"
                        }`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                            isSelected
                              ? "bg-brand-600 text-white"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          <Icon size={20} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-ink">
                            {style.name}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {style.description}
                          </p>
                        </div>

                        {isSelected && (
                          <Check size={17} className="text-brand-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={
                  isGenerating ||
                  !destination.trim() ||
                  !startDate ||
                  !endDate ||
                  endDate < startDate ||
                  selectedStyles.length === 0
                }
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-brand-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Sparkles size={18} />

                {isGenerating
                  ? "Creating your itinerary..."
                  : "Generate my trip plan"}

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              {isGenerating && (
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-5 text-center">
                  <Sparkles
                    className="mx-auto animate-pulse text-brand-600"
                    size={28}
                  />

                  <p className="mt-3 text-sm font-bold text-ink">
                    Tripigo AI is planning your adventure...
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Finding experiences and organizing your itinerary.
                  </p>
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}
              {/* DESTINATION WEATHER */}

              {(weather || weatherLoading || weatherError) && (
                <div className="mt-6">
                  <WeatherCard
                    data={weather}
                    loading={weatherLoading}
                    error={weatherError}
                  />
                </div>
              )}

              {itinerary && (
                <div className="mt-6 border-t border-slate-200 pt-5 wrap-anywhere sm:rounded-2xl sm:border sm:p-7">
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <Sparkles size={22} />
                      </div>

                      <div>
                        <h3 className="font-heading text-lg font-extrabold text-ink">
                          Your AI-generated itinerary
                        </h3>

                        <p className="text-xs text-slate-500">
                          Personalized travel plan for {destination}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setItinerary("");
                        setSaveMessage("");
                        setSavedTripId("");
                      }}
                      aria-label="Close itinerary"
                      title="Close itinerary"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="mt-6 space-y-5">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                        <MapPin size={18} className="mb-2 text-brand-600" />
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Destination
                        </p>
                        <p className="mt-1 text-sm font-extrabold text-ink">
                          {destination}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <CalendarDays
                          size={18}
                          className="mb-2 text-brand-600"
                        />
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Travel dates
                        </p>
                        <p className="mt-1 text-sm font-extrabold text-ink">
                          {startDate} – {endDate}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <Users size={18} className="mb-2 text-brand-600" />
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Travellers
                        </p>
                        <p className="mt-1 text-sm font-extrabold text-ink">
                          {travelers} {travelers === 1 ? "person" : "people"}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 pt-4 sm:rounded-2xl sm:border sm:p-6">
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[1.5px] text-brand-600">
                            Your journey
                          </p>
                          <h4 className="mt-1 font-heading text-xl font-extrabold text-ink">
                            Your trip, day by day
                          </h4>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                            <Check size={14} /> Plan generated
                          </span>
                          <button
                            type="button"
                            onClick={handleSaveTrip}
                            disabled={Boolean(savedTripId)}
                            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                              savedTripId
                                ? "cursor-default bg-emerald-600 text-white"
                                : "bg-brand-600 text-white shadow-md shadow-blue-500/20 hover:-translate-y-0.5 hover:bg-brand-700"
                            }`}
                          >
                            {savedTripId ? (
                              <CheckCircle2 size={15} />
                            ) : (
                              <Bookmark size={15} />
                            )}
                            {savedTripId ? "Saved to My Trips" : "Save trip"}
                          </button>
                        </div>
                      </div>

                      <article className="tripigo-markdown text-sm leading-7 text-slate-600 [&_pre]:whitespace-pre-wrap">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            h1: ({ children }) => (
                              <h2 className="mb-4 mt-8 border-b border-slate-100 pb-3 font-heading text-2xl font-extrabold tracking-tight text-ink first:mt-0">
                                {children}
                              </h2>
                            ),
                            h2: ({ children }) => (
                              <h3 className="mb-4 mt-8 flex items-center gap-2 font-heading text-xl font-extrabold text-ink first:mt-0">
                                <span className="h-2 w-2 rounded-full bg-brand-600" />
                                {children}
                              </h3>
                            ),
                            h3: ({ children }) => (
                              <h4 className="mb-3 mt-6 font-heading text-base font-extrabold text-ink">
                                {children}
                              </h4>
                            ),
                            p: ({ children }) => (
                              <p className="mb-4 leading-7 text-slate-600">
                                {children}
                              </p>
                            ),
                            ul: ({ children }) => (
                              <ul className="mb-5 space-y-2 pl-5 marker:text-brand-600 [&_li]:pl-1">
                                {children}
                              </ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="mb-5 list-decimal space-y-2 pl-5 marker:font-bold marker:text-brand-600 [&_li]:pl-1">
                                {children}
                              </ol>
                            ),
                            li: ({ children }) => (
                              <li className="leading-7">{children}</li>
                            ),
                            strong: ({ children }) => (
                              <strong className="font-bold text-ink">
                                {children}
                              </strong>
                            ),
                            blockquote: ({ children }) => (
                              <blockquote className="my-5 rounded-r-xl border-l-4 border-brand-500 bg-blue-50 px-5 py-4 text-slate-700">
                                {children}
                              </blockquote>
                            ),
                            hr: () => <hr className="my-7 border-slate-200" />,
                            table: ({ children }) => (
                              <div className="my-5 overflow-x-auto rounded-xl border border-slate-200">
                                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                                  {children}
                                </table>
                              </div>
                            ),
                            thead: ({ children }) => (
                              <thead className="bg-slate-50 text-ink">
                                {children}
                              </thead>
                            ),
                            th: ({ children }) => (
                              <th className="border-b border-slate-200 px-4 py-3 font-extrabold">
                                {children}
                              </th>
                            ),
                            td: ({ children }) => (
                              <td className="border-b border-slate-100 px-4 py-3 align-top">
                                {children}
                              </td>
                            ),
                            a: ({ href, children }) => (
                              <a
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className="font-semibold text-brand-600 underline decoration-brand-200 underline-offset-4 hover:text-brand-700"
                              >
                                {children}
                              </a>
                            ),
                          }}
                        >
                          {itinerary}
                        </ReactMarkdown>
                      </article>
                    </div>
                    {saveMessage && (
                      <p
                        className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold ${
                          savedTripId
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {savedTripId && <CheckCircle2 size={15} />}
                        {saveMessage}
                      </p>
                    )}
                    <p className="text-xs leading-6 text-slate-400">
                      AI-generated suggestions are a starting point. Please
                      verify opening hours, routes and prices before travelling.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* SIDE PANEL */}

          <aside className="space-y-5">
            <div className="overflow-hidden rounded-3xl bg-[#101828] text-white shadow-xl">
              <div
                className="h-52 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85')",
                }}
              />

              <div className="p-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-400/15 px-3 py-2 text-xs font-bold text-blue-200">
                  <Sparkles size={14} />
                  POWERED BY TRIPIGO AI
                </div>

                <h3 className="mt-5 font-heading text-2xl font-extrabold">
                  More than a trip. A whole experience.
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Build a journey around your interests, budget and travel
                  style.
                </p>

                <div className="mt-6 space-y-4">
                  {[
                    "Personalized day-by-day plans",

                    "Ideas based on your interests",

                    "Flexible travel recommendations",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-xs font-medium text-slate-200"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-400/15 text-blue-300">
                        <Check size={14} />
                      </span>

                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* QUICK TIPS */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Clock3 size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-ink">
                    Travel planning tip
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    Make every day count
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Choose your travel dates carefully and leave some free time in
                your itinerary for unexpected discoveries.
              </p>
            </div>

            {/* TRUST CARD */}

            <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-6">
              <div className="flex items-center gap-3 text-brand-700">
                <Plane size={20} />

                <h3 className="text-sm font-extrabold">
                  Your journey starts here
                </h3>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-600">
                A little inspiration, a few details, and a world of
                possibilities.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default Planner;
