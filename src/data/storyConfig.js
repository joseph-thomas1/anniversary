/**
 * Centralized Configuration for "OUR STORY ❤️ — A Journey Through Us"
 * -------------------------------------------------------------------
 * Edit any text, dates, letter paragraphs, music file, or section visibility here.
 */

export const storyConfig = {
  coupleNames: "Joseph & Ganga",
  monogram: "J & G",
  coverPhoto: "/images/cover-photo.jpg",

  // Configure your official relationship start date (YYYY-MM-DDTHH:mm:ss)
  // Used for the live anniversary duration counter in the Finale section.
  startDate: "2025-12-19T00:00:00",
  startDateDisplay: "December 19, 2025",

  opening: {
    quoteLine1: "Every love story is beautiful,",
    quoteLine2: "but ours is my favourite.",
    subtitle: "365 Days of You & Me ❤️",
    eyebrow: "Our First Anniversary",
    buttonText: "Open Our Story",
  },

  timelineIntro: {
    eyebrow: "Chapter by Chapter",
    title: "Our Journey Together",
    subtitle:
      "Every photograph holds a heartbeat, a quiet laugh, and a moment where time stood still for just the two of us.",
  },

  chaptersSection: {
    enabled: true,
    eyebrow: "Milestones & Chapters",
    title: "Special Moments in Our Story",
    subtitle:
      "Select any chapter to filter the memories, or scroll through our entire year side by side. Every chapter is optional and grows as we add our photos.",
  },

  gallerySection: {
    enabled: true,
    eyebrow: "Keepsake Collection",
    title: "Frames Frozen in Time",
    subtitle:
      "Click any polaroid to step inside the memory with its full story, date, and quiet little details.",
  },

  loveLetter: {
    enabled: true,
    eyebrow: "Sealed With Love",
    heading: "To My Favourite Person ❤️",
    envelopePrompt: "Click the wax seal to open your letter",
    salutation: "My Dearest Ganga,",
    paragraphs: [
      "It feels almost unreal that a whole year has passed since our story began. Looking back at every little moment we have shared, I realize that my favourite place in the entire world is simply wherever you are.",
      "Thank you for every late-night conversation, every quiet walk, every burst of uncontrollable laughter, and every small act of kindness you probably didn't even notice I remembered.",
      "You turned ordinary days into memories I want to keep forever. Here is to everything we have lived through in these 365 days — and to all the chapters still waiting for us to write together.",
    ],
    signOff: "Forever grateful for you,",
    signature: "All my love, Joseph ❤️",
  },

  finale: {
    enabled: true,
    eyebrow: "Our First Chapter",
    headlineTop: "One Year Down...",
    headlineBottom: "And A Lifetime To Go.",
    message:
      "No matter where the years carry us next, I will always choose you — in every season, every adventure, and every quiet morning in between.",
    replayLabel: "Replay Our Story",
    counterLabel: "Time Spent Falling Deeper In Love",
  },

  music: {
    // Optional: Place an MP3 at public/audio/cant-help-falling-in-love.mp3
    // and set useCustomAudioFile to true.
    // Otherwise, a built-in felt-piano arrangement of "Can't Help Falling in Love" plays.
    useCustomAudioFile: false,
    src: "/audio/cant-help-falling-in-love.mp3",
    title: "Can't Help Falling in Love",
    subtitle: "Orchestral Piano, Strings & Harp",
    defaultVolume: 0.88,
  },
};
