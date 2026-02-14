
import { TravelMode, Trip, TripCategory } from './types';

export const LOCATION_DATA: Record<string, string[]> = {
  "Andaman and Nicobar": ["Port Blair", "Havelock Island", "Neil Island", "Diglipur", "Baratang"],
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Tirupati", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Kakinada"],
  "Arunachal Pradesh": ["Itanagar", "Tawang", "Ziro", "Pasighat", "Bomdila", "Roing"],
  "Assam": ["Guwahati", "Dibrugarh", "Silchar", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Kaziranga"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Nalanda", "Rajgir"],
  "Chandigarh": ["Chandigarh"],
  "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Jagdalpur", "Ambikapur"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Diu", "Silvassa"],
  "Delhi NCR": ["Delhi", "New Delhi", "Gurugram", "Noida", "Ghaziabad", "Faridabad"],
  "Goa": ["North Goa", "South Goa", "Panaji", "Margao", "Vasco da Gama", "Mapusa", "Calangute", "Palolem"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar", "Kutch", "Somnath", "Dwarka"],
  "Haryana": ["Gurgaon", "Faridabad", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar", "Karnal"],
  "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala", "Kullu", "Dalhousie", "Solan", "Mandi", "Kasol", "Spiti Valley", "Kaza"],
  "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Kathua", "Gulmarg", "Pahalgam", "Sonamarg", "Patnitop"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh", "Giridih"],
  "Karnataka": ["Bangalore", "Mysore", "Hubli", "Dharwad", "Mangalore", "Belgaum", "Gulbarga", "Shimoga", "Hampi", "Coorg", "Gokarna", "Udupi"],
  "Kerala": ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam", "Alappuzha", "Palakkad", "Munnar", "Wayanad", "Varkala", "Thekkady"],
  "Ladakh": ["Leh", "Kargil", "Nubra Valley", "Pangong", "Zanskar"],
  "Lakshadweep": ["Kavaratti", "Agatti", "Minicoy", "Bangaram"],
  "Madhya Pradesh": ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Rewa", "Khajuraho", "Pachmarhi", "Kanha", "Bandhavgarh"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Pimpri-Chinchwad", "Nashik", "Kalyan-Dombivli", "Aurangabad", "Solapur", "Lonavala", "Mahabaleshwar", "Shirdi", "Alibaug"],
  "Manipur": ["Imphal", "Churachandpur", "Thoubal"],
  "Meghalaya": ["Shillong", "Tura", "Cherrapunji", "Jowai", "Mawlynnong"],
  "Mizoram": ["Aizawl", "Lunglei", "Champhai"],
  "Nagaland": ["Kohima", "Dimapur", "Mokokchung", "Wokha"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Konark", "Balasore"],
  "Puducherry": ["Puducherry", "Karaikal", "Mahe", "Yanam"],
  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Pathankot", "Hoshiarpur"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur", "Bhilwara", "Alwar", "Jaisalmer", "Mount Abu", "Pushkar", "Chittorgarh"],
  "Sikkim": ["Gangtok", "Namchi", "Pelling", "Lachung", "Ravangla"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tiruppur", "Erode", "Vellore", "Ooty", "Kodaikanal", "Rameshwaram", "Kanyakumari"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Ramagundam", "Khammam"],
  "Tripura": ["Agartala", "Dharmanagar", "Udaipur"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Meerut", "Varanasi", "Prayagraj", "Bareilly", "Aligarh", "Noida", "Mathura", "Ayodhya", "Jhansi"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Kashipur", "Rishikesh", "Nainital", "Mussoorie", "Jim Corbett"],
  "West Bengal": ["Kolkata", "Howrah", "Asansol", "Siliguri", "Durgapur", "Bardhaman", "Malda", "Darjeeling", "Kalimpong", "Digha", "Sundarbans"]
};

export const STATES = Object.keys(LOCATION_DATA).sort();

