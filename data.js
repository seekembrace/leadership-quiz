export const INTRO_TEXT =
  "Picture yourself leading a team. Choose who you want to become; you can change your answers.";

export const SCALE_LEGEND =
  "How much do you agree? 1 = Strongly disagree · 5 = Strongly agree";

export const SCALE_TINY = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];

export const STYLES = [
  {
    id: "transformational",
    partNumber: 1,
    name: "Transformational",
    shortName: "Transform.",
    unlockCode: null, // Part 1 is open from the start
    caseCue: "Case lens: Satya Nadella / Dr. Lisa Su / N. Chandrasekaran — Vision & Reinvention",
    blindSpotCost:
      "Without stepping back to question the bigger picture, you can work relentlessly on a plan that no longer leads where you actually want to go.",
    borrowHabit: "At your next team meeting, finish this sentence together: “Our work matters because…”",
    questions: [
      {
        id: "t1",
        prompt:
          "I want to help my team see a bigger purpose behind our work.",
      },
      {
        id: "t2",
        prompt:
          "I want to help my team try a new approach when the old one stops working.",
      },
    ],
  },
  {
    id: "autocratic",
    partNumber: 2,
    name: "Autocratic",
    shortName: "Autocratic",
    unlockCode: "DECIDE",
    caseCue: "Case lens: Elon Musk / Bhavish Aggarwal — Crisis Command & Single-Point Ownership",
    blindSpotCost:
      "Avoiding a firm call when time is tight lets debates drag on, blurs ownership, and stalls progress right when speed matters most.",
    borrowHabit: "For one urgent team decision, name the owner, make the call, and explain why.",
    questions: [
      {
        id: "a1",
        prompt:
          "When time is short, I want to make the final call for my team.",
      },
      {
        id: "a2",
        prompt:
          "When a decision is urgent, I want to give my team clear instructions.",
      },
    ],
  },
  {
    id: "democratic",
    partNumber: 3,
    name: "Democratic",
    shortName: "Democratic",
    unlockCode: "LISTEN",
    caseCue: "Case lens: Indra Nooyi / Roshni Nadar Malhotra — Collective Buy-In & Human Connection",
    blindSpotCost:
      "Skipping outside views traps you in your own assumptions—blind spots go unchallenged and teammates stop speaking up with better ideas.",
    borrowHabit: "Before your next team decision, ask: “What view are we missing?”",
    questions: [
      {
        id: "d1",
        prompt:
          "Before a major decision, I want to hear different views from my team.",
      },
      {
        id: "d2",
        prompt:
          "I want my team to help shape the plans we will carry out together.",
      },
    ],
  },
  {
    id: "transactional",
    partNumber: 4,
    name: "Transactional",
    shortName: "Transact.",
    unlockCode: "METRICS",
    caseCue: "Case lens: Mary Barra / Falguni Nayar — Capital Rigor & Unit Economics",
    blindSpotCost:
      "Without clear targets and honest measurement, teams stay busy on work that feels good instead of what actually moves results.",
    borrowHabit: "Agree one clear team target and a time to check progress this week.",
    questions: [
      {
        id: "x1",
        prompt:
          "I want to agree clear targets with my team and check our progress.",
      },
      {
        id: "x2",
        prompt:
          "I want to recognise good work using clear, agreed expectations.",
      },
    ],
  },
  {
    id: "laissezFaire",
    partNumber: 5,
    name: "Laissez-Faire",
    shortName: "Laissez-F.",
    unlockCode: "TRUST",
    caseCue: "Case lens: Warren Buffett (Tribute) / Nithin Kamath — Delegated Autonomy & Trust",
    blindSpotCost:
      "If you hold on to every task, work waits for you and others stop taking ownership.",
    borrowHabit: "Give a teammate one task. Agree the outcome and deadline, then let them choose the method.",
    questions: [
      {
        id: "l1",
        prompt:
          "I want to give capable teammates freedom to choose how they work.",
      },
      {
        id: "l2",
        prompt:
          "Once we agree the goal, I want teammates to make day-to-day decisions.",
      },
    ],
  },
];

export const PART6_UNLOCK_CODE = "VENN";

