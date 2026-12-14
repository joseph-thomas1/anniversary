/**
 * Centralized Memories & Special Chapters Data — Joseph & Ganga
 * =============================================================
 *
 * HOW TO EDIT OR ADD MORE PHOTOGRAPHS:
 * 1. Drop new photos inside `public/images/` (e.g. `public/images/30-our-memory.jpg`).
 * 2. Update any memory's `title`, `date`, `location`, or `description` below.
 * 3. To hide any chapter or memory, set `enabled: false`.
 * 4. Add as many memories as you want — the timeline and gallery adapt automatically!
 */

export const SPECIAL_CATEGORIES = [
  {
    id: "first-meeting",
    label: "Our First Meeting",
    shortLabel: "First Meeting",
    subtitle: "The very first chapter where two worlds quietly collided",
    treatment: "editorial",
    frameBadge: "Chapter I · The Spark",
    enabled: true,
  },
  {
    id: "first-photo",
    label: "Our First Photo Together",
    shortLabel: "First Photo",
    subtitle: "The very first frame of us side by side",
    treatment: "polaroid",
    frameBadge: "Chapter II · First Frame",
    enabled: true,
  },
  {
    id: "first-date",
    label: "Our First Date",
    shortLabel: "First Date",
    subtitle: "Nervous smiles, lingering glances, and hours that felt like minutes",
    treatment: "gold-frame",
    frameBadge: "Chapter III · Table for Two",
    enabled: true,
  },
  {
    id: "favourite-moments",
    label: "Our Favourite Moments",
    shortLabel: "Favourite Moments",
    subtitle: "The memories our hearts return to again and again",
    treatment: "film",
    frameBadge: "Chapter IV · Golden Reel",
    enabled: true,
  },
  {
    id: "adventures",
    label: "Our Adventures",
    shortLabel: "Adventures",
    subtitle: "New roads, unplanned detours, and exploring the world hand in hand",
    treatment: "postage",
    frameBadge: "Chapter V · Wanderlust",
    enabled: true,
  },
  {
    id: "little-things",
    label: "The Little Things",
    shortLabel: "Little Things",
    subtitle: "Quiet calls, matching colours, and everyday magic",
    treatment: "locket",
    frameBadge: "Chapter VI · Everyday Magic",
    enabled: true,
  },
  {
    id: "favourite-picture",
    label: "My Favourite Picture of You",
    shortLabel: "Favourite of You",
    subtitle: "The photograph that captures everything I adore about you",
    treatment: "portrait",
    frameBadge: "Chapter VII · Muse",
    enabled: true,
  },
  {
    id: "most-special-day",
    label: "Our Most Special Day",
    shortLabel: "Most Special Day",
    subtitle: "The day that changed everything forever",
    treatment: "starlight",
    frameBadge: "Chapter VIII · Forever",
    enabled: true,
  },
];

export function getMemoryCategories(memory) {
  if (!memory) return [];
  if (Array.isArray(memory.categories) && memory.categories.length > 0) {
    return memory.categories;
  }
  return memory.category ? [memory.category] : [];
}

export function memoryHasCategory(memory, categoryId) {
  return getMemoryCategories(memory).includes(categoryId);
}

