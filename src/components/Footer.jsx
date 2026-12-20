
import { Link } from "react-router-dom";
import {
  Plane,
  ArrowUpRight,
  Globe,
  Heart,
  Compass,
  Sparkles,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#101828] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 xl:px-16">

        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600">
                <Plane size={21} className="-rotate-12" />
              </div>

              <span className="font-heading text-2xl font-extrabold tracking-tight">
                tripigo<span className="text-blue-400">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Discover amazing places, plan unforgettable adventures
              and let AI help you make every journey extraordinary.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
                aria-label="Explore maps"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all hover:border-blue-400 hover:bg-blue-500 hover:text-white"
              >
                <Globe size={17} />
              </a>

              <Link
                to="/explore"
                aria-label="Explore destinations"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all hover:border-blue-400 hover:bg-blue-500 hover:text-white"
              >
                <Compass size={17} />
              </Link>

              <Link
                to="/planner"
                aria-label="AI trip planner"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all hover:border-blue-400 hover:bg-blue-500 hover:text-white"
              >
                <Sparkles size={17} />
              </Link>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 font-bold">Explore</h3>

            <div className="flex flex-col gap-4 text-sm text-slate-400">
              <Link className="hover:text-white" to="/explore">
                Popular destinations
              </Link>

              <Link className="hover:text-white" to="/explore">
                Travel inspiration
              </Link>

              <Link className="hover:text-white" to="/planner">
                AI trip planner
              </Link>

              <Link className="hover:text-white" to="/my-trips">
                My trips
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 font-bold">Discover Tripigo</h3>

            <div className="flex flex-col gap-4 text-sm text-slate-400">
              <a href="#about" className="hover:text-white">
                About us
              </a>

              <a href="#features" className="hover:text-white">
                Our features
              </a>

              <a
                href="mailto:hello@tripigo.example"
                className="group flex items-center gap-1 hover:text-white"
              >
                Contact us
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Tripigo. All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Made with
            <Heart size={13} className="fill-red-400 text-red-400" />
            for curious travellers.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
