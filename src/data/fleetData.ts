import { EventPackage, TripType, Vehicle, VehicleCategory } from '../types';

export const MAX_TOTAL_CARS = 30;

export const BUSINESS_CONTACT = {
  name: 'Vinod Travels',
  phoneRaw: '9839274633',
  phoneIntl: '+919839274633',
  phoneDisplay: '+91 98392 74633',
  email: 'vinodyashgas@gmail.com',
  whatsappUrl: (message: string) =>
    `https://wa.me/919839274633?text=${encodeURIComponent(message)}`,
};

export const DECOR_PRICING = {
  none: { label: 'Standard Clean', price: 0, desc: 'Spotless AC car with white ribbons off' },
  minimal: { label: 'Minimal Ribbon', price: 600, desc: 'Satin door & hood ribbons for baraat' },
  floral_vip: { label: 'VIP Floral Decor', price: 2200, desc: 'Fresh marigold & jasmine bridal styling' },
} as const;

export const TRIP_TYPES: { id: TripType; label: string; short: string; desc: string }[] = [
  { id: 'wedding', label: 'Wedding & Baraat', short: 'Shadi', desc: 'Synced convoy for dulha, family & guests' },
  { id: 'party', label: 'Party & Events', short: 'Party', desc: 'Late-night pickups, reception & celebration' },
  { id: 'outstation', label: 'Outstation Tour', short: 'Outstation', desc: 'Round-trip highways, pilgrimage & hills' },
  { id: 'airport', label: 'Airport Transfer', short: 'Airport', desc: 'On-time flight tracking & luggage space' },
  { id: 'local', label: 'Local Rental', short: 'Local', desc: 'Flexible 8hr / 80km city packages' },
  { id: 'corporate', label: 'Corporate Fleet', short: 'Corporate', desc: 'Bulk executive transport & conferences' },
];

