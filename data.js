// The first letter of each key identifies a style, independent of stage order.
export const styles = {
  T: {
    name: "Transformational", goal: "Inspire people to try something new", short: "Inspire change",
    priority: "Make the trip memorable",
    questions: [
      "Before discussing hotels and transport, I would get everyone talking about what would make this trip worth remembering.",
      "Even if everyone is happy with the existing plan, I would try to get them excited about a better idea that takes more effort."
    ],
    crisis: "Find a way to turn the cancellation into a new adventure.",
    action: "Ask everyone what would make the extra effort worth it before pitching a bigger idea."
  },
  A: {
    name: "Autocratic", goal: "Take the lead when a decision is needed", short: "Make the call",
    priority: "Make decisions without unnecessary delays",
    questions: [
      "If two equally good hotels are available and nobody can agree, I would choose one myself and ask everyone to go with it.",
      "When planning begins, I would tell each friend what to handle instead of waiting for them to choose."
    ],
    crisis: "Pick an available hotel within budget and ask everyone to confirm right away.",
    action: "When a discussion stalls, recommend one option and explain the trade-off in a sentence."
  },
  D: {
    name: "Democratic", goal: "Give everyone a voice in decisions", short: "Hear everyone",
    priority: "Make everyone feel included",
    questions: [
      "Even if I strongly prefer one itinerary, I would go with the majority vote.",
      "If three of us agree but one friend is unusually quiet, I would pause to hear their opinion before we decide."
    ],
    crisis: "Get everyone on a quick call and decide together.",
    action: "Before the next vote, invite the person who has spoken least to share a concern."
  },
  X: {
    name: "Transactional", goal: "Set clear expectations and follow through", short: "Keep commitments",
    priority: "Make sure everyone honours their commitments",
    questions: [
      "I would agree on exactly what each friend needs to arrange and by when, even if they find it too formal.",
      "If a friend misses a booking deadline, I would ask them to sort it out instead of quietly taking over."
    ],
    crisis: "Check the refund and compare replacement costs against our budget.",
    action: "Agree on one deadline and what the group will do if someone misses it."
  },
  L: {
    name: "Laissez-faire", goal: "Trust people to work things out their own way", short: "Give people room",
    priority: "Give everyone freedom to enjoy the trip their own way",
    questions: [
      "If a friend agrees to arrange our stay, I would trust their choice without checking the options myself.",
      "If a friend is planning part of the trip differently from how I would, I would leave them to it unless they ask for help or something goes wrong."
    ],
    crisis: "Ask the friend who knows the area best to find a place and let them handle it.",
    action: "Agree on the outcome, then let a teammate choose the method without checking every step."
  }
};

export const ids = Object.keys(styles);
export const stages = [
  {speaker: "Warren Buffett", code: "MOAT", style: "L", title: "The hotel shortlist", lens: "What would you trust someone else to decide once you’ve set a budget?"},
  {speaker: "Dr. Lisa Su", code: "CHIP", style: "T", title: "The big idea", lens: "What could make a group willing to change direction together?"},
  {speaker: "Elon Musk", code: "ORBIT", style: "A", title: "The group chat stalls", lens: "When would a quick decision be worth giving up another round of debate?"},
  {speaker: "Roshni Nadar Malhotra", code: "VOICE", style: "D", title: "Three votes and a silence", lens: "How would you bring a quiet voice into an important decision?"},
  {speaker: "Falguni Nayar", code: "BEAUTY", style: "X", title: "Who booked what?", lens: "Which commitment would you check before moving to the next step?"},
  {speaker: "Nithin Kamath", code: "TRADE", title: "The last call", lens: "When time is short, what can a trusted teammate handle independently?"}
];

