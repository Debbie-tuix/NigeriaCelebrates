export const CATEGORIES = [
  { slug: "music", name: "Music", emoji: "🎵", color: "#00a651", desc: "Afrobeats, gospel, hip-hop & more" },
  { slug: "football-freestyle", name: "Football Freestyle", emoji: "⚽", color: "#22d3ee", desc: "Ball mastery from the streets" },
  { slug: "basketball-freestyle", name: "Basketball Freestyle", emoji: "🏀", color: "#f59e42", desc: "Hoops, handles & highlights" },
  { slug: "comedy", name: "Comedy", emoji: "😂", color: "#f5c542", desc: "Skits that crack the nation up" },
  { slug: "artwork", name: "Artwork", emoji: "🎨", color: "#a78bfa", desc: "Paintings, sketches & digital art" },
  { slug: "hair-artistry", name: "Hair Artistry", emoji: "💇🏾‍♀️", color: "#f472b6", desc: "Braids, gele & creative crowns" },
  { slug: "fashion", name: "Fashion Showcase", emoji: "👗", color: "#fb7185", desc: "Ankara to avant-garde runways" },
  { slug: "my-nigeria-story", name: "My Nigeria Story", emoji: "📖", color: "#6fe89a", desc: "Voices, journeys & heritage" },
  { slug: "photography", name: "Photography", emoji: "📷", color: "#38bdf8", desc: "Framing the nation's beauty" },
  { slug: "tech-innovation", name: "Tech Innovation", emoji: "💡", color: "#34d399", desc: "Builders shaping the future" },
  { slug: "logo-design", name: "Logo Design", emoji: "✏️", color: "#fbbf24", desc: "Brand identities, reimagined" },
];

export interface Creator {
  name: string;
  state: string;
  handle: string;
  category: string;
  votes: number;
  views: string;
  emoji: string;
}

export const CREATORS: Creator[] = [
  { name: "Tiwa Makinde", state: "Lagos", handle: "@tiwasings", category: "music", votes: 48210, views: "2.4M", emoji: "🎤" },
  { name: "Chidi Nwosu", state: "FCT Abuja", handle: "@chidiballs", category: "football-freestyle", votes: 39870, views: "1.9M", emoji: "⚽" },
  { name: "Zainab Aliyu", state: "Kano", handle: "@zaynab.art", category: "artwork", votes: 35420, views: "1.2M", emoji: "🎨" },
  { name: "Efe Okoro", state: "Delta", handle: "@efe.laughs", category: "comedy", votes: 42990, views: "3.1M", emoji: "😂" },
  { name: "Osaze Igbinedion", state: "Edo", handle: "@osaze.shots", category: "photography", votes: 28110, views: "900K", emoji: "📷" },
  { name: "Sade Adeyemi", state: "Ogun", handle: "@sadestyles", category: "fashion", votes: 31240, views: "1.5M", emoji: "👗" },
  { name: "Emeka Udeh", state: "Enugu", handle: "@emeka.codes", category: "tech-innovation", votes: 25670, views: "780K", emoji: "💡" },
  { name: "Bukola Ade", state: "Oyo", handle: "@bukolahair", category: "hair-artistry", votes: 22980, views: "1.1M", emoji: "💇🏾‍♀️" },
  { name: "Ibim West", state: "Rivers", handle: "@ibimhoops", category: "basketball-freestyle", votes: 27450, views: "1.3M", emoji: "🏀" },
  { name: "Naomi James", state: "Plateau", handle: "@naomi.story", category: "my-nigeria-story", votes: 19880, views: "640K", emoji: "📖" },
  { name: "Femi Olu", state: "Osun", handle: "@femidesigns", category: "logo-design", votes: 17650, views: "510K", emoji: "✏️" },
  { name: "Chioma Eze", state: "Anambra", handle: "@chiomavibes", category: "music", votes: 33120, views: "1.7M", emoji: "🎶" },
];

export const STREAMS = [
  { title: "Lagos Live: Afrobeats Night", host: "Tiwa Makinde", state: "Lagos", viewers: 12840, tag: "Music", emoji: "🎤" },
  { title: "Quiz Showdown: South vs North", host: "Quiz Master", state: "FCT Abuja", viewers: 9420, tag: "Quiz", emoji: "🧠" },
  { title: "Street Freestyle Battle", host: "Chidi Nwosu", state: "Kano", viewers: 7610, tag: "Sports", emoji: "⚽" },
  { title: "Ankara Runway Special", host: "Sade Adeyemi", state: "Ogun", viewers: 5230, tag: "Fashion", emoji: "👗" },
  { title: "Tech Builders Demo Day", host: "Emeka Udeh", state: "Enugu", viewers: 4180, tag: "Tech", emoji: "💡" },
  { title: "Calabar Carnival Backstage", host: "Bassey E.", state: "Cross River", viewers: 6890, tag: "Culture", emoji: "🎭" },
];