export const MEMORIES = [
  {
    id: "memory-00",
    title: "Our First Selfie Together",
    date: "23rd October 2025",
    category: "first-meeting",
    image: "/images/00-first-meeting.jpg",
    description:
      "Our first selfie together and a brand new story quietly began ",
    animation: "clipReveal",
    aspect: "portrait",
    objectPosition: "50% 28%",
    isPlaceholder: false,
    enabled: true,
  },

  // --- Chapter: First Photo & First Date ---
  {
    id: "memory-01",
    title: "Our First Date",
    date: "23rd October 2025",
    category: "first-date",
    categories: ["first-date"],
    image: "/images/01-cafe-warm-lights.jpg",
    description:
      "Our very first photograph together, captured on our very first date — warm golden lights, big smiles, and the moment everything truly began.",
    animation: "blurFocus",
    aspect: "landscape",
    objectPosition: "50% 25%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-15",
    title: "After Mid Night In Rain On Our First Date ",
    date: "23rd October 2025",
    category: "first-date",
    image: "/images/15-first-date-evening.jpg",
    description:
      "The Night I Heard Your Entire Story And The Night I Knew I Was In Love With You.",
    animation: "glow",
    aspect: "portrait",
    objectPosition: "50% 25%",
    isPlaceholder: false,
    enabled: true,
  },
  // --- Cozy Evenings & Home Moments ---
  {
    id: "memory-24",
    title: "Cozy Afternoon Smiles",
    date: "24th October 2025",
    category: "favourite-moments",
    image: "/images/24-couch-pink-stripes.jpg",
    description:
      "Quiet afternoons doing nothing special at all — just sitting close and smiling into the camera.",
    animation: "float",
    aspect: "portrait",
    objectPosition: "50% 25%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-25",
    title: "Matching in Black",
    date: "10th November 2025",
    category: "favourite-moments",
    image: "/images/25-couch-matching-black.jpg",
    description:
      "Heads leaning together in matching black tees — calm, comfortable, and completely ours.",
    animation: "tilt3d",
    aspect: "portrait",
    objectPosition: "50% 25%",
    isPlaceholder: false,
    enabled: true,
  },
  // --- Grand Beach Day Climax (Afternoon -> Sunlit Selfie -> Golden Hour) ---
  {
    id: "memory-28",
    title: "Barefoot Under Blue Skies",
    date: "7th November 2025",
    category: "adventures",
    categories: ["adventures", "most-special-day"],
    image: "/images/28-beach-blue-sky.jpg",
    description:
      "Feet in the warm sand under endless blue skies — standing side by side with the ocean breeze all around us.",
    animation: "clipReveal",
    aspect: "portrait",
    objectPosition: "50% 34%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-29",
    title: "Wind in Your Hair by the Sea",
    date: "7th November 2025",
    category: "most-special-day",
    image: "/images/29-beach-sunlit-selfie.jpg",
    description:
      "Sun-kissed faces, ocean wind, and that glowing smile right next to mine before sunset.",
    animation: "glow",
    aspect: "portrait",
    objectPosition: "50% 24%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-12",
    title: "Golden Hour by the Sea",
    date: "7th November 2025",
    category: "most-special-day",
    image: "/images/12-beach-golden-hour.jpg",
    description:
      "Standing barefoot on the sand with my arm around you as the sun melted into the ocean — a quiet promise that the best is still ahead of us.",
    animation: "tilt3d",
    aspect: "portrait",
    objectPosition: "50% 42%",
    isPlaceholder: false,
    enabled: true,
  },

 
 

  
  // --- Café Booth Glances ---
  {
    id: "memory-08",
    title: "The Way We Look At Each Other",
    date: "7th November 2025",
    category: "favourite-moments",
    image: "/images/08-cafe-eye-contact.jpg",
    description:
      " Somewhere between sips and quiet chatter, the rest of the room faded out and it was just your eyes and mine.",
    animation: "blurFocus",
    aspect: "landscape",
    objectPosition: "50% 28%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-20",
    title: "Smiles Across the Booth",
    date: "7th November 2025",
    category: "favourite-moments",
    image: "/images/20-cafe-booth-smiles.jpg",
    description:
      "Same cozy booth, looking up with that soft laugh that always makes my whole day brighter.",
    animation: "zoom",
    aspect: "landscape",
    objectPosition: "50% 24%",
    isPlaceholder: false,
    enabled: true,
  },

  // --- Mirror Hug & Outdoor Café Day ---
  {
    id: "memory-21",
    title: "Wrapped Around You",
    date: "20th November 2025",
    category: "little-things",
    image: "/images/21-mirror-hug-selfie.jpg",
    description:
      "A mirror selfie with my arms wrapped right around you — my favourite place to hold on.",
    animation: "polaroid",
    aspect: "portrait",
    objectPosition: "50% 34%",
    isPlaceholder: false,
    enabled: true,
  },

  
  {
    id: "memory-22",
    title: "In Every Frame, Just You",
    date: "20th November 2025",
    category: "favourite-picture",
    image: "/images/22-ganga-cafe-candid.jpg",
    description:
      "Even in a candid close-up with me walking behind, your eyes and sweet profile steal the entire photograph.",
    animation: "clipReveal",
    aspect: "portrait",
    objectPosition: "50% 28%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-23",
    title: "Chin on Hands, Softly Smiling",
    date: "20th November 2025",
    category: "favourite-picture",
    image: "/images/23-ganga-bear-tee-smile.jpg",
    description:
      "Sitting across the café table in your cute bear tee with that peaceful little smile — effortlessly adorable.",
    animation: "glow",
    aspect: "portrait",
    objectPosition: "50% 28%",
    isPlaceholder: false,
    enabled: true,
  },

 
  // --- Late-Night Movie Date: Eko ---
  {
    id: "memory-13",
    title: "Late-Night Movie Date — Eko",
    date: "November 27 · 11:00 PM",
    location: "Shenoys, Kochi",
    category: "favourite-moments",
    image: "/images/13-movie-date-cinema.jpg",
    description:
      "An 11:00 PM late-night show sitting side by side in the cinema — dim theatre lights, your smile beside me, and a night we didn't want to end.",
    animation: "zoom",
    aspect: "portrait",
    objectPosition: "50% 25%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-14",
    title: "Our Movie Ticket Keepsake",
    date: "November 27 · 11:00 PM",
    location: "Screen 3 · Diamond H11 & H12",
    category: "little-things",
    image: "/images/14-movie-ticket-eko.jpg",
    description:
      "Two Diamond seats (H11 & H12) for Eko at Shenoys — even a simple ticket stub becomes a treasure when it belongs to a night with you.",
    animation: "polaroid",
    aspect: "tall",
    objectPosition: "50% 22%",
    isPlaceholder: false,
    enabled: true,
  },
  
    // --- Matching Blush Pink Day ---
  {
    id: "memory-02",
    title: "Matching in Blush Pink",
    date: "4th December 2025",
    category: "favourite-moments",
    image: "/images/02-matching-pink-selfie.jpg",
    description:
      "Dressed in matching blush tones without even trying too hard — one of those sweet frames that instantly feels like home.",
    animation: "polaroid",
    aspect: "portrait",
    objectPosition: "50% 24%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-05",
    title: "Elevator Mirror Frames",
    date: "4th December 2025",
    category: "little-things",
    image: "/images/05-elevator-mirror.jpg",
    description:
      "Even a quick elevator ride turns into a keepsake when we're together — matching blush, mirror selfies, and your smile next to mine.",
    animation: "float",
    aspect: "portrait",
    objectPosition: "50% 26%",
    isPlaceholder: false,
    enabled: true,
  },


  {
    id: "memory-26",
    title: "No One Can Seperate Us",
    date: "20th January 2026",
    category: "little-things",
    image: "/images/26-night-warmth-selfie.jpg",
    description:
      "Nothing Can Stop Me From See You, I Come Whenever I Want Just To Hold You.",
    animation: "glow",
    aspect: "portrait",
    objectPosition: "50% 35%",
    isPlaceholder: false,
    enabled: true,
  },

   // --- Red Wall Traditional Day ---
  {
    id: "memory-03",
    title: "Caught Looking Back",
    date: "17th March 2026",
    category: "favourite-moments",
    image: "/images/03-red-wall-glance.jpg",
    description:
      "That quiet, playful look across the frame — saying everything without needing a single word.",
    animation: "clipReveal",
    aspect: "portrait",
    objectPosition: "50% 25%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-04",
    title: "Right Beside You",
    date: "17th March 2026",
    category: "favourite-moments",
    image: "/images/04-red-wall-smiles.jpg",
    description:
      "A soft smile, a shared glance, and the simple happiness of just sitting side by side.",
    animation: "zoom",
    aspect: "portrait",
    objectPosition: "50% 22%",
    isPlaceholder: false,
    enabled: true,
  },

  // --- Video Call Nights Trio ---
  {
    id: "memory-06",
    title: "Across Every Screen",
    date: "1st October 2026",
    category: "little-things",
    image: "/images/06-video-call-smile.jpg",
    description:
      "No matter how far apart we were on any given day, seeing your smile light up my screen made everything better.",
    animation: "glow",
    aspect: "tall",
    objectPosition: "50% 50%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-07",
    title: "Pure Unfiltered Laughter",
    date: "1st October 2026",
    category: "little-things",
    image: "/images/07-video-call-laugh.jpg",
    description:
      "My favourite sound in the world captured in a single screenshot — your eyes crinkled shut in laughter and me grinning right back.",
    animation: "polaroid",
    aspect: "tall",
    objectPosition: "50% 50%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-19",
    title: "8:25 PM Video Calls",
    date: "1st October 2026",
    category: "little-things",
    image: "/images/19-video-call-moment.jpg",
    description:
      "Even ordinary evening calls turn into something I look forward to all day — just hearing your voice and seeing your face on my screen.",
    animation: "float",
    aspect: "tall",
    objectPosition: "50% 50%",
    isPlaceholder: false,
    enabled: true,
  },


  // --- Road Trips & Adventures ---
  {
    id: "memory-09",
    title: "Miles & Quiet Drives",
    date: "Our First Year",
    category: "adventures",
    image: "/images/09-car-drive-selfie.jpg",
    description:
      "Head resting close, sunlight pouring through the windshield, and nowhere I would rather be than on the road with you.",
    animation: "parallax",
    aspect: "landscape",
    objectPosition: "50% 28%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-27",
    title: "On the Road Again",
    date: "Our First Year",
    category: "adventures",
    image: "/images/27-car-drive-peace.jpg",
    description:
      "Seatbelts buckled, big smiles, and another drive together turning ordinary roads into memories.",
    animation: "zoom",
    aspect: "landscape",
    objectPosition: "50% 28%",
    isPlaceholder: false,
    enabled: true,
  },

  // --- Forest Stream & Yellow Top Day ---
  {
    id: "memory-16",
    title: "Leaning on Your Shoulder",
    date: "Our First Year",
    category: "favourite-moments",
    image: "/images/16-cafe-wall-smiles.jpg",
    description:
      "You leaning right against my shoulder with that warm smile — one of those candid frames where happiness shows in every pixel.",
    animation: "parallax",
    aspect: "landscape",
    objectPosition: "50% 35%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-10",
    title: "Lost in the Woods With You",
    date: "Our First Year",
    category: "adventures",
    image: "/images/10-forest-stream-glance.jpg",
    description:
      "By the quiet stream under a canopy of green, stealing glances and feeling like the whole forest belonged only to us.",
    animation: "clipReveal",
    aspect: "portrait",
    objectPosition: "50% 26%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-17",
    title: "Sunshine in the Woods",
    date: "Our First Year",
    category: "favourite-picture",
    image: "/images/17-ganga-forest-roots.jpg",
    description:
      "Sitting on the forest roots in soft yellow with the brightest smile — effortlessly radiant, calm, and completely you.",
    animation: "glow",
    aspect: "portrait",
    objectPosition: "50% 24%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-18",
    title: "That Brightest Smile",
    date: "Our First Year",
    category: "favourite-picture",
    image: "/images/18-ganga-golden-smile.jpg",
    description:
      "A close-up of my favourite smile in the entire world — warm, genuine, and the reason every memory feels golden.",
    animation: "zoom",
    aspect: "portrait",
    objectPosition: "50% 24%",
    isPlaceholder: false,
    enabled: true,
  },
  {
    id: "memory-11",
    title: "My Favourite Picture of You",
    date: "Our First Year",
    category: "favourite-picture",
    image: "/images/11-ganga-by-the-river.jpg",
    description:
      "Soft river light, lush trees behind you, and that gentle smile of yours that steals my breath every single time I look at this photograph.",
    animation: "glow",
    aspect: "portrait",
    objectPosition: "50% 25%",
    isPlaceholder: false,
    enabled: true,
  },

  

  
];