export const CATEGORIES: { id: VehicleCategory; label: string }[] = [
  { id: 'all', label: 'All Fleet' },
  { id: 'ertiga', label: 'Ertiga Special' },
  { id: 'mpv', label: 'Family MPV' },
  { id: 'sedan', label: 'Sedan' },
  { id: 'suv', label: 'SUV & Luxury' },
  { id: 'group', label: 'Tempo Traveller' },
  { id: 'wedding', label: 'Wedding Ready' },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'ertiga-pearl-white',
    name: 'Maruti Suzuki Ertiga',
    brand: 'Maruti Suzuki',
    modelYear: '2025 VXi / ZXi',
    category: ['ertiga', 'mpv', 'wedding'],
    primaryBadge: 'Signature Fleet',
    isFlagship: true,
    seats: 7,
    luggage: 3,
    fuel: 'CNG / Petrol',
    transmission: 'Manual',
    ac: 'Dual-Zone Rear AC',
    pricePerDay: 2400,
    pricePerKm: 13,
    weddingPackageRate: 3000,
    availableUnits: 18,
    image: '/images/ertiga.jpg',
    colorName: 'Pearl Arctic White',
    colorHex: '#F5F5F7',
    rating: 4.9,
    tripsCompleted: 1480,
    highlights: [
      '18 matched white Ertigas ready for Baraat',
      'Rear roof AC vents for full 3-row comfort',
      'Spacious 7-seater with folding luggage bay',
      'Uniformed experienced drivers included',
    ],
    description:
      'Our flagship vehicle at Vinod Travels. Spotless Pearl Arctic White Maruti Suzuki Ertiga ideal for weddings, family functions, outstation tours, and coordinated convoys up to 18 matching units.',
  },
  {
    id: 'ertiga-tour-m',
    name: 'Ertiga Tour M (AC CNG)',
    brand: 'Maruti Suzuki',
    modelYear: '2025 Fleet Ed.',
    category: ['ertiga', 'mpv', 'wedding'],
    primaryBadge: 'Best Value',
    seats: 7,
    luggage: 3,
    fuel: 'CNG / Petrol',
    transmission: 'Manual',
    ac: 'Rear AC Vents',
    pricePerDay: 2150,
    pricePerKm: 12,
    weddingPackageRate: 2700,
    availableUnits: 12,
    image: '/images/ertiga.jpg',
    colorName: 'Superior White',
    colorHex: '#EFEFEF',
    rating: 4.8,
    tripsCompleted: 1120,
    highlights: [
      'Most economical 7-seater for bulk bookings',
      'Smooth highway ride for long guest drops',
      'Clean white fabric seat covers & floor mats',
      'Great match alongside ZXi Ertiga convoys',
    ],
    description:
      'Specially maintained for large wedding parties, guest shuttles, and multi-day outstation trips where comfort and budget both matter. Book alongside ZXi Ertigas to reach 30 cars effortlessly.',
  },
  {
    id: 'innova-crysta',
    name: 'Toyota Innova Crysta',
    brand: 'Toyota',
    modelYear: '2025 GX / VX',
    category: ['mpv', 'wedding'],
    primaryBadge: 'VIP Guest Choice',
    seats: 7,
    luggage: 4,
    fuel: 'Diesel',
    transmission: 'Manual',
    ac: 'Tri-Zone Auto AC',
    pricePerDay: 3600,
    pricePerKm: 18,
    weddingPackageRate: 4400,
    availableUnits: 10,
    image: '/images/innova-crysta.jpg',
    colorName: 'Platinum White Pearl',
    colorHex: '#F2F2EE',
    rating: 4.9,
    tripsCompleted: 940,
    highlights: [
      'Plush captain seats in the middle row',
      'Whisper-quiet cabin for senior family & VIPs',
      'Heavy luggage capacity for airport convoys',
      'Perfect lead companion to Ertiga fleets',
    ],
    description:
      'Preferred for VIP guests, close relatives, and corporate leadership. Combines unmatched suspension comfort with an executive Platinum White presence.',
  },
  {
    id: 'maruti-dzire',
    name: 'Maruti Suzuki Dzire',
    brand: 'Maruti Suzuki',
    modelYear: '2025 VXi',
    category: ['sedan', 'wedding'],
    primaryBadge: 'Budget Friendly',
    seats: 5,
    luggage: 3,
    fuel: 'CNG / Petrol',
    transmission: 'Manual',
    ac: 'Auto Climate AC',
    pricePerDay: 1800,
    pricePerKm: 11,
    weddingPackageRate: 2300,
    availableUnits: 10,
    image: '/images/dzire.jpg',
    colorName: 'Metallic Silver',
    colorHex: '#CFD3D8',
    rating: 4.8,
    tripsCompleted: 1320,
    highlights: [
      'Ideal for couples, priests & small family drops',
      'Fast city maneuvering & easy venue parking',
      'Low per-km cost for frequent station shuttles',
      'Clean boot for up to 3 medium suitcases',
    ],
    description:
      'Reliable compact sedan for smooth airport transfers, station pickups, intimate party rides, and quick wedding errands alongside larger MPVs.',
  },
  {
    id: 'mahindra-scorpio-n',
    name: 'Mahindra Scorpio-N',
    brand: 'Mahindra',
    modelYear: '2025 Z8',
    category: ['suv', 'wedding'],
    primaryBadge: 'Bridal / Baraat SUV',
    seats: 7,
    luggage: 3,
    fuel: 'Diesel',
    transmission: 'Manual',
    ac: 'Dual-Zone Auto AC',
    pricePerDay: 3900,
    pricePerKm: 20,
    weddingPackageRate: 4800,
    availableUnits: 6,
    image: '/images/scorpio-n.jpg',
    colorName: 'Napoli Black',
    colorHex: '#1C1D20',
    rating: 4.9,
    tripsCompleted: 520,
    highlights: [
      'Bold black convoy presence for Baraat & groom entry',
      'Optional fresh floral bridal hood decoration',
      'High ground clearance for rural & farm venues',
      'Frequently booked in sets of 2–6 units',
    ],
    description:
      'The unmistakable crowd favorite for grand Baraat processions, groom arrivals, and evening parties. Book in matching pairs or lead your white Ertiga wedding convoy.',
  },
  {
    id: 'tempo-traveller',
    name: 'Force Tempo Traveller',
    brand: 'Force Motors',
    modelYear: '2025 Urbania 17-S',
    category: ['group', 'wedding'],
    primaryBadge: 'Group Shuttle',
    seats: 17,
    luggage: 12,
    fuel: 'Diesel',
    transmission: 'Manual',
    ac: 'Roof Individual AC',
    pricePerDay: 5800,
    pricePerKm: 28,
    weddingPackageRate: 7200,
    availableUnits: 5,
    image: '/images/tempo-traveller.jpg',
    colorName: 'Arctic White',
    colorHex: '#F3F4F6',
    rating: 4.8,
    tripsCompleted: 615,
    highlights: [
      '17 push-back reclining luxury seats',
      'Music system, charging ports & ample legroom',
      'Moves full guest families together in one vehicle',
      'Best for airport-to-hotel wedding shuttles',
    ],
    description:
      'Keep the entire family celebrating together on one ride. Spacious 17-seater AC traveller equipped with reading lamps, charging ports, and luggage carrier.',
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'royal-shadi-30',
    title: 'Grand Shadi Convoy',
    hindiTag: 'Full 30-Car Fleet',
    subtitle: 'Maximum-capacity white wedding convoy for big celebrations & outstation baraat.',
    totalCars: 30,
    idealFor: '200+ guests',
    badge: '15% Bulk Off',
    discountPercent: 15,
    estimatedSavings: 14190,
    items: [
      { vehicleId: 'ertiga-pearl-white', quantity: 14, decor: 'minimal' },
      { vehicleId: 'ertiga-tour-m', quantity: 6, decor: 'minimal' },
      { vehicleId: 'innova-crysta', quantity: 4, decor: 'minimal' },
      { vehicleId: 'maruti-dzire', quantity: 3, decor: 'none' },
      { vehicleId: 'mahindra-scorpio-n', quantity: 1, decor: 'floral_vip' },
      { vehicleId: 'tempo-traveller', quantity: 2, decor: 'none' },
    ],
    features: [
      'Dedicated Vinod Travels fleet supervisor on-site',
      'Coordinated arrival time & WhatsApp live tracking group',
      '1 Scorpio-N lead SUV with fresh VIP floral bridal decor included',
      'Backup standby car on call for zero-stress events',
    ],
  },
  {
    id: 'ertiga-baraat-12',
    title: 'Ertiga Baraat Pack',
    hindiTag: 'Most Booked',
    subtitle: 'Uniform fleet of white Maruti Suzuki Ertigas paired with a lead Fortuner or Scorpio-N.',
    totalCars: 12,
    idealFor: '75–85 guests',
    badge: '10% Bulk Off',
    discountPercent: 10,
    estimatedSavings: 3820,
    items: [
      { vehicleId: 'ertiga-pearl-white', quantity: 9, decor: 'minimal' },
      { vehicleId: 'innova-crysta', quantity: 2, decor: 'minimal' },
      { vehicleId: 'mahindra-scorpio-n', quantity: 1, decor: 'floral_vip' },
    ],
    features: [
      'All matching Pearl Arctic White Ertigas for clean photos',
      'Uniformed drivers briefed on venue route & baraat timing',
      'Satin ribbon wedding styling on every vehicle',
      'Transparent single consolidated GST-ready invoice',
    ],
  },
  {
    id: 'party-night-6',
    title: 'Party & Reception Set',
    hindiTag: 'Evening Events',
    subtitle: 'Mix of Ertiga, Scorpio-N & Dzire for late-night receptions, birthdays & corporate galas.',
    totalCars: 6,
    idealFor: '30–40 guests',
    badge: '5% Bulk Off',
    discountPercent: 5,
    estimatedSavings: 895,
    items: [
      { vehicleId: 'ertiga-pearl-white', quantity: 3, decor: 'none' },
      { vehicleId: 'mahindra-scorpio-n', quantity: 2, decor: 'none' },
      { vehicleId: 'maruti-dzire', quantity: 1, decor: 'none' },
    ],
    features: [
      'Flexible late-night return window until 2:00 AM',
      'Door-to-door pickups across multiple city locations',
      'Verified chauffeurs with zero surge pricing',
      'Easy extension by hours directly from My Bookings',
    ],
  },
];

