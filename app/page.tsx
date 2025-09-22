import LogoLoop from './components/LogoLoop';

const clientLogos = [
  { src: "/logos/1.png", alt: "Client 1", href: "#" },
  { src: "/logos/2.png", alt: "Client 2", href: "#" },
  { src: "/logos/3.png", alt: "Client 3", href: "#" },
  { src: "/logos/4.png", alt: "Client 4", href: "#" },
  { src: "/logos/5.png", alt: "Client 5", href: "#" },
  { src: "/logos/6.png", alt: "Client 6", href: "#" },
  { src: "/logos/7.png", alt: "Client 7", href: "#" },
];

export default function Home() {
  return (
    <div className="md:px-0 px-0">
      <section
        className="relative h-screen min-h-[560px] w-full overflow-hidden rounded-2xl bg-no-repeat bg-top md:bg-center bg-cover sm:px-0 px-6"
        style={{ backgroundImage: "url('/hero-background.jpg')" }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(60,91,163,0.85) 0%, rgba(80,168,72,0.85) 100%)" }} />
        <div className="relative z-[1] mx-auto max-w-7xl h-full flex flex-col items-start justify-center text-left px-0 ">
          <div>
            <h1 className="text-white drop-shadow-md text-4xl sm:text-7xl font-extrabold tracking-tight">
              Global Logistics.
            </h1>
            <div className="mt-2">
              <ScrollFloat containerClassName="!my-2" textClassName="text-white">
                Individual Solutions.
              </ScrollFloat>
            </div>
            <div className="mt-10">
              <a href="#services" className="inline-block rounded-xl bg-white/20 backdrop-blur-md text-white px-8 py-4 text-base sm:text-lg font-semibold ring-1 ring-white/30 hover:bg-white/30">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-16 px-3">
        <div className="relative overflow-hidden rounded-2xl bg-[#3c5ba3]">
          <div className="relative mx-auto max-w-4xl text-center px-6 py-12 sm:px-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Caring for and Connecting Your Product to the World for Over 100 Years.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/90">
              Worldwide coverage – local knowhow. We service businesses of all sizes.
            </p>
            <p className="mt-4 text-base sm:text-lg text-white/90">
              At Damco we make it our mission to take away the complexities and provide you with a freight forwarding service that enables your business to grow.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-[#50a848] text-white text-sm font-semibold shadow-sm ring-1 ring-white/20 hover:opacity-90"
              >
                Let’s Talk
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center h-11 px-5 rounded-xl text-white text-sm font-semibold ring-1 ring-white/40 hover:bg-white/10"
              >
                Explore services
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-16 px-3">
        <div className="mx-auto max-w-2xl lg:mx-0 mb-12">
          <h2 className="text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Our Clients
          </h2>
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Trusted by leading companies worldwide
          </p>
        </div>
        
        <div style={{ height: '220px', position: 'relative', overflow: 'hidden'}}>
          <LogoLoop
            logos={clientLogos}
            speed={80}
            direction="left"
            logoHeight={200}
            gap={100}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Client logos"
          />
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl py-16 px-3">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Services
          </h2>
        </div>

        <div className="mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          <a href="/services/warehousing" className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden group shadow-sm ring-1 ring-black/10">
            <div className="absolute inset-0 bg-center bg-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300" style={{ backgroundImage: "url('/warehousing.jpeg')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white text-lg font-semibold">Warehousing</h3>
            </div>
          </a>

          <a href="/services/transportation" className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden group shadow-sm ring-1 ring-black/10">
            <div className="absolute inset-0 bg-center bg-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300" style={{ backgroundImage: "url('/transport.jpg')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white text-lg font-semibold">Transportation</h3>
            </div>
          </a>

          <a href="/services/ocean-freight" className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden group shadow-sm ring-1 ring-black/10">
            <div className="absolute inset-0 bg-center bg-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300" style={{ backgroundImage: "url('/ocean.jpg')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white text-lg font-semibold">Ocean Freight</h3>
            </div>
          </a>

          <a href="/services/air-freight" className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden group shadow-sm ring-1 ring-black/10">
            <div className="absolute inset-0 bg-center bg-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300" style={{ backgroundImage: "url('/air.jpeg')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white text-lg font-semibold">Air Freight</h3>
            </div>
          </a>

          <a href="/services/customs-clearance" className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden group shadow-sm ring-1 ring-black/10">
            <div className="absolute inset-0 bg-center bg-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300" style={{ backgroundImage: "url('/custom.jpg')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white text-lg font-semibold">Customs Clearance</h3>
            </div>
          </a>

          <a href="/services/project-logistics" className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden group shadow-sm ring-1 ring-black/10">
            <div className="absolute inset-0 bg-center bg-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300" style={{ backgroundImage: "url('/project.jpg')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white text-lg font-semibold">Project Logistics</h3>
            </div>
          </a>
        </div>
      </section>

      
    </div>
  );
}

import ScrollFloat from "./components/ScrollFloat";
