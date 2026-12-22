import type { Route } from "./+types/home";
import React, { useEffect, useRef, useState } from "react";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo_svg.svg";
import { IoLogoInstagram } from "react-icons/io";
import "~/style/home.css";
import homeLandingImage from "../assets/home/home-1.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "qm2 Studio" },
    { name: "Opis", content: "Dobrodošli u qm2 Studio!" },
  ];
}

function ImageBox({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img src={src} alt={alt} className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/45" />
    </div>
  );
}

export const Home: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    // Scroll by roughly one card width (or the visible track width)
    const step = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 16
      : el.clientWidth;

    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="home-landing-section">
        {/* Hero Section: guaranteed 100% viewport height */}
        <section className="relative h-screen w-full overflow-hidden bg-neutral-950">
          {/* Full-viewport image layer: object-contain keeps the entire image uncropped */}
          <div className="absolute inset-0 flex h-full w-full items-center justify-center">
            <img
              src={"https://ik.imagekit.io/mn3tyrwoq/home/home-1.jpg"}
              // alt={imageAlt}
              className="block h-full w-full object-cover"
            />
          </div>

          {/* Subtle gradient scrim so white text stays legible */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
          />

          {/* Relative foreground text layer */}
          <div className="relative z-10 flex h-full w-full flex-col justify-end p-8 text-white">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Nameštaj po meri
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
              Pružamo usluge dizajna i izrade nameštaja po meri, prilagođenog
              vašim potrebama i prostoru.
            </p>
            <button
              type="button"
              // onClick={onCtaClick}
              className="group mt-6 inline-flex w-fit items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-base font-medium text-zinc-900 shadow-sm transition-colors hover:bg-zinc-100 sm:px-7 sm:py-4 sm:text-lg"
            >
              <span>Zatražite besplatnu ponudu</span>
              <ArrowUpRight className="h-5 w-5 opacity-70 transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 sm:h-6 sm:w-6" />
            </button>
          </div>
        </section>
      </div>
      <div>
        <div className="home-section-2 max-w-7xl mx-auto py-10">
          <div className="section-description mb-6 ">
            <div className="title text-2xl font-semibold text-neutral-900">
              Section 2
            </div>
            <div className="description mt-1 max-w-xl text-sm text-neutral-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </div>
          </div>

          <div className="cards flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 pb-2 touch-pan-x [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((card) => (
              <Link
                key={card}
                to={`/catalog/${card}`}
                className="group card shrink-0 snap-start basis-full sm:basis-[calc(50%-0.5rem)] md:basis-[calc(33.333%-0.667rem)] lg:basis-[calc(25%-0.75rem)] block focus:outline-none"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100">
                  <img
                    src="https://ik.imagekit.io/mn3tyrwoq/home/home-1.jpg"
                    alt="Landing"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-2.5 text-sm font-medium text-neutral-900 transition-colors group-hover:text-neutral-600">
                  Card {card}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="home-section-3 bg-yellow-500 py-10">
        <div className="section-description max-w-7xl mx-auto">
          <div className="title text-2xl font-semibold text-neutral-900">
            Section 3
          </div>
          <div className="description mt-1 max-w-xl text-sm text-neutral-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>
        </div>
      </div>

      <div className="home-section-3 bg-amber-500 py-10">
        <div className="section-description max-w-7xl mx-auto">
          <div className="title text-2xl font-semibold text-neutral-900">
            Section 3
          </div>
          <div className="description mt-1 max-w-xl text-sm text-neutral-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>
        </div>
      </div>

      <div className="home-section-3 bg-green-500 py-10">
        <div className="section-description max-w-7xl mx-auto">
          <div className="title text-2xl font-semibold text-neutral-900">
            Section 3
          </div>
          <div className="description mt-1 max-w-xl text-sm text-neutral-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>
        </div>
      </div>

      <div className="home-section-3 bg-blue-500 py-10">
        <div className="section-description max-w-7xl mx-auto">
          <div className="title text-2xl font-semibold text-neutral-900">
            Section 3
          </div>
          <div className="description mt-1 max-w-xl text-sm text-neutral-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>
        </div>
      </div>

      <div className="home-section-3 bg-red-500 py-10">
        <div className="section-description max-w-7xl mx-auto">
          <div className="title text-2xl font-semibold text-neutral-900">
            Section 3
          </div>
          <div className="description mt-1 max-w-xl text-sm text-neutral-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