export const BULK_DISCOUNT_TIERS = [
  { minCars: 1, maxCars: 4, percent: 0, label: 'Standard Rate' },
  { minCars: 5, maxCars: 9, percent: 5, label: '5–9 Cars · 5% Off' },
  { minCars: 10, maxCars: 19, percent: 10, label: '10–19 Cars · 10% Off' },
  { minCars: 20, maxCars: 30, percent: 15, label: '20–30 Cars · 15% Off' },
];

export function getBulkDiscountPercent(totalCars: number): number {
  if (totalCars >= 20) return 15;
  if (totalCars >= 10) return 10;
  if (totalCars >= 5) return 5;
  return 0;
}

export const TESTIMONIALS = [
  {
    name: 'Rajesh Sharma',
    event: 'Daughter’s Wedding · 22 Cars',
    quote:
      'We booked 14 white Ertigas, 4 Innovas, 2 Scorpios, and 2 Tempo Travellers from Vinod Travels in one single order. Every car arrived 30 minutes early, spotless and matching.',
    rating: 5,
    initials: 'RS',
  },
  {
    name: 'Ankita & Vivek Verma',
    event: 'Reception & Airport Shuttles · 8 Cars',
    quote:
      'Being able to select Ertiga and Dzire together and check our full booking list after logging in saved us hours of phone calls. Clean billing, polite drivers, zero surprises.',
    rating: 5,
    initials: 'AV',
  },
  {
    name: 'Manish Patel',
    event: 'Family Pilgrimage & Party · 5 Ertigas',
    quote:
      'Their Ertigas are newer models with strong rear AC and comfortable seats. We always come back to Vinod Travels for family functions and outstation trips.',
    rating: 5,
    initials: 'MP',
  },
  {
    name: 'Deepak Nair',
    event: 'Corporate Annual Meet · 16 Cars',
    quote:
      'Booked a mixed fleet of Ertigas, Innova Crystas, and a Tempo Traveller for outstation guests. The 10% bulk discount and single invoice made approvals effortless.',
    rating: 5,
    initials: 'DN',
  },
];

