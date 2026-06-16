export interface NaijaState {
  id: string;
  name: string;
  zone: string;
  capital: string;
  activity: number; // 0-100
  talents: number;
  champion: string;
  fact: string;
  x: number; // grid position
  y: number;
}

// Simplified grid map of Nigeria's 36 states + FCT positioned to evoke the map shape.
export const STATES: NaijaState[] = [
  { id: "SO", name: "Sokoto", zone: "North West", capital: "Sokoto", activity: 62, talents: 1240, champion: "Aisha B.", fact: "Seat of the historic Sokoto Caliphate.", x: 1, y: 0 },
  { id: "KT", name: "Katsina", zone: "North West", capital: "Katsina", activity: 58, talents: 980, champion: "Musa I.", fact: "Home to ancient Hausa city walls.", x: 2, y: 0 },
  { id: "JI", name: "Jigawa", zone: "North West", capital: "Dutse", activity: 49, talents: 720, champion: "Hauwa S.", fact: "Land of vast farmlands and dye pits.", x: 4, y: 0 },
  { id: "YO", name: "Yobe", zone: "North East", capital: "Damaturu", activity: 41, talents: 540, champion: "Bukar M.", fact: "Gateway to the Sahel savannah.", x: 5, y: 0 },
  { id: "BO", name: "Borno", zone: "North East", capital: "Maiduguri", activity: 53, talents: 860, champion: "Falmata K.", fact: "Heart of the ancient Kanem-Bornu Empire.", x: 6, y: 0 },
  { id: "ZA", name: "Zamfara", zone: "North West", capital: "Gusau", activity: 44, talents: 600, champion: "Sani G.", fact: "Rich in gold deposits.", x: 1, y: 1 },
  { id: "KN", name: "Kano", zone: "North West", capital: "Kano", activity: 88, talents: 3120, champion: "Zainab A.", fact: "Nigeria's commercial powerhouse of the North.", x: 3, y: 1 },
  { id: "KD", name: "Kaduna", zone: "North West", capital: "Kaduna", activity: 79, talents: 2440, champion: "David T.", fact: "The crossroads of Northern Nigeria.", x: 3, y: 2 },
  { id: "BA", name: "Bauchi", zone: "North East", capital: "Bauchi", activity: 51, talents: 780, champion: "Grace P.", fact: "Home to Yankari National Park.", x: 5, y: 1 },
  { id: "GO", name: "Gombe", zone: "North East", capital: "Gombe", activity: 46, talents: 640, champion: "Ibrahim D.", fact: "The Jewel in the Savannah.", x: 6, y: 1 },
  { id: "AD", name: "Adamawa", zone: "North East", capital: "Yola", activity: 48, talents: 690, champion: "Esther L.", fact: "Land of the scenic Mandara Mountains.", x: 7, y: 1 },
  { id: "NI", name: "Niger", zone: "North Central", capital: "Minna", activity: 57, talents: 920, champion: "Hadiza U.", fact: "Home to Nigeria's largest hydro dams.", x: 2, y: 2 },
  { id: "FC", name: "FCT Abuja", zone: "North Central", capital: "Abuja", activity: 95, talents: 4010, champion: "Chidi N.", fact: "The capital — beating heart of the nation.", x: 3, y: 3 },
  { id: "PL", name: "Plateau", zone: "North Central", capital: "Jos", activity: 64, talents: 1180, champion: "Naomi J.", fact: "Home of cool weather and tin mining.", x: 4, y: 2 },
  { id: "TA", name: "Taraba", zone: "North East", capital: "Jalingo", activity: 39, talents: 510, champion: "Yusuf A.", fact: "Nature's gift to the nation.", x: 6, y: 2 },
  { id: "KW", name: "Kwara", zone: "North Central", capital: "Ilorin", activity: 60, talents: 1020, champion: "Tunde F.", fact: "State of Harmony.", x: 2, y: 3 },
  { id: "NA", name: "Nasarawa", zone: "North Central", capital: "Lafia", activity: 47, talents: 660, champion: "Blessing O.", fact: "Home of solid minerals.", x: 4, y: 3 },
  { id: "BE", name: "Benue", zone: "North Central", capital: "Makurdi", activity: 55, talents: 880, champion: "Terngu A.", fact: "The Food Basket of the Nation.", x: 5, y: 3 },
  { id: "KO", name: "Kogi", zone: "North Central", capital: "Lokoja", activity: 52, talents: 800, champion: "Ojo S.", fact: "Confluence of Rivers Niger and Benue.", x: 3, y: 4 },
  { id: "OY", name: "Oyo", zone: "South West", capital: "Ibadan", activity: 81, talents: 2680, champion: "Bukola A.", fact: "Home to Africa's first TV station.", x: 1, y: 4 },
  { id: "OS", name: "Osun", zone: "South West", capital: "Osogbo", activity: 66, talents: 1280, champion: "Femi O.", fact: "Land of the sacred Osun-Osogbo Grove.", x: 2, y: 5 },
  { id: "EK", name: "Ekiti", zone: "South West", capital: "Ado-Ekiti", activity: 58, talents: 940, champion: "Toyin B.", fact: "Fountain of Knowledge.", x: 3, y: 5 },
  { id: "ON", name: "Ondo", zone: "South West", capital: "Akure", activity: 61, talents: 1040, champion: "Wale K.", fact: "Sunshine State with rich cocoa fields.", x: 3, y: 6 },
  { id: "ED", name: "Edo", zone: "South South", capital: "Benin City", activity: 72, talents: 1620, champion: "Osaze I.", fact: "Heir to the great Benin Kingdom & bronzes.", x: 4, y: 5 },
  { id: "KB", name: "Kebbi", zone: "North West", capital: "Birnin Kebbi", activity: 42, talents: 560, champion: "Aliyu B.", fact: "Land of equity, famous for Argungu fishing.", x: 0, y: 1 },
  { id: "LA", name: "Lagos", zone: "South West", capital: "Ikeja", activity: 99, talents: 5240, champion: "Tiwa M.", fact: "Africa's entertainment & tech megacity.", x: 0, y: 5 },
  { id: "OG", name: "Ogun", zone: "South West", capital: "Abeokuta", activity: 70, talents: 1480, champion: "Sade A.", fact: "Gateway State, cradle of Nigerian literature.", x: 1, y: 6 },
  { id: "DE", name: "Delta", zone: "South South", capital: "Asaba", activity: 74, talents: 1760, champion: "Efe O.", fact: "The Big Heart, rich in oil and culture.", x: 4, y: 6 },
  { id: "AN", name: "Anambra", zone: "South East", capital: "Awka", activity: 76, talents: 1880, champion: "Chioma E.", fact: "Light of the Nation, hub of commerce.", x: 5, y: 5 },
  { id: "EN", name: "Enugu", zone: "South East", capital: "Enugu", activity: 68, talents: 1380, champion: "Emeka U.", fact: "Coal City State.", x: 6, y: 4 },
  { id: "EB", name: "Ebonyi", zone: "South East", capital: "Abakaliki", activity: 50, talents: 740, champion: "Ada N.", fact: "Salt of the Nation.", x: 6, y: 5 },
  { id: "IM", name: "Imo", zone: "South East", capital: "Owerri", activity: 65, talents: 1220, champion: "Ugochi P.", fact: "Eastern Heartland.", x: 5, y: 6 },
  { id: "AB", name: "Abia", zone: "South East", capital: "Umuahia", activity: 63, talents: 1140, champion: "Kalu C.", fact: "God's Own State, home of Aba craftsmanship.", x: 6, y: 6 },
  { id: "RI", name: "Rivers", zone: "South South", capital: "Port Harcourt", activity: 84, talents: 2240, champion: "Ibim W.", fact: "Treasure Base of the Nation.", x: 5, y: 7 },
  { id: "BY", name: "Bayelsa", zone: "South South", capital: "Yenagoa", activity: 45, talents: 620, champion: "Pere D.", fact: "Glory of all lands, riverine beauty.", x: 4, y: 7 },
  { id: "CR", name: "Cross River", zone: "South South", capital: "Calabar", activity: 69, talents: 1340, champion: "Bassey E.", fact: "The People's Paradise & Calabar Carnival.", x: 6, y: 7 },
  { id: "AK", name: "Akwa Ibom", zone: "South South", capital: "Uyo", activity: 67, talents: 1300, champion: "Aniekan U.", fact: "Land of Promise.", x: 5, y: 8 },
];

export const ZONE_COLORS: Record<string, string> = {
  "North West": "#f5c542",
  "North East": "#f59e42",
  "North Central": "#6fe89a",
  "South West": "#00a651",
  "South East": "#22d3ee",
  "South South": "#38bdf8",
};
