/*
  PRAGYAN 2026 · THE FRONT DOOR · PUBLIC LINES
  --------------------------------------------
  The lock screen (lock.html) is the only page anyone can open without the
  password, so it may only load public files. This file holds the few lines
  it needs: the start screen, Rumi's brief and the password gate.
  Nothing private goes here. All board content stays in js/content.js,
  which is served only after the password.

  {name} = the leader's name. Rumi is a baddie: casual, cheeky, Indian memes,
  the odd swear. She is "Baddie Rumi" only in the brief.
*/
window.INTRO = {
  meta: {
    title: "Pragyan 2026",
    board: "Sponsorship Board",
    room: "Pragyan command room",
    leader: "Sonu"
  },
  guide: {
    /* start screen */
    intro: "should we go? i'm getting bored.",
    introGo: "finally. let's go.",
    /* The brief between the start screen and the lock. She does a split
       across two boxes and says this. One caption per line, about 50 words. */
    brief: [
      "yo. i'm Baddie Rumi.",
      "someone here loves animals way too much, so now i run this place.",
      "this is the Pragyan 2026 sponsorship command room.",
      "every step, from research to the signed deal.",
      "but first, the password. no password, no entry.",
      "picture abhi baaki hai. let's fucking go."
    ],
    briefSkip: "skip",

    /* the password gate: she stands on the box and keeps kicking it */
    gateKicker: "Locked",
    gateTitle: "Password, please",
    gateLabel: "Password",
    gateGo: "Let me in",
    gate: "type the password in this box. i'll keep kicking it till you do.",
    gateIdle: [
      "kick. kick. password, {name}?",
      "this box won't open itself.",
      "i can do this all day, yaar.",
      "tick tock. type it.",
      "no password, no board. simple."
    ],
    gateBusy: "checking...",
    gateWrong: [
      "rasode mein kaun tha? tum the. galat password ke saath.",
      "utha le re baba... mereko nahi, is password ko.",
      "beta, tumse na ho payega. try again."
    ],
    /* after a few misses she loses it (car sound) */
    gateAngry: [
      "bhai, stop guessing. seriously.",
      "one more wrong one and i'm biting the keyboard."
    ],
    gateCalm: "okay. breathe. try again.",
    gateOk: "fine. you're in.",
    gateError: "the server's being weird. try again in a bit.",
    /* shown under the box when the lock itself is not set up (owner's help text) */
    gateNoPass: "Lock not set up: add SITE_PASSWORD in Vercel → Settings → Environment Variables (Production), then redeploy.",
    gateNoServer: "Lock server not running (error {code}): middleware.js was not deployed. Check the latest deployment in Vercel.",
    gateFail: "Server error {code}. Try again.",
    gateLocal: "opened from disk, so there's no lock here. go on."
  }
};