export const FAQS = [
  {
    q: 'Can I book Ertiga along with other cars in one booking?',
    a: 'Yes. Add Maruti Suzuki Ertiga and mix it with Innova Crysta, Dzire, Fortuner, Scorpio-N, or Force Tempo Traveller inside your Fleet Cart. You can book anywhere from 1 car up to 30 cars together on a single booking and invoice.',
  },
  {
    q: 'How do bulk discounts work for wedding & party bookings?',
    a: 'Discounts apply automatically as you add cars to your fleet: 5% off for 5–9 cars, 10% off for 10–19 cars, and 15% off for 20–30 cars. You see your exact savings live before confirming.',
  },
  {
    q: 'How can I check or cancel my booking later?',
    a: 'Create an account or sign in using the Log in button in the top navigation bar. Open My Bookings anytime to view confirmed vehicle breakdowns, pickup times, total fare, print your invoice, or cancel a booking.',
  },
  {
    q: 'Are wedding flower & ribbon decorations available?',
    a: 'Yes. For each car in your Fleet Cart you can choose Standard Clean (free), Minimal Satin Ribbon (+₹600/car), or VIP Fresh Floral Decor (+₹2,200/car) — ideal for the Dulha Scorpio-N or lead Ertiga.',
  },
  {
    q: 'What is included in the estimated price?',
    a: 'Your live estimate includes vehicle rental, driver allowance (₹300/car/day), optional wedding decor, and applicable bulk discount. Highway tolls, state permits, and parking are billed strictly at actuals with receipts.',
  },
  {
    q: 'Do you provide a fleet coordinator for 10+ cars?',
    a: 'Yes. Every wedding or event booking of 10 or more vehicles automatically includes a dedicated Vinod Travels coordinator who manages driver lineup, arrival timing, and standby backup cars.',
  },
];