export const RANK_OPTIONS = [
  {
    styleId: "transformational",
    label: "Giving people a bigger goal and changing what no longer works",
  },
  {
    styleId: "autocratic",
    label: "Making the call and owning it when time is short",
  },
  {
    styleId: "democratic",
    label: "Hearing other views before deciding",
  },
  {
    styleId: "transactional",
    label: "Clear targets, honest measurement and fair rewards",
  },
  {
    styleId: "laissezFaire",
    label: "Trusting capable people to do it their way",
  },
];

export const CRUNCH_OPTIONS = [
  {
    styleId: "transformational",
    label: "Remind everyone why it matters and rethink the approach boldly.",
  },
  {
    styleId: "autocratic",
    label: "Take charge, cut the scope and assign owners with deadlines.",
  },
  {
    styleId: "democratic",
    label: "Get the team together for 15 minutes and agree the fix.",
  },
  {
    styleId: "transactional",
    label: "Find what carries the most weight and move effort there.",
  },
  {
    styleId: "laissezFaire",
    label: "Clear blockers and let the strongest people run their parts.",
  },
];

export const CRUNCH_LINES = {
  transformational:
    "Under pressure, you steady the room by reminding people why the work matters and looking for a bold reset rather than patching an old plan.",
  autocratic:
    "Under pressure, you cut through drift by narrowing scope, making the call yourself, and setting clear owners with firm deadlines.",
  democratic:
    "Under pressure, you lean on the group—pulling everyone together briefly so blind spots surface fast and the team owns the recovery.",
  transactional:
    "Under pressure, you zero in on what carries the highest weight and shift time and effort strictly toward high-impact deliverables.",
  laissezFaire:
    "Under pressure, your first instinct is to clear roadblocks for your strongest people and trust them to execute without hovering.",
};

