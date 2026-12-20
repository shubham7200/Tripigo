
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Compass, ArrowLeft } from "lucide-react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Explore from "./pages/Explore";
import Planner from "./pages/Planner";
import MyTrips from "./pages/MyTrips";
import TripDetails from "./pages/TripDetails";

// Temporary page for routes we haven't developed yet
const ComingSoon = ({ title, description, icon: Icon }) => {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-surface px-5 py-20">
      <div className="max-w-lg text-center">

        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-50 text-brand-600">
          <Icon size={34} />
        </div>

        <span className="rounded-full bg-brand-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-600">
          Coming soon
        </span>

        <h1 className="mt-6 font-heading text-4xl font-extrabold text-ink">
          {title}
        </h1>

        <p className="mt-4 text-sm leading-7 text-muted">
          {description}
        </p>

        <a
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700"
        >
          <ArrowLeft size={17} />
          Back to home
        </a>

      </div>
    </main>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">

        <Navbar />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/explore" element={<Explore />} />

            <Route path="/planner" element={<Planner />} />

            <Route path="/my-trips" element={<MyTrips />} />

           <Route path="/trip/:tripId" element={<TripDetails />} />

            <Route
              path="*"
              element={<ComingSoon
                title="Page not found"
                description="The page you're looking for doesn't exist."
                icon={Compass}
              />}
            />
          </Routes>
        </div>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
