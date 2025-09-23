export default function ServicesIndexPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 space-y-8">
      <h1 className="text-3xl font-semibold">Services</h1>
      <p>Explore our forwarding and logistics solutions tailored to your business.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a href="/services/ocean-freight" className="rounded-md border border-black/10 p-4">Ocean Freight</a>
        <a href="/services/air-freight" className="rounded-md border border-black/10 p-4">Air Freight</a>
        <a href="/services/customs-clearance" className="rounded-md border border-black/10 p-4">Customs Clearance</a>
        <a href="/services/warehousing" className="rounded-md border border-black/10 p-4">Warehousing</a>
        <a href="/services/transportation" className="rounded-md border border-black/10 p-4">Transportation</a>
        <a href="/services/project-logistics" className="rounded-md border border-black/10 p-4">Project Logistics</a>
      </div>
    </div>
  );
}