// Each ordered pair has a distinct travel persona, archetype, strength and tension.
const pairs = {
  TA: ["The Sunrise Ringleader", "The Disciplined Visionary", "You get people excited about the sunrise trek and pick a departure time.", "Will everyone who liked the idea be ready at 5 AM?"],
  TD: ["The Group Chat Motivator", "The Culture Architect", "You pitch an adventure and invite everyone to shape it.", "Whose quieter idea could make your plan better?"],
  TX: ["The Adventure Accountant", "The Pragmatic Pioneer", "You find a once-in-a-lifetime idea and work out how to pay for it.", "Would a rough first estimate make you drop a promising idea too soon?"],
  TL: ["The Detour Dreamer", "The Visionary Enabler", "You give the trip a theme and leave room for everyone’s discoveries.", "How will four different adventures still feel like one trip?"],

  AT: ["The Trip Captain", "The Bold Initiator", "You break a deadlock by picking a plan people can get excited about.", "Can the group still challenge your choice once you’ve sold the idea?"],
  AD: ["The Poll Closer", "The Consultative Decider", "You listen to the group and step in when the debate starts looping.", "Does everyone know when you’ll make the final call?"],
  AX: ["The Already Booked Friend", "The Decisive Organiser", "You pick a workable plan and get the bookings moving.", "What might you miss by confirming before the last reply?"],
  AL: ["The Route Setter", "The Decisive Delegator", "You pick the destination and trust your friends with the details.", "Where would your friends welcome more say in the big decision?"],

  DT: ["The Dream Trip Host", "The Purpose Unifier", "You turn four different wish lists into a trip people can picture together.", "Could trying to include every idea dilute the best one?"],
  DA: ["The Friendly Tie-Breaker", "The Decisive Steward", "You give everyone a turn before settling a close call.", "How will you show the losing side you heard them?"],
  DX: ["The WhatsApp Poll Admin", "The Accountable Partner", "You turn the winning vote into a plan with names and dates.", "Who might feel committed to a task they never chose?"],
  DL: ["The Everyone’s Invited Friend", "The Collaborative Guide", "You ask what matters to everyone and make space for separate plans.", "When is it worth asking everyone to stay together?"],

  XT: ["The Bucket List Budgeter", "The Practical Visionary", "You make the numbers work so the group can try something special.", "Is there room in the plan for a great last-minute idea?"],
  XA: ["The Booking Boss", "The Resource Guardian", "You set spending limits and choose quickly within them.", "When would a small exception be worth discussing?"],
  XD: ["The Splitwise Diplomat", "The Transparent Organiser", "You make the costs clear and ask the group what feels fair.", "Can everyone comfortably say the plan costs too much?"],
  XL: ["The Spreadsheet Minimalist", "The Structured Delegator", "You set deadlines and leave each friend free to meet them their way.", "What early warning would tell you someone needs help?"],

  LT: ["The Scenic Route Scout", "The Creative Enabler", "You leave people room to surprise the group with an unexpected stop.", "Who will connect the discoveries into a workable route?"],
  LA: ["The Backup Driver", "The Adaptive Coordinator", "You let everyone do their thing and step in when a decision gets stuck.", "How will your friends know when you’re about to take over?"],
  LD: ["The Go-With-the-Flow Friend", "The Supportive Facilitator", "You give people space and check that everyone still feels included.", "Does everyone feel comfortable asking for more direction?"],
  LX: ["The Meet-You-There Friend", "The Architect of Autonomy", "You trust everyone to find their own way to an agreed meeting point.", "What happens if someone misses the last bus?"]
};

export const validRating = v => Number.isInteger(v) && v >= 1 && v <= 5;