// Complete 20-pair ordered Synergy Matrix: ${dominantId}__${supportingId}
export const SYNERGY_MATRIX = {
  // 1. Transformational Dominant (4)
  transformational__autocratic: {
    archetype: "The Disciplined Visionary",
    dimensions: {
      decisions: "Decisive on big bets",
      direction: "Bold vision, tight deadlines",
      people: "Hands-on accountability",
      horizon: "Long-term change",
    },
    edge: "You may aim to pair an ambitious long-term direction with firm, no-excuses follow-through. A possible strength of this combination is turning big ideas into finished milestones on schedule instead of letting them stay abstract.",
    tension: "Shifting priorities at high sprint speed can wear out steady teammates if you rarely pause to explain why a target moved.",
  },
  transformational__democratic: {
    archetype: "The Culture Architect",
    dimensions: {
      decisions: "Consultative then bold",
      direction: "Co-created future",
      people: "High-trust collaboration",
      horizon: "Long-term change",
    },
    edge: "You may aim to drive major change by building trust and shared curiosity first. A possible strength of this combination is bringing people willingly through big shifts because they helped shape the path.",
    tension: "Waiting for broad agreement before every adjustment can slow down urgent moves when timing matters.",
  },
  transformational__transactional: {
    archetype: "The Pragmatic Pioneer",
    dimensions: {
      decisions: "Evidence-backed bets",
      direction: "Exploratory with scorecards",
      people: "Outcome-focused",
      horizon: "Long-term with weekly checks",
    },
    edge: "You may aim to pair forward-looking bets with clear weekly scorecards today. A possible strength of this combination is proving new ideas with tangible results instead of relying on hype alone.",
    tension: "Early experiments can get cut too quickly if short-term numbers are judged before a new approach has time to click.",
  },
  transformational__laissezFaire: {
    archetype: "The North-Star Enabler",
    dimensions: {
      decisions: "Big-picture, hands-off",
      direction: "Exploratory direction",
      people: "High autonomy",
      horizon: "Long-term change",
    },
    edge: "You may aim to set a compelling destination and leave capable teammates free to invent how to reach it. A possible strength of this combination is attracting self-starters who do their best work without hovering.",
    tension: "Without a few shared checkpoints, independent teammates can pull toward incompatible versions of your vision.",
  },

  // 2. Autocratic Dominant (4)
  autocratic__transformational: {
    archetype: "The Moonshot Commander",
    dimensions: {
      decisions: "Fast solo calls",
      direction: "Structured around a big goal",
      people: "Direct command",
      horizon: "Urgent push, big horizon",
    },
    edge: "You may aim to move quickly with clear top-down calls while anchoring the group to a goal worth stretching for. A possible strength of this combination is getting people behind tough deadlines because the destination feels meaningful.",
    tension: "Treating every routine hiccup like an urgent crisis can exhaust your team and discourage thoughtful pushback.",
  },
  autocratic__democratic: {
    archetype: "Debate Hard, Decide Solo",
    dimensions: {
      decisions: "Decisive after input",
      direction: "Structured after debate",
      people: "Candid then directive",
      horizon: "Immediate execution",
    },
    edge: "You may aim to invite honest pushback before the clock runs out, then absorb what you heard and make a clean call. A possible strength of this combination is combining sharp error-checking with zero confusion about who owns the final step.",
    tension: "If teammates sense you already decided before asking, discussion starts feeling like a formality.",
  },
  autocratic__transactional: {
    archetype: "The Turnaround Enforcer",
    dimensions: {
      decisions: "Unilateral and data-led",
      direction: "Structured execution",
      people: "Hands-on accountability",
      horizon: "Immediate execution",
    },
    edge: "You may aim to spot weak numbers fast and act immediately to cut wasted effort. A possible strength of this combination is rescuing slipping timelines or struggling teams through crisp standards and rapid resets.",
    tension: "Leaning only on mandates and scorecards can drain energy and initiative once the crunch passes.",
  },
  autocratic__laissezFaire: {
    archetype: "Tight Frame, Free Hands",
    dimensions: {
      decisions: "Clear solo boundaries",
      direction: "Fixed targets, open methods",
      people: "Empowering with guardrails",
      horizon: "Immediate execution",
    },
    edge: "You may aim to lock non-negotiable deadlines and standards upfront, then step back and let trusted owners run. A possible strength of this combination is giving strong people real freedom inside unambiguous boundaries.",
    tension: "Sudden switches between total hands-off trust and sharp overrides can catch teammates off guard if your red lines aren't stated early.",
  },

  // 3. Democratic Dominant (4)
  democratic__transformational: {
    archetype: "The Purpose Unifier",
    dimensions: {
      decisions: "Consultative alignment",
      direction: "Shared long-term direction",
      people: "Warm and empowering",
      horizon: "Long-term change",
    },
    edge: "You may aim to connect genuine listening and care for people to an energizing shared purpose. A possible strength of this combination is keeping groups united through demanding, multi-month pushes.",
    tension: "Avoiding direct friction with holdouts can stretch tough decisions longer than the schedule allows.",
  },
  democratic__autocratic: {
    archetype: "The Decisive Steward",
    dimensions: {
      decisions: "Consultative then decisive",
      direction: "Collaborative with firm stops",
      people: "Respectful and firm",
      horizon: "Balanced near and long",
    },
    edge: "You may aim to lead through open discussion in calm weeks, then switch cleanly into firm direction when debate stalls. A possible strength of this combination is earning the goodwill that makes people back your tough calls.",
    tension: "Waiting a beat too long to make the directive switch during fast-moving crunches can leave teammates waiting for clarity.",
  },
  democratic__transactional: {
    archetype: "The Accountable Partner",
    dimensions: {
      decisions: "Consultative and objective",
      direction: "Co-designed metrics",
      people: "Supportive yet measured",
      horizon: "Near-term discipline",
    },
    edge: "You may aim to build supportive, inclusive teams while holding everyone—yourself included—to honest, visible standards. A possible strength of this combination is pairing fairness and warmth with dependable results.",
    tension: "Calling out missed commitments feels personally taxing when you value close working relationships.",
  },
  democratic__laissezFaire: {
    archetype: "The High-Trust Collective",
    dimensions: {
      decisions: "Consensus-oriented",
      direction: "Exploratory and shared",
      people: "Highly empowering",
      horizon: "Steady long-term",
    },
    edge: "You may aim to give thoughtful teammates room to shape priorities and manage their own work with minimal hierarchy. A possible strength of this combination is high ownership and low friction in mature peer groups.",
    tension: "When a teammate slips or two groups deadlock, shared trust can delay the firm nudge needed to get unstuck.",
  },

  // 4. Transactional Dominant (4)
  transactional__transformational: {
    archetype: "The Disciplined Scaler",
    dimensions: {
      decisions: "Metric-tested bets",
      direction: "Structured growth path",
      people: "Clarity on outcomes",
      horizon: "Steady long-term build",
    },
    edge: "You may aim to back bigger ideas only after the basic numbers prove out. A possible strength of this combination is earning lasting credibility because your ambition rests on verifiable progress.",
    tension: "Over-relying on quick wins can starve bold improvements that take months before showing up in scores.",
  },
  transactional__autocratic: {
    archetype: "The Capital Guardian",
    dimensions: {
      decisions: "Fast, metric-driven calls",
      direction: "Strict structured targets",
      people: "Hands-on standards",
      horizon: "Immediate execution",
    },
    edge: "You may aim to pair sharp performance tracking with the nerve to pull the plug fast when effort isn't paying off. A possible strength of this combination is protecting time and energy from low-return busywork.",
    tension: "Cutting projects abruptly without walking teammates through the reasoning can make people hesitant to propose fresh ideas.",
  },
  transactional__democratic: {
    archetype: "The Transparent Operator",
    dimensions: {
      decisions: "Consultative on targets",
      direction: "Shared scoreboard",
      people: "Fair and collaborative",
      horizon: "Immediate execution",
    },
    edge: "You may aim to track progress rigorously while inviting teammates to co-design the goals and talk honestly about bottlenecks. A possible strength of this combination is turning numbers into a shared tool rather than pressure.",
    tension: "Debating whether every target is perfectly fair can delay urgent shifts when a deadline closes in.",
  },
  transactional__laissezFaire: {
    archetype: "The Scorecard Capitalist",
    dimensions: {
      decisions: "Delegated inside targets",
      direction: "Clear goals, free methods",
      people: "Empowering with guardrails",
      horizon: "Immediate execution",
    },
    edge: "You may aim to agree on clear outcomes and boundaries upfront, then step back completely on day-to-day methods. A possible strength of this combination is giving capable people clarity without micromanaging.",
    tension: "Relying only on end-of-week numbers can miss early signs of burnout or quiet misunderstandings inside the work.",
  },

  // 5. Laissez-Faire Dominant (4)
  laissezFaire__transformational: {
    archetype: "The Venture Patron",
    dimensions: {
      decisions: "Hands-off empowerment",
      direction: "Exploratory and vision-led",
      people: "Deeply empowering",
      horizon: "Long-term change",
    },
    edge: "You may aim to rally capable people around an inspiring long-term thesis and step back so they can build without needless check-ins. A possible strength of this combination is multiplying talent rather than centralizing control.",
    tension: "Without periodic alignment, autonomous teammates can drift in slightly different strategic directions.",
  },
  laissezFaire__autocratic: {
    archetype: "Hands-Off Until It Burns",
    dimensions: {
      decisions: "Delegated until threshold",
      direction: "Light frame, hard stop",
      people: "Empowering until crunch",
      horizon: "Flexible then urgent",
    },
    edge: "You may aim to leave strong people completely alone day to day, yet step in decisively the moment quality, ethics, or deadlines cross a line. A possible strength of this combination is calm trust paired with a real safety net.",
    tension: "Sudden interventions can surprise teammates if you didn't spell out your exact escalation triggers ahead of time.",
  },
  laissezFaire__democratic: {
    archetype: "The Servant Enabler",
    dimensions: {
      decisions: "Consultative and delegated",
      direction: "Exploratory and open",
      people: "High-trust empowering",
      horizon: "Steady long-term",
    },
    edge: "You may aim to combine wide day-to-day freedom with open communication and low hierarchy. A possible strength of this combination is building calm, honest environments where people look out for the work without internal politics.",
    tension: "Without firm deadlines or a sharp push, teams can move slowly when external rules or schedules change suddenly.",
  },
  laissezFaire__transactional: {
    archetype: "The Architect of Autonomy",
    dimensions: {
      decisions: "Delegated with reviews",
      direction: "Structured guardrails",
      people: "Empowering with guardrails",
      horizon: "Long-term consistency",
    },
    edge: "You may aim to separate daily execution freedom from clear outcome reviews—teammates own how they work while you watch core benchmarks and risk. A possible strength of this combination is scaling trust cleanly without losing discipline.",
    tension: "Trusting strong past track records too passively can hide slow drift until a major milestone is already at risk.",
  },
};

