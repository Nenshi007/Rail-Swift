
import { Station, Train, TrainClassType } from './types';

export const CITY_LIST = [
  "Mumbai", "Delhi", "Surat", "Ahmedabad", "Bengaluru", "Chennai", "Hyderabad",
  "Kolkata", "Jaipur", "Vadodara", "Pune", "Nagpur", "Lucknow", "Patna",
  "Indore", "Bhopal", "Varanasi", "Gorakhpur", "Rajkot", "Kanpur",
  "Nashik", "Ranchi", "Amritsar", "Agra", "Goa", "Jodhpur",
  "Udaipur", "Madgaon", "Hapa", "Surendranagar", "Anand", "Bharuch"
];

// Map class type to standard prices for demo
const PRICE_MAP: Record<TrainClassType, number> = {
  '1A': 3200,
  '2A': 2100,
  '3A': 1450,
  'SL': 550,
  'CC': 850,
  'EC': 1800,
  '2S': 180
};

const CLASS_NAMES: Record<TrainClassType, string> = {
  '1A': 'First AC',
  '2A': 'Second AC',
  '3A': 'Third AC',
  'SL': 'Sleeper',
  'CC': 'AC Chair Car',
  'EC': 'Exec. Chair Car',
  '2S': 'Second Sitting'
};

const generateClasses = (types: string[]) => {
  return types.map(t => ({
    type: t as TrainClassType,
    name: CLASS_NAMES[t as TrainClassType] || t,
    price: PRICE_MAP[t as TrainClassType] || 500,
    available: Math.floor(Math.random() * 100) + 5
  }));
};

export const TRAINS: Train[] = [
  {
    id: "12951",
    number: "12951",
    name: "Mumbai Rajdhani Express",
    from: "Mumbai Central",
    to: "New Delhi",
    departure: "16:35",
    arrival: "08:35",
    duration: "16h 00m",
    classes: generateClasses(["SL", "3A", "2A", "1A"])
  },
  {
    id: "12009",
    number: "12009",
    name: "Shatabdi Express",
    from: "Mumbai Central",
    to: "Ahmedabad",
    departure: "06:00",
    arrival: "12:45",
    duration: "06h 45m",
    classes: generateClasses(["CC", "EC"])
  },
  {
    id: "12627",
    number: "12627",
    name: "Karnataka Express",
    from: "New Delhi",
    to: "Bengaluru",
    departure: "21:15",
    arrival: "06:40",
    duration: "33h 25m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "12479",
    number: "12479",
    name: "Goa Sampark Kranti",
    from: "Delhi Hazrat Nizamuddin",
    to: "Madgaon",
    departure: "06:00",
    arrival: "08:00",
    duration: "26h 00m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "19038",
    number: "19038",
    name: "Avadh Express",
    from: "Bandra Terminus",
    to: "Gorakhpur",
    departure: "22:40",
    arrival: "06:00",
    duration: "31h 20m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "22963",
    number: "22963",
    name: "Surat - Hapa Intercity",
    from: "Surat",
    to: "Hapa",
    departure: "06:10",
    arrival: "13:05",
    duration: "06h 55m",
    classes: generateClasses(["SL", "CC"])
  },
  {
    id: "22953",
    number: "22953",
    name: "Gujarat Superfast Express",
    from: "Mumbai Central",
    to: "Ahmedabad",
    departure: "05:45",
    arrival: "13:10",
    duration: "07h 25m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "16532",
    number: "16532",
    name: "Garib Nawaz Express",
    from: "Ajmer",
    to: "Bengaluru",
    departure: "06:15",
    arrival: "20:30",
    duration: "38h 15m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "12622",
    number: "12622",
    name: "Tamil Nadu Express",
    from: "New Delhi",
    to: "Chennai Central",
    departure: "22:00",
    arrival: "07:00",
    duration: "33h 00m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "12235",
    number: "12235",
    name: "Anand Vihar - Kanpur Tejas",
    from: "Anand Vihar Terminal",
    to: "Kanpur Central",
    departure: "15:15",
    arrival: "19:30",
    duration: "04h 15m",
    classes: generateClasses(["CC", "EC"])
  },
  {
    id: "12137",
    number: "12137",
    name: "Punjab Mail",
    from: "Mumbai CSMT",
    to: "Amritsar",
    departure: "19:35",
    arrival: "05:10",
    duration: "33h 35m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "12841",
    number: "12841",
    name: "Coromandel Express",
    from: "Howrah",
    to: "Chennai Central",
    departure: "15:20",
    arrival: "17:00",
    duration: "25h 40m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "12123",
    number: "12123",
    name: "Deccan Queen",
    from: "Mumbai CSMT",
    to: "Pune",
    departure: "17:10",
    arrival: "20:25",
    duration: "03h 15m",
    classes: generateClasses(["CC", "2S"])
  },
  {
    id: "12905",
    number: "12905",
    name: "Porbandar Express",
    from: "Howrah",
    to: "Hapa",
    departure: "21:10",
    arrival: "14:20",
    duration: "41h 10m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "12424",
    number: "12424",
    name: "Dibrugarh Rajdhani",
    from: "New Delhi",
    to: "Guwahati",
    departure: "16:20",
    arrival: "19:00",
    duration: "26h 40m",
    classes: generateClasses(["3A", "2A", "1A"])
  },
  {
    id: "22119",
    number: "22119",
    name: "Tejas Express",
    from: "Mumbai CSMT",
    to: "Madgaon",
    departure: "05:50",
    arrival: "14:00",
    duration: "08h 10m",
    classes: generateClasses(["CC", "EC"])
  },
  {
    id: "12615",
    number: "12615",
    name: "Grand Trunk Express",
    from: "Chennai Central",
    to: "New Delhi",
    departure: "18:50",
    arrival: "06:30",
    duration: "35h 40m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "12925",
    number: "12925",
    name: "Paschim Express",
    from: "Bandra Terminus",
    to: "Amritsar",
    departure: "11:30",
    arrival: "20:10",
    duration: "32h 40m",
    classes: generateClasses(["SL", "3A", "2A"])
  },
  {
    id: "12002",
    number: "12002",
    name: "New Delhi Shatabdi",
    from: "New Delhi",
    to: "Bhopal",
    departure: "06:00",
    arrival: "14:15",
    duration: "08h 15m",
    classes: generateClasses(["CC", "EC"])
  },
  {
    id: "12723",
    number: "12723",
    name: "Telangana Express",
    from: "Hyderabad",
    to: "New Delhi",
    departure: "06:00",
    arrival: "09:05",
    duration: "27h 05m",
    classes: generateClasses(["SL", "3A", "2A"])
  }
];

export const OFFERS = [
  { id: 1, title: 'Summer Special', discount: '20% OFF', code: 'SUMMER20', image: 'https://picsum.photos/seed/travel1/400/200' },
  { id: 2, title: 'First Booking', discount: '₹200 OFF', code: 'RAILNEW', image: 'https://picsum.photos/seed/travel2/400/200' },
  { id: 3, title: 'Bank Offer', discount: '10% Cashback', code: 'HDFC10', image: 'https://picsum.photos/seed/travel3/400/200' },
];