// Compare choices from this scenario without inferring a permanent trait.
const shifts = {
  TT: "You looked for a new adventure both times. Would a tired friend prefer a familiar backup?",
  TA: "You like imagining alternatives. With one night left, you chose to narrow them down to one hotel.",
  TD: "You like pitching new ideas. When the hotel cancelled, you wanted the group to decide together.",
  TX: "You like a big idea. Under pressure, your first question became what the group could afford.",
  TL: "You like shaping the adventure. In the crisis, you handed the choice to the friend with local knowledge.",
  AT: "You favour quick decisions. This time you saw a reason to rethink the whole adventure first.",
  AA: "You chose speed both times. What one detail would you check before asking everyone to confirm?",
  AD: "You like making the call. With a booking at stake, you chose to get everyone on the phone first.",
  AX: "You favour a quick decision. The cancellation made you check the numbers before choosing a hotel.",
  AL: "You like deciding quickly. This time, you trusted someone else’s local knowledge more.",
  DT: "You like hearing every voice. When the plan fell apart, you started by imagining a new one.",
  DA: "You value a group decision. With one night left, you picked a hotel and asked for a quick yes.",
  DD: "You wanted everyone involved even at 11 PM. How long would you wait for the sleeping friend?",
  DX: "You like to hear everyone out. In the crisis, you chose to work out the cost before calling a vote.",
  DL: "You favour a group decision. Under pressure, you trusted one friend to choose for everyone.",
  XT: "You like sticking to commitments. A cancelled booking gave you a reason to try something new.",
  XA: "You value a clear plan. With time running out, you chose one hotel before comparing every option.",
  XD: "You value a clear agreement. In the crisis, you wanted a conversation before making a new one.",
  XX: "You kept the budget in focus both times. How much time would you spend checking prices at 11 PM?",
  XL: "You like to track commitments. With a night to spare, you gave one friend room to find the solution.",
  LT: "You usually give friends space to plan. The cancellation made you want to shape a new adventure.",
  LA: "You give others room to decide. When the booking fell through, you chose the hotel yourself.",
  LD: "You like letting friends decide independently. In the crisis, you brought everyone together.",
  LX: "You trust others with the details. When the hotel cancelled, you wanted to check the costs yourself.",
  LL: "You trusted a friend to handle the details even at 11 PM. When would you step back in?"
};

export function profile({answers, rank, aim, crisis}) {
  const rows = ids.map(id => ({id, total: answers[id + 0] + answers[id + 1]}))
    .sort((a, b) => b.total - a.total || rank.indexOf(a.id) - rank.indexOf(b.id));
  const [first, second] = rows.map(row => row.id);
  const [personality, archetype, meaning, tension] = pairs[first + second];
  const top = rows.filter(r => r.total === rows[0].total).map(r => r.id);
  const allTied = top.length === ids.length;
  const tied = new Set(rows.map(r => r.total)).size < rows.length;
  const explanation = allTied
    ? "All five ratings tied. Your priority order alone picked this pair."
    : top.length > 1
      ? top.length + " styles tied for first. Your priority order broke the tie."
      : tied ? "Your priority order settled ties below first place." : "Your two ratings for each style determined the order.";
  let insight;
  if (allTied) {
    insight = aim === crisis ? "Your goal and crisis choice agree. Your trip ratings show no clear favourite."
      : "Your crisis choice differs from your goal. Your trip ratings show no clear favourite.";
  } else if (top.length === 1) {
    insight = shifts[first + crisis];
  } else if (top.includes(aim) && top.includes(crisis)) {
    insight = aim === crisis ? "Your goal and crisis choice both match a top trip preference."
      : "Your goal and crisis choice differ, but both were tied for first on the trip.";
  } else if (aim === crisis) {
    insight = "The cancellation brought your chosen response closer to your goal than your top trip preference.";
  } else if (top.includes(aim)) {
    insight = "Your goal fits your trip ratings. The cancellation drew you towards a different approach.";
  } else if (top.includes(crisis)) {
    insight = "Your crisis choice fits your trip ratings. Your goal points to a different skill to practise.";
  } else {
    insight = "You chose three different approaches. What changed when you had just one night to act?";
  }
  const practice = top.includes(aim) && aim === crisis ? rows.at(-1).id : aim;
  return {rows, first, second, personality, archetype, meaning, tension, explanation, allTied,
    everyday: allTied ? "All five tied" : styles[first].name + (top.length > 1 ? " (tie)" : ""),
    insight, action: styles[practice].action};
}