// Exact CEO profiles from our verified 2026 research dossiers
export const CEO_MATCHES = {
  global: [
    { name: "Satya Nadella", dominant: "transformational", supporting: "democratic" },
    { name: "Lisa Su", dominant: "transformational", supporting: "transactional" },
    { name: "Elon Musk", dominant: "autocratic", supporting: "transformational" },
    { name: "Indra Nooyi", dominant: "democratic", supporting: "transformational" },
    { name: "Mary Barra", dominant: "transactional", supporting: "democratic" },
    { name: "Warren Buffett", dominant: "laissezFaire", supporting: "transactional" },
  ],
  indian: [
    { name: "N. Chandrasekaran", dominant: "transformational", supporting: "transactional" },
    { name: "Bhavish Aggarwal", dominant: "autocratic", supporting: "transformational" },
    { name: "Roshni Nadar Malhotra", dominant: "democratic", supporting: "transformational" },
    { name: "Falguni Nayar", dominant: "transactional", supporting: "autocratic" },
    { name: "Nithin Kamath", dominant: "laissezFaire", supporting: "democratic" },
  ],
};

export const validRating = value => Number.isInteger(value) && value >= 1 && value <= 5;

export function classifySpread(spread) {
  if (spread <= 2) return { label: "Closely grouped preferences", description: "Your ratings are similar across the five approaches. This does not measure your ability to switch between them." };
  if (spread >= 5) return { label: "More distinct preferences", description: "You favoured some approaches more strongly in this exercise. Every approach can still be useful." };
  return { label: "Some separation in preferences", description: "Some approaches appealed to you more than others in this exercise." };
}

