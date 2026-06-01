import type { Cat, ActivityLog } from "@/types";
import { getHungerStatus, getMoodStatus, getEnergyStatus } from "./utils";

/**
 * Local rule-based cat "brain".
 * Generates in-character cat responses with ZERO external API calls — 100% free.
 * Considers hunger, mood, energy, recent activities, and message intent.
 */

type Intent =
  | "hungry"
  | "play"
  | "love"
  | "sleep"
  | "greeting"
  | "howareyou"
  | "food"
  | "name"
  | "compliment"
  | "sorry"
  | "unknown";

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function detectIntent(message: string): Intent {
  const m = message.toLowerCase();

  if (/\b(hungry|hunger|eat|food|feed|tuna|fish|salmon|treat|snack|kibble)\b/.test(m)) {
    if (/\b(hungry|hunger|eat|feed)\b/.test(m)) return "hungry";
    return "food";
  }
  if (/\b(play|toy|ball|fun|game|chase)\b/.test(m)) return "play";
  if (/\b(love|cuddle|pet|hug|kiss|adore|miss you)\b/.test(m)) return "love";
  if (/\b(sleep|tired|nap|rest|bed|sleepy)\b/.test(m)) return "sleep";
  if (/\b(hi|hello|hey|yo|sup|good morning|good evening|meow)\b/.test(m)) return "greeting";
  if (/\b(how are you|how do you feel|how's it going|feeling|你好吗|are you ok|你好)\b/.test(m)) return "howareyou";
  if (/\b(name|who are you|what are you called)\b/.test(m)) return "name";
  if (/\b(cute|pretty|beautiful|good cat|good boy|good girl|smart|clever|best)\b/.test(m)) return "compliment";
  if (/\b(sorry|apolog|forgive)\b/.test(m)) return "sorry";

  return "unknown";
}

export function generateCatResponse(
  cat: Cat,
  userMessage: string,
  _recentActivities: ActivityLog[] = []
): string {
  const hunger = getHungerStatus(cat.hunger);
  const mood = getMoodStatus(cat.mood);
  const energy = getEnergyStatus(cat.energy);
  const intent = detectIntent(userMessage);
  const name = cat.name;

  // Intent-specific responses, flavored by current state
  switch (intent) {
    case "hungry":
      if (hunger === "Hungry")
        return pick([
          `Yes! I'm starving, ${name} needs food now! 🐟 Some tuna would be purrfect.`,
          `*meows loudly* So hungry... my tummy is rumbling. Salmon? Please? 😿`,
          `Hungry? VERY. Fill my bowl and I'll purr forever. 🍽️`,
        ]);
      if (hunger === "Full")
        return pick([
          `Mmm, not really. I'm pleasantly full right now. *licks paw* 😺`,
          `I'm stuffed! Maybe later. Thanks for asking though, hooman. 💤`,
        ]);
      return pick([
        `I could nibble on a little something... a treat wouldn't hurt! 🍪`,
        `A bit peckish, honestly. Got any tuna lying around? 🐟`,
      ]);

    case "food":
      return pick([
        `Tuna and salmon are my absolute favorites! 🐟 Just the thought makes me purr.`,
        `Did someone say food?! 🍗 I'd never say no to a tasty treat.`,
        `${hunger === "Hungry" ? "YES feed me, I'm so hungry! 😻" : "Food sounds lovely, even if I'm not that hungry. 🥰"}`,
      ]);

    case "play":
      if (energy === "Tired")
        return pick([
          `*yawns* I'd love to, but I'm so sleepy right now... maybe after a nap? 😴`,
          `Play? Mmm... too tired. Carry me to my cushion instead? 💤`,
        ]);
      if (energy === "Energetic")
        return pick([
          `YES! Let's play! 🎾 *pounces* I've got SO much energy right now!`,
          `Playtime?! *tail swishes excitedly* Throw the ball, throw the ball! 😸`,
        ]);
      return pick([
        `Sure, a little play sounds fun! *bats at your hand* 🐾`,
        `Okay okay, let's play — but not too long, deal? 😼`,
      ]);

    case "love":
      if (mood === "Sad")
        return pick([
          `*slowly leans into your hand* I really needed that... thank you. 🥺`,
          `I've been feeling a bit down... your love helps. *soft purr* 💙`,
        ]);
      return pick([
        `*purrs loudly and rubs against you* I love you too, hooman! 💕`,
        `Mrrrp! *headbutts you gently* You're my favorite human. 😽`,
        `*kneads your lap* This is the best. Don't stop the cuddles. 🥰`,
      ]);

    case "sleep":
      if (energy === "Tired")
        return pick([
          `*yawns hugely* Yesss... so tired. A cozy nap sounds perfect. 😴`,
          `Zzz... already halfway to dreamland. Wake me for dinner? 💤`,
        ]);
      return pick([
        `Sleep? I'm actually pretty awake right now! Maybe later. 😺`,
        `Not sleepy yet — too much to explore! But I'll curl up eventually. 🐾`,
      ]);

    case "greeting":
      return pick([
        `Meow! Hello there, hooman! 😺 So good to see you.`,
        `Mrrrp~ Hi! *trots over and rubs your leg* 🐾`,
        `Hey you! *blinks slowly* That's a cat kiss, you know. 😽`,
      ]);

    case "howareyou": {
      const parts: string[] = [];
      if (hunger === "Hungry") parts.push("a little hungry");
      else if (hunger === "Full") parts.push("nice and full");
      if (mood === "Happy") parts.push("super happy");
      else if (mood === "Sad") parts.push("a bit sad");
      if (energy === "Tired") parts.push("quite sleepy");
      else if (energy === "Energetic") parts.push("full of energy");

      const summary = parts.length ? parts.join(", and ") : "pretty okay";
      return `Right now I'm feeling ${summary}. ${
        mood === "Happy" ? "Life is good! 😸" : mood === "Sad" ? "Some attention would cheer me up. 🥺" : "Just a normal cat day. 🐾"
      }`;
    }

    case "name":
      return pick([
        `I'm ${name}, of course! The fluffiest cat you'll ever meet. 😺`,
        `My name is ${name}! *strikes a majestic pose* 👑`,
      ]);

    case "compliment":
      return pick([
        `*purrs proudly* I know, I know — I AM adorable. 😻`,
        `Aww, you're making me blush! *grooms fur* Thank you, hooman. 🥰`,
        `Of course I'm the best! ${name} accepts your compliment graciously. 😼`,
      ]);

    case "sorry":
      return pick([
        `It's okay, hooman. *slow blink* All is forgiven. Now... treats? 😽`,
        `*flicks tail* Hmph. Fine. But you owe me a chin scratch. 😼`,
      ]);

    default:
      // Fallback — always friendly, flavored by mood
      if (mood === "Sad")
        return pick([
          `*tilts head* I'm not quite sure what you mean... but I could use some love. 🥺`,
          `Mrrp? *looks up at you with big eyes* Pet me and we'll figure it out. 💙`,
        ]);
      if (mood === "Happy")
        return pick([
          `*purrs* I'm not sure what that means, but I'm happy you're talking to me! 😸`,
          `Meow meow! *playful chirp* Whatever you said, I'm here for it! 🐾`,
        ]);
      return pick([
        `*blinks slowly* Hmm, I'm just a cat — but I'm listening! 😺`,
        `Mrrp? Tell me more, hooman. *swishes tail curiously* 🐾`,
        `I may not understand everything, but I love our chats! 😽`,
      ]);
  }
}
