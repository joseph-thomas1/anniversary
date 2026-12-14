# Adding Your Relationship Photographs

Drop your photos directly into `public/images/` (for example: `01-first-meeting.jpg`, `02-first-photo.png`, etc.).

Then open `src/data/memories.js` and update the memory entry:

```js
{
  id: "memory-01",
  title: "The Day We Met",
  date: "December 5, 2025",
  location: "The Corner Café",
  category: "first-meeting",
  image: "/images/01-first-meeting.jpg",
  description: "Your personal heartfelt message here...",
  animation: "clipReveal",
  isPlaceholder: false,
  enabled: true,
}
```

## Optional Music

To use your own song instead of the built-in romantic ambient piano:
1. Place an `.mp3` file at `public/audio/our-song.mp3`
2. Optionally update the track title in `src/data/storyConfig.js`.