// Pure v3 scoring engine: sum of two ratings (2-10), ties broken strictly by rankOrder
export function computeProfile(answers = {}, rankOrder = []) {
  const rows = STYLES.map((style) => {
    const qA = validRating(answers?.[style.questions[0].id]) ? answers[style.questions[0].id] : 0;
    const qB = validRating(answers?.[style.questions[1].id]) ? answers[style.questions[1].id] : 0;
    return {
      style,
      raw: qA + qB,
    };
  });

  rows.sort((a, b) => {
    if (b.raw !== a.raw) return b.raw - a.raw;
    const idxA = rankOrder.indexOf(a.style.id);
    const idxB = rankOrder.indexOf(b.style.id);
    const rankA = idxA === -1 ? 99 + a.style.partNumber : idxA;
    const rankB = idxB === -1 ? 99 + b.style.partNumber : idxB;
    return rankA - rankB;
  });

  const dominant = rows[0];
  const supporting = rows[1];
  const notThis = rows[rows.length - 1];
  const spreadProfile = classifySpread(dominant.raw - notThis.raw);
  const synergy = SYNERGY_MATRIX[`${dominant.style.id}__${supporting.style.id}`];

  return {
    rows,
    dominant,
    supporting,
    notThis,
    spreadProfile,
    hasTies: new Set(rows.map(row => row.raw)).size < rows.length,
    allTied: rows.every(row => row.raw === rows[0].raw),
    synergy,
  };
}

// Illustrative connection to the presentation, not a personality match.
export function findCeoMatch(dominantId, supportingId, _leastId, poolKey = "global") {
  const pool = CEO_MATCHES[poolKey] || CEO_MATCHES.global;
  const exact = pool.find(c => c.dominant === dominantId && c.supporting === supportingId);
  const ceo = exact || pool.find(c => c.dominant === dominantId) || pool[0];
  return { ceo, badge: exact ? "Two approaches in common" : "One approach in common" };
}