export const ICONS = [
  { name: "Chinua Achebe", field: "Literature", note: "Father of African literature", emoji: "📚", votes: 88200 },
  { name: "Hadiza Idris", field: "Science", note: "Pioneer in renewable energy research", emoji: "🔬", votes: 54100 },
  { name: "Asake", field: "Music", note: "Global Afrobeats sensation", emoji: "🎵", votes: 91400 },
  { name: "Asisat Oshoala", field: "Football", note: "Six-time African Women's Footballer", emoji: "⚽", votes: 76300 },
  { name: "Chimamanda Adichie", field: "Literature", note: "Award-winning novelist & voice", emoji: "✍️", votes: 84500 },
  { name: "Burna Boy", field: "Music", note: "Grammy-winning African Giant", emoji: "🦍", votes: 95200 },
];

export const FUTURE_IDEAS = [
  { title: "Solar-powered cities across all 36 states", author: "Hadiza, Niger", votes: 12400, tag: "Energy" },
  { title: "Free coding academies in every LGA", author: "Emeka, Enugu", votes: 10820, tag: "Education" },
  { title: "A national high-speed rail connecting all zones", author: "Tunde, Kwara", votes: 9760, tag: "Infrastructure" },
  { title: "Africa's largest creative & film hub in Lagos", author: "Tiwa, Lagos", votes: 8910, tag: "Creative" },
  { title: "Zero-hunger smart farms in the Middle Belt", author: "Terngu, Benue", votes: 8240, tag: "Agriculture" },
  { title: "Universal clean water & health AI clinics", author: "Grace, Bauchi", votes: 7630, tag: "Health" },
];

export const PULSE_TEMPLATES = [
  { icon: "🎵", text: "uploaded a new talent in Music" },
  { icon: "🔴", text: "started a live stream" },
  { icon: "🧠", text: "joined the Quiz Arena" },
  { icon: "🗳️", text: "received 250 new votes" },
  { icon: "🏆", text: "entered the Hall of Fame" },
  { icon: "⚽", text: "dropped a freestyle clip" },
  { icon: "👗", text: "showcased a fashion fit" },
  { icon: "💡", text: "shared a tech innovation" },
  { icon: "🇳🇬", text: "earned the Proudly Naija badge" },
];

export const HALL_OF_FAME = [
  { title: "Talent Champion 2026", name: "Tiwa Makinde", state: "Lagos", emoji: "🎤" },
  { title: "Quiz Grandmaster", name: "Chidi Nwosu", state: "FCT Abuja", emoji: "🧠" },
  { title: "Top Streamer", name: "Efe Okoro", state: "Delta", emoji: "🔴" },
  { title: "Cultural Ambassador", name: "Bassey E.", state: "Cross River", emoji: "🎭" },
  { title: "Community Leader", name: "Naomi James", state: "Plateau", emoji: "🤝" },
  { title: "Innovation Pioneer", name: "Emeka Udeh", state: "Enugu", emoji: "💡" },
];

export const QUIZ_QUESTIONS = [
  {
    q: "Which Nigerian city is known as the 'Centre of Excellence'?",
    options: ["Abuja", "Lagos", "Kano", "Ibadan"],
    answer: 1,
  },
  {
    q: "The Benin Bronzes originate from which present-day state?",
    options: ["Delta", "Edo", "Ondo", "Anambra"],
    answer: 1,
  },
  {
    q: "Which river meets the Niger at Lokoja's confluence?",
    options: ["Benue", "Kaduna", "Cross", "Ogun"],
    answer: 0,
  },
  {
    q: "Argungu Fishing Festival is celebrated in which state?",
    options: ["Sokoto", "Kebbi", "Zamfara", "Katsina"],
    answer: 1,
  },
  {
    q: "Nollywood, Nigeria's film industry, is primarily based in?",
    options: ["Abuja", "Enugu", "Lagos", "Jos"],
    answer: 2,
  },
];
