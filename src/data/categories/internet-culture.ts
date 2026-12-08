import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "internet-culture",
  name: "Internet Culture",
  blurb: "Very online. Very weird.",
  sleeve: { bg: color.pink, ink: color.mustard, text: color.brown, pattern: "checker" },
  illo: "cursor",
  words: {
    easy: [
      "Selfie", "Hashtag", "Emoji", "Meme", "YouTube", "TikTok", "Influencer", "Going Viral", "Cat Video",
      "Wi-Fi", "Password", "Unboxing Video", "Podcast", "Livestream", "Photobomb", "Group Chat", "Like Button",
      "Dance Challenge", "Streaming", "Autocorrect", "Spam Email", "Screenshot", "Loading Screen",
      "Low Battery", "Thumbs Up",
    ],
    medium: [
      "Rickroll", "Doge", "Grumpy Cat", "Distracted Boyfriend", "Rizz", "FOMO", "Ghosting", "Catfish",
      "Clickbait", "Doomscrolling", "Main Character Energy", "Vibe Check", "Ratio", "Touch Grass",
      "Sus", "Mukbang", "ASMR", "Life Hack", "Reply All", "Captcha", "GOAT", "Glow Up", "NPC", "Stan",
      "Plot Twist",
    ],
    hard: [
      "Nyan Cat", "Harlem Shake", "Ice Bucket Challenge", "Planking", "Keyboard Cat", "Charlie Bit My Finger",
      "Leave Britney Alone", "The Dress", "Yanny or Laurel", "Skibidi", "Delulu", "Brain Rot", "Gaslighting",
      "Hot Take", "Shadowban", "Parasocial", "Copypasta", "Lurker", "Dial-Up Internet", "MySpace Top 8",
      "Chain Email", "404 Error", "Blue Screen of Death", "Cottagecore", "Hide the Pain Harold",
    ],
  },
});
