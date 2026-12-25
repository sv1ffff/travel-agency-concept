export type Airport = {
  code: string;
  city: string;
  country: string;
};

export const AIRPORTS: Airport[] = [
  { code: "CAI", city: "Cairo", country: "Egypt" },
  { code: "HBE", city: "Alexandria", country: "Egypt" },
  { code: "SSH", city: "Sharm El Sheikh", country: "Egypt" },
  { code: "LXR", city: "Luxor", country: "Egypt" },
  { code: "DXB", city: "Dubai", country: "UAE" },
  { code: "DOH", city: "Doha", country: "Qatar" },
  { code: "JED", city: "Jeddah", country: "Saudi Arabia" },
  { code: "IST", city: "Istanbul", country: "Türkiye" },
  { code: "ATH", city: "Athens", country: "Greece" },
  { code: "FCO", city: "Rome", country: "Italy" },
  { code: "MXP", city: "Milan", country: "Italy" },
  { code: "CDG", city: "Paris", country: "France" },
  { code: "LHR", city: "London", country: "United Kingdom" },
  { code: "AMS", city: "Amsterdam", country: "Netherlands" },
  { code: "BER", city: "Berlin", country: "Germany" },
  { code: "BCN", city: "Barcelona", country: "Spain" },
  { code: "JFK", city: "New York", country: "United States" },
  { code: "NRT", city: "Tokyo", country: "Japan" },
  { code: "DPS", city: "Bali", country: "Indonesia" },
  { code: "MLE", city: "Malé", country: "Maldives" },
];

export const findAirport = (code: string): Airport =>
  AIRPORTS.find((airport) => airport.code === code) ?? AIRPORTS[0];

export type Airline = {
  name: string;
  image: string;
  hub: string;
};

export const AIRLINES: Airline[] = [
  { name: "Skyline Airways", image: "/img/air-1.jpg", hub: "Cairo · DXB" },
  { name: "Aurora Air", image: "/img/air-2.jpg", hub: "Rome · Milan" },
  { name: "Meridian Air", image: "/img/air-3.jpg", hub: "London · Paris" },
  { name: "Nova Wings", image: "/img/air-4.jpg", hub: "Istanbul · Athens" },
  { name: "Falcon Jet", image: "/img/air-5.jpg", hub: "Doha · Jeddah" },
];

export type Hotel = {
  name: string;
  image: string;
  place: string;
  rating: number;
  distance: string;
  price: number;
  perks: string[];
};

export const HOTELS: Hotel[] = [
  {
    name: "Aurora Downtown Suites",
    image: "/img/hotel-1.jpg",
    place: "Dubai, UAE",
    rating: 5,
    distance: "0.6 km from city centre",
    price: 184,
    perks: ["Rooftop pool", "Airport transfer", "Free cancellation"],
  },
  {
    name: "Hotel Tropical Daisy",
    image: "/img/hotel-2.jpg",
    place: "Bali, Indonesia",
    rating: 5,
    distance: "1.22 km from city centre",
    price: 132,
    perks: ["Private pool", "Breakfast included", "Spa access"],
  },
  {
    name: "Casa Blue Lagoon",
    image: "/img/hotel-3.jpg",
    place: "Malé, Maldives",
    rating: 5,
    distance: "3.4 km from city centre",
    price: 246,
    perks: ["Overwater villa", "Sea-view deck", "Free cancellation"],
  },
];

export type Deal = {
  tag: string;
  title: string;
  body: string;
  image: string;
  label: string;
};

export const DEALS: Deal[] = [
  {
    tag: "DTOUR2026",
    title: "Luxury travel and airlines",
    body: "Luxury travel and airlines offer opulence, comfort and exclusivity for discerning travellers.",
    image: "/img/cabin.jpg",
    label: "Learn more",
  },
  {
    tag: "STAY",
    title: "Hotel bookings",
    body: "Hand-picked stays in 140 cities, with rates held for 24 hours.",
    image: "/img/deal-hotel.jpg",
    label: "Hotel bookings",
  },
  {
    tag: "REGIONAL",
    title: "Book domestic",
    body: "Same-day seats across Egypt, from Alexandria to Aswan.",
    image: "/img/deal-domestic.jpg",
    label: "Book domestic",
  },
];

export type FlightResult = {
  airline: string;
  code: string;
  depart: string;
  arrive: string;
  duration: string;
  stops: string;
  price: number;
};

const CARRIERS = [
  { airline: "Skyline Airways", code: "SL" },
  { airline: "Aurora Air", code: "AU" },
  { airline: "Meridian Air", code: "MD" },
  { airline: "Nova Wings", code: "NW" },
  { airline: "Falcon Jet", code: "FJ" },
];

const pad = (value: number) => value.toString().padStart(2, "0");

const hash = (input: string) => {
  let total = 0;
  for (let index = 0; index < input.length; index += 1) {
    total = (total * 31 + input.charCodeAt(index)) % 100000;
  }
  return total;
};

export const buildFlights = (
  from: string,
  to: string,
  date: string,
): FlightResult[] => {
  const seed = hash(`${from}${to}${date}`);
  return [0, 1, 2].map((index) => {
    const carrier = CARRIERS[(seed + index * 2) % CARRIERS.length];
    const departHour = 6 + ((seed + index * 5) % 13);
    const departMinute = ((seed + index * 17) % 4) * 15;
    const durationMinutes = 130 + ((seed + index * 37) % 190);
    const arrivalTotal = departHour * 60 + departMinute + durationMinutes;
    const hours = Math.floor(durationMinutes / 60);
    const minutes = durationMinutes % 60;
    return {
      airline: carrier.airline,
      code: `${carrier.code} ${100 + ((seed + index * 11) % 800)}`,
      depart: `${pad(departHour)}:${pad(departMinute)}`,
      arrive: `${pad(Math.floor(arrivalTotal / 60) % 24)}:${pad(arrivalTotal % 60)}`,
      duration: `${hours}h ${pad(minutes)}m`,
      stops: index === 2 ? "1 stop" : "Direct",
      price: 148 + ((seed + index * 53) % 210),
    };
  });
};
