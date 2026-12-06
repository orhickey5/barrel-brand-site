// Services, from the old site's services menu and homepage. Copy rewritten to be shorter.
// `icon` is an Icon.astro name. `symptoms` feed the "What's it doing?" helper on the homepage.
export type Service = { slug: string; name: string; icon: string; short: string; popular?: boolean };

export const services: Service[] = [
  { slug: 'brakes', name: 'Brakes', icon: 'brake', short: 'Pads, rotors, calipers and lines. Squeals and grinding fixed.', popular: true },
  { slug: 'check-engine', name: 'Check Engine Light', icon: 'engine', short: 'Computer diagnostics that find the real cause, explained in plain English.', popular: true },
  { slug: 'oil-maintenance', name: 'Oil Change & Maintenance', icon: 'oil', short: 'Oil, filters, fluids and 30k / 60k / 90k / 120k-mile services.', popular: true },
  { slug: 'inspection', name: 'NYS Inspection', icon: 'clipboard', short: 'Certified New York State inspection station, plus emissions repairs.', popular: true },
  { slug: 'tires', name: 'Tires & Alignment', icon: 'tire', short: 'New tires, rotations, balancing, flat repair and alignments.', popular: true },
  { slug: 'ac-heat', name: 'A/C & Heating', icon: 'snow', short: 'Cold A/C in July and real heat in January.', popular: true },
  { slug: 'engine', name: 'Engine Repair', icon: 'wrench', short: 'Tune-ups, belts, hoses, timing, leaks and major engine work.' },
  { slug: 'transmission', name: 'Transmission & Drivetrain', icon: 'gear', short: 'Slipping, hard shifts, CV axles, differentials and drivelines.' },
  { slug: 'suspension', name: 'Steering & Suspension', icon: 'suspension', short: 'Shocks, struts and steering for a straight, quiet ride.' },
  { slug: 'electrical', name: 'Battery & Electrical', icon: 'battery', short: 'Batteries, starters, alternators and electrical gremlins.' },
  { slug: 'exhaust', name: 'Mufflers & Exhaust', icon: 'exhaust', short: 'Loud exhaust, leaks, catalytic converters and pipes.' },
  { slug: 'hybrid', name: 'Hybrid Service', icon: 'leaf', short: 'Certified hybrid repair at our Centereach shop.' },
  { slug: 'fleet', name: 'Fleet Service', icon: 'truck', short: 'Vans, trucks and work fleets kept on the road with custom plans.' },
];

export const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

// "What's your car doing?" helper. Each symptom suggests services and a plain-English note.
// Notes are general guidance, not a diagnosis.
export const symptoms = [
  { id: 'light', label: 'Warning light is on', icon: 'engine', picks: ['check-engine'], note: 'A steady check-engine light means get it checked soon. A flashing one means pull over and call us: it can damage the catalytic converter.' },
  { id: 'squeal', label: 'Squealing or grinding when I stop', icon: 'brake', picks: ['brakes'], note: 'Squealing is usually the pad wear indicator. Grinding means metal on metal, so don’t wait on that one.' },
  { id: 'pull', label: 'Pulls, shakes or wanders', icon: 'suspension', picks: ['tires', 'suspension'], note: 'Often an alignment, a tire or a worn suspension part. We’ll road-test it and show you what we find.' },
  { id: 'start', label: 'Slow to start or won’t start', icon: 'battery', picks: ['electrical'], note: 'Most of the time it’s the battery, starter or alternator. We test all three.' },
  { id: 'leak', label: 'Leaking or a strange smell', icon: 'oil', picks: ['engine', 'oil-maintenance'], note: 'The color tells a lot: brown is oil, green or pink is coolant, red is transmission fluid. Snap a photo and send it with your request.' },
  { id: 'shift', label: 'Shifting feels wrong', icon: 'gear', picks: ['transmission'], note: 'Slipping, delays or hard shifts are worth checking early, before a small fix becomes a big one.' },
  { id: 'ac', label: 'A/C blows warm', icon: 'snow', picks: ['ac-heat'], note: 'Usually low refrigerant from a leak, or a failing compressor or blend door. We find the leak, not just top it up.' },
  { id: 'due', label: 'It’s just due for service', icon: 'oil', picks: ['oil-maintenance', 'inspection'], note: 'We follow your manufacturer’s schedule, which keeps your factory warranty in effect.' },
];