// Highly reliable Unsplash IDs for Indian Travel
export const UNSPLASH_IDS = [
  "1524492412937-b28074a5d7da", // Taj Mahal
  "1506461883276-594a12b11cf3", // Munnar Tea
  "1548013146-72479768bada", // Varanasi Ghats
  "1526481285228-5adc2f8e8d05", // Jaipur Palace
  "1514222134-b57cbb8ce073", // Golden Temple
  "1518709268805-4e9042af9f23", // Himalayas
  "1564507592333-c60657eaa0af", // Gateway of India
  "1597160133599-8124296d32bf", // Ladakh Roads
  "1531737212413-667205e0cda3", // Hampi Ruins
  "1507525428034-b723cf961d3e", // Beach Side
  "1510123544624-119962e7c8d1", // Alleppey Backwaters
  "1477587458883-47145ed94245", // Rajasthan Forts
  "1532664191463-1ca282d8a54d", // Ancient Arch
  "1585129819171-80dc450e0fbf", // Old Delhi
  "1602216056096-3b40cc0c9944", // Modern Delhi
  "1503177119275-0aa32b3a9368", // Tropical Kerala
  "1496372412473-e8548ffd82bc", // Busy Market
  "1464146072230-91cabc70e266", // Hill Station
  "1524230572899-a752b3835840"  // City Life
];

const generateRandomTrips = (): Trip[] => {
  const modes = [TravelMode.FLIGHT, TravelMode.TRAIN, TravelMode.BUS, TravelMode.CAB, TravelMode.TOUR];
  const categories: TripCategory[] = ['Family', 'Couples', 'Solo', 'Adventure', 'Religious'];
  const trips: Trip[] = [];

  const getRandomLocation = () => {
    const state = STATES[Math.floor(Math.random() * STATES.length)];
    const city = LOCATION_DATA[state][Math.floor(Math.random() * LOCATION_DATA[state].length)];
    return { state, city };
  };

  for (let i = 1; i <= 200; i++) {
    const fromLoc = getRandomLocation();
    let toLoc = getRandomLocation();
    while (toLoc.city === fromLoc.city) toLoc = getRandomLocation();

    const mode = modes[Math.floor(Math.random() * modes.length)];
    let hours = 0;
    let price = 0;

    switch(mode) {
      case TravelMode.FLIGHT:
        hours = Math.floor(Math.random() * 3) + 1;
        price = Math.floor(Math.random() * 8000) + 3500;
        break;
      case TravelMode.TRAIN:
        hours = Math.floor(Math.random() * 20) + 6;
        price = Math.floor(Math.random() * 3000) + 400;
        break;
      case TravelMode.BUS:
        hours = Math.floor(Math.random() * 15) + 5;
        price = Math.floor(Math.random() * 2000) + 600;
        break;
      case TravelMode.CAB:
        hours = Math.floor(Math.random() * 8) + 2;
        price = Math.floor(Math.random() * 5000) + 2000;
        break;
      default:
        hours = 24;
        price = 15000;
    }

    const rating = parseFloat((Math.random() * 1.2 + 3.8).toFixed(1));
    const category = categories[Math.floor(Math.random() * categories.length)];
    const photoId = UNSPLASH_IDS[i % UNSPLASH_IDS.length];

    trips.push({
      id: `trip-${i}`,
      from: fromLoc.city,
      fromState: fromLoc.state,
      to: toLoc.city,
      toState: toLoc.state,
      mode: mode,
      price: price,
      duration: `${hours}h`,
      durationHours: hours,
      departure: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      description: `Embark on a soul-stirring ${mode.toLowerCase()} journey from ${fromLoc.city} to the heart of ${toLoc.city}. Witness the vibrant culture of ${toLoc.state} with our hand-picked accommodations and local guides. This trip is designed for the modern explorer seeking comfort and authenticity.`,
      image: `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=800&q=80`,
      rating: rating,
      featured: i <= 20 || rating > 4.8,
      tags: ['Top Choice', mode, toLoc.state],
      category: category
    });
  }

  return trips;
};

export const INITIAL_TRIPS = generateRandomTrips();
