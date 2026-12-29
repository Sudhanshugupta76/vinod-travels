export type VehicleCategory =
  | 'all'
  | 'ertiga'
  | 'mpv'
  | 'sedan'
  | 'suv'
  | 'group'
  | 'wedding';

export type TripType =
  | 'wedding'
  | 'party'
  | 'outstation'
  | 'airport'
  | 'local'
  | 'corporate';

export type DecorOption = 'none' | 'minimal' | 'floral_vip';

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  modelYear: string;
  category: Exclude<VehicleCategory, 'all'>[];
  primaryBadge?: string;
  isFlagship?: boolean;
  seats: number;
  luggage: number;
  fuel: 'CNG / Petrol' | 'Petrol / Hybrid' | 'Diesel' | 'Petrol';
  transmission: 'Manual' | 'Automatic';
  ac: string;
  pricePerDay: number; // Base local/wedding day rate (INR)
  pricePerKm: number; // Outstation per km rate (INR)
  weddingPackageRate: number; // Special Shadi/Baraat 12hr/full event rate (INR)
  availableUnits: number; // Max units available in fleet
  image: string;
  colorName: string;
  colorHex: string;
  rating: number;
  tripsCompleted: number;
  highlights: string[];
  description: string;
}

export interface FleetSelectionItem {
  vehicleId: string;
  quantity: number;
  decor: DecorOption;
}

export interface EventPackage {
  id: string;
  title: string;
  hindiTag: string;
  subtitle: string;
  totalCars: number;
  idealFor: string;
  badge: string;
  discountPercent: number;
  estimatedSavings: number;
  items: { vehicleId: string; quantity: number; decor: DecorOption }[];
  features: string[];
}

export interface BookingDetails {
  tripType: TripType;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  returnDate: string;
  pickupTime: string;
  estimatedKm: number;
  withDriver: boolean;
  eventNotes: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
}

export interface BookingVehicleSnapshot {
  vehicleId: string;
  vehicleName: string;
  brand: string;
  image: string;
  quantity: number;
  unitPricePerDay: number;
  decor: DecorOption;
  decorCostPerCar: number;
  subtotal: number;
}

export type BookingStatus = 'Confirmed' | 'Pending Dispatch' | 'Completed' | 'Cancelled';

export interface BookingRecord {
  id: string;
  userId: string;
  createdAt: string;
  status: BookingStatus;
  tripType: TripType;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  returnDate: string;
  pickupTime: string;
  days: number;
  estimatedKm: number;
  totalCars: number;
  vehicles: BookingVehicleSnapshot[];
  baseTotal: number;
  decorTotal: number;
  driverAllowance: number;
  bulkDiscountPercent: number;
  bulkDiscountAmount: number;
  grandTotal: number;
  paymentMode: 'Pay Advance (20%)' | 'Pay at Pickup' | 'UPI / Bank Invoice';
  advancePaid: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  eventNotes: string;
}

export interface UserAccount {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  password: string;
  joinedAt: string;
}

export type AuthModalMode = 'login' | 'signup';
