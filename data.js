export const INTRO_TEXT =
  "Answer for the leader you want to become, at work, in a team and through your CA Final year. All five styles are valid. After each part, wait for the next case study.";

export const SCALE_LEGEND =
  "1 = Strongly Disagree, 2 = Disagree, 3 = Neutral, 4 = Agree, 5 = Strongly Agree";

export const SCALE_TINY = ["Str. Dis.", "Disagree", "Neutral", "Agree", "Str. Agr."];

export const STYLES = [
  {
    id: "transformational",
    partNumber: 1,
    name: "Transformational",
    shortName: "Transform.",
    unlockCode: null, // Part 1 is open from the start
    caseCue: "Case lens: Satya Nadella / Dr. Lisa Su / N. Chandrasekaran — Vision & Reinvention",
    growthEdge: "Ensure big-picture ambition stays anchored to quarterly execution and team bandwidth.",
    blindSpotCost:
      "Neglecting Transformational leadership traps strong execution inside a shrinking market—teams optimize yesterday's product until a disruptive competitor makes it obsolete.",
    borrowHabit:
      "Before your next plan, ask what you want it to have changed a year from now.",
    questions: [
      {
        id: "t1",
        prompt:
          "As a leader, I would rather spend energy rallying people around a 5-year vision than optimizing today's routine workflows.",
      },
      {
        id: "t2",
        prompt:
          "If my study approach feels comfortable but isn't getting me where I want to be, I am willing to rebuild it mid-year.",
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
    growthEdge: "Invite structured dissent on non-urgent decisions so senior talent doesn't disengage.",
    blindSpotCost:
      "Avoiding directive authority when speed matters causes endless committees, blurred accountability, and fatal hesitation during turnaround or safety crises.",
    borrowHabit:
      "Next time a group stalls, propose the deadline yourself.",
    questions: [
      {
        id: "a1",
        prompt:
          "When stakes are high and time is short, I prefer making the call myself rather than pausing to build group consensus.",
      },
      {
        id: "a2",
        prompt:
          "I perform best with firm daily deadlines that I alone am accountable for, rather than flexible, mood-based schedules.",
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
    growthEdge: "Pair inclusive listening with clear decision deadlines so consensus never turns into delay.",
    blindSpotCost:
      "Skipping participative listening isolates the top executive in an echo chamber—front-line warnings get buried and your best independent thinkers quietly walk out.",
    borrowHabit:
      "Before locking a plan, ask one person where it could break.",
    questions: [
      {
        id: "d1",
        prompt:
          "I would rather slow down a major decision to hear opposing views and earn genuine buy-in than move fast unilaterally.",
      },
      {
        id: "d2",
        prompt:
          "I understand things better through discussion and feedback than by working them out alone.",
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
    growthEdge: "Leave protected room for long-horizon R&D that takes years to show short-term ROI.",
    blindSpotCost:
      "Without clear targets and honest measurement, teams stay busy on work that feels good instead of what actually moves results.",
    borrowHabit:
      "Pick one number, such as a mock score, and check it weekly.",
    questions: [
      {
        id: "x1",
        prompt:
          "I prefer judging my exam readiness by hard numbers (mock scores, error logs) rather than how confident I feel.",
      },
      {
        id: "x2",
        prompt:
          "I am willing to shut down an exciting project the team loves if its numbers stop making sense.",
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
    growthEdge: "Keep lightweight early-warning check-ins so autonomy never masks hidden operational drift.",
    blindSpotCost:
      "If you hold on to every task, work waits for you and others stop taking ownership.",
    borrowHabit:
      "Hand one task to someone else and let them do it their way.",
    questions: [
      {
        id: "l1",
        prompt:
          "Once I trust someone's competence, I prefer letting them do it their way, even when I believe my method is better.",
      },
      {
        id: "l2",
        prompt:
          "I work best with freedom to follow my focus and energy, rather than an hour-by-hour timetable.",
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
    edge: "You pair a bold 5-year technological or market bet with relentless roadmap execution. Where pure visionaries drift into slideware, your directive gear turns moonshots into shipped products on deadline.",
    tension: "High-intensity sprints paired with shifting strategic bets can burn out reliable operators if expectations aren't paced.",
  },
  transformational__democratic: {
    archetype: "The Culture Architect",
    edge: "You win long-term reinvention by rewriting culture first—replacing silos with psychological safety and shared curiosity. People follow your leaps because they helped shape the path.",
    tension: "Seeking broad consensus before every pivot can slow down urgent competitive moves when windows close fast.",
  },
  transformational__transactional: {
    archetype: "The Pragmatic Pioneer",
    edge: "You fund big future S-curves with ruthless unit-economics discipline today. Your team knows bold bets still have to earn their keep through measurable customer value and ROI.",
    tension: "Early experimental R&D can be starved too soon if short-term financial hurdles trigger before a new bet matures.",
  },
  transformational__laissezFaire: {
    archetype: "The North-Star Enabler",
    edge: "You set an unmistakable 5-year destination and get out of elite builders' way to invent the route. Top researchers and founders thrive under your high-horizon trust.",
    tension: "Without tighter operational checkpoints, separate teams may interpret your grand vision in incompatible ways.",
  },

  // 2. Autocratic Dominant (4)
  autocratic__transformational: {
    archetype: "The Moonshot Commander",
    edge: "Your default is decisive top-down command, but an audacious world-changing mission keeps A-players rallying behind tough deadlines. People tolerate your intensity because the goal feels historic.",
    tension: "Treating every routine operational snag like an existential emergency exhausts teams and drives away seasoned executives.",
  },
  autocratic__democratic: {
    archetype: "Debate Hard, Decide Solo",
    edge: "You genuinely invite candid pushback before the clock runs out—then absorb the dissent, make the final call clearly, and move with zero ambiguity.",
    tension: "If teams suspect you've already made up your mind before listening, your participative sessions can feel performative.",
  },
  autocratic__transactional: {
    archetype: "The Turnaround Enforcer",
    edge: "In bleeding or distressed businesses, your pairing is lethal in the best way: crisp financial scorecards tell you exactly what to cut, and firm command executes the reset fast.",
    tension: "Leading primarily through mandates and numbers can drain intrinsic motivation once the crisis stabilizes into growth mode.",
  },
  autocratic__laissezFaire: {
    archetype: "Tight Frame, Free Hands",
    edge: "You draw hard, non-negotiable boundaries around deadlines and core standards—then leave trusted lieutenants completely alone to execute inside that box.",
    tension: "Sudden shifts between total hands-off autonomy and sharp top-down overrides can whiplash managers who misread your red lines.",
  },

  // 3. Democratic Dominant (4)
  democratic__transformational: {
    archetype: "The Purpose Unifier",
    edge: "You connect deep human care and cross-functional listening to an energizing multi-year transformation. Stakeholders stick through painful multi-year shifts because trust stays intact.",
    tension: "Avoiding direct conflict with vocal holdouts can stretch restructuring timelines longer than markets tolerate.",
  },
  democratic__autocratic: {
    archetype: "The Decisive Steward",
    edge: "Collaboration is your natural home, yet when a crisis hits or debate stalls, you switch smoothly into decisive command. Your team grants you emergency authority because you earned their respect in peacetime.",
    tension: "Holding off on the directive switch too long during fast-moving disruptions can leave teams waiting for clarity.",
  },
  democratic__transactional: {
    archetype: "The Accountable Partner",
    edge: "You build warm, inclusive teams while holding everyone—including yourself—to clear, objective scorecards. Fairness and hard metrics reinforce each other instead of fighting.",
    tension: "Balancing empathy with tough performance cuts creates personal stress when high-relationship teammates miss targets.",
  },
  democratic__laissezFaire: {
    archetype: "The High-Trust Collective",
    edge: "You empower mature, self-directed teams to co-create strategy and run their domains with minimal hierarchy. Intrinsic ownership and retention tend to be remarkably high.",
    tension: "When a weak performer or urgent cross-team deadlock appears, shared trust can delay hard intervention.",
  },

  // 4. Transactional Dominant (4)
  transactional__transformational: {
    archetype: "The Disciplined Scaler",
    edge: "Hard unit economics fund your long-term reinvention—you only scale big bets once the numbers prove real customer pull. Investors trust your vision because your math works.",
    tension: "Over-indexing on near-term payback can underinvest in moonshots whose returns only show up in years four or five.",
  },
  transactional__autocratic: {
    archetype: "The Capital Guardian",
    edge: "You combine razor-sharp ROI hurdles with the nerve to pull the plug unilaterally when capital burns. Unprofitable markets and bloated projects don't survive long on your watch.",
    tension: "Cutting bets abruptly without bringing the builders along can breed risk-aversion across the product bench.",
  },
  transactional__democratic: {
    archetype: "The Transparent Operator",
    edge: "You keep score rigorously, yet invite the team to co-design the KPIs and surface operational realities honestly. Metrics become a shared scoreboard rather than a fear weapon.",
    tension: "Debating target fairness across diverse units can slow down urgent resource reallocations in downturns.",
  },
  transactional__laissezFaire: {
    archetype: "The Scorecard Capitalist",
    edge: "You run a clean contract: hit agreed financial and risk guardrails, and you get complete operational freedom. Strong general managers love the clarity without micromanagement.",
    tension: "Relying purely on lagging financial numbers can miss cultural rot or technical debt building inside quiet units.",
  },

  // 5. Laissez-Faire Dominant (4)
  laissezFaire__transformational: {
    archetype: "The Venture Patron",
    edge: "You back high-caliber leaders behind an inspiring long-term thesis and give them room to build without headquarters friction. You scale through elite founders rather than central control.",
    tension: "Without shared guardrails, autonomous teams can pull the broader organization in fragmented strategic directions.",
  },
  laissezFaire__autocratic: {
    archetype: "Hands-Off Until It Burns",
    edge: "Day to day, your best operators enjoy total runway—but the moment existential risk, ethics, or cash thresholds trip, you step in decisively and fix it.",
    tension: "Rare, sudden interventions can shock autonomous teams if the exact tripwires weren't spelled out upfront.",
  },
  laissezFaire__democratic: {
    archetype: "The Servant Enabler",
    edge: "You pair radical day-to-day autonomy with open-door transparency and zero arbitrary sales quotas. People protect the customer and the culture because no one is gaming internal politics.",
    tension: "Lack of formal targets and top-down urgency can make pivoting slow when external regulation or competition shifts overnight.",
  },
  laissezFaire__transactional: {
    archetype: "The Architect of Autonomy",
    edge: "You separate operating freedom from capital discipline—business heads own every daily decision while you centrally guard ROE, moats, and long-term capital allocation.",
    tension: "Trusting strong numbers and trusted partners too passively can mask hidden underwriting, brand, or operational decay.",
  },
};

// Exact CEO profiles from our verified 2026 research dossiers
export const CEO_MATCHES = {
  global: [
    {
      name: "Satya Nadella",
      company: "Microsoft (Chairman & CEO)",
      dominant: "transformational",
      supporting: "democratic",
      notThis: "laissezFaire",
      summary: "Paired a $300B-to-$3T+ Cloud & AI pivot with a 'learn-it-all' collaborative culture.",
      cautionEdge: "Shadow side: Rolling 2023–2025 layoffs (25,000+ roles) alongside AI capex strained morale and drew security/QA scrutiny.",
    },
    {
      name: "Dr. Lisa Su",
      company: "AMD (Chair & CEO)",
      dominant: "transformational",
      supporting: "autocratic",
      notThis: "laissezFaire",
      summary: "Bet AMD on Zen & AI infrastructure while enforcing ruthless, on-time engineering roadmaps.",
      cautionEdge: "Shadow side: Laser focus on hardware silicon left AMD playing multi-year catch-up on its ROCm AI software moat.",
    },
    {
      name: "Elon Musk",
      company: "Tesla & SpaceX (CEO)",
      dominant: "autocratic",
      supporting: "transformational",
      notThis: "democratic",
      summary: "Enforces top-down simplification ('The Algorithm') anchored to multi-planetary moonshots.",
      cautionEdge: "Shadow side: Unilateral overnight cuts—like firing the ~500-person Supercharger team in 2024—can damage core strategic moats.",
    },
    {
      name: "Indra Nooyi",
      company: "PepsiCo (Former Chairman & CEO)",
      dominant: "democratic",
      supporting: "transformational",
      notThis: "autocratic",
      summary: "Wrote 400+ letters to executives' parents while pivoting PepsiCo's portfolio (+162% TSR).",
      cautionEdge: "Shadow side: Long-horizon consensus and portfolio shifts invited fierce 2013–2015 activist pressure over lagging soda volume.",
    },
    {
      name: "Mary Barra",
      company: "General Motors (Chair & CEO)",
      dominant: "transactional",
      supporting: "autocratic",
      notThis: "laissezFaire",
      summary: "Cut unprofitable regions & Cruise burn with strict ROI hurdles and crisis command.",
      cautionEdge: "Shadow side: Heavy early autonomous bets burned billions at Cruise before the pullback, while shifting EV timelines forced costly resets.",
    },
    {
      name: "Warren Buffett (Tribute)",
      company: "Berkshire Hathaway (CEO 1965–2025)",
      dominant: "laissezFaire",
      supporting: "transactional",
      notThis: "democratic",
      summary: "Gave 70+ operating CEOs full autonomy while centrally guarding ROE and capital allocation.",
      cautionEdge: "Shadow side: Hands-off partner trust led to costly blind spots—most notably Gen Re liabilities and overpaying for Kraft Heinz.",
    },
  ],
  indian: [
    {
      name: "N. Chandrasekaran",
      company: "Tata Sons (Chairman)",
      dominant: "transformational",
      supporting: "democratic",
      notThis: "autocratic",
      summary: "Leads Tata's Air India, EV & semiconductor transformation by empowering group CEOs.",
      cautionEdge: "Shadow side: Air India remains a multi-year turnaround, and two Tata Trusts have challenged his September 2026 reappointment in the Bombay High Court.",
    },
    {
      name: "Bhavish Aggarwal",
      company: "Ola Electric (Chairman & MD)",
      dominant: "autocratic",
      supporting: "transformational",
      notThis: "democratic",
      summary: "Drives rapid unilateral pivots and cost resets around India's EV & battery moonshot.",
      cautionEdge: "Shadow side: Hyper-aggressive launch speed outran after-sales capacity, triggering a 2024–2025 service crisis that dented brand trust.",
    },
    {
      name: "Roshni Nadar Malhotra",
      company: "HCLTech (Chairperson)",
      dominant: "democratic",
      supporting: "transformational",
      notThis: "autocratic",
      summary: "Champions collaborative governance while decoupling AI/IP revenue from headcount.",
      cautionEdge: "Shadow side: Balancing long-term AI/IP investments with traditional services margins stays a tightrope during muted global IT cycles.",
    },
    {
      name: "Falguni Nayar",
      company: "Nykaa (Founder, MD & CEO)",
      dominant: "transactional",
      supporting: "autocratic",
      notThis: "laissezFaire",
      summary: "Built a rare profitable e-commerce unicorn through strict unit economics and detail focus.",
      cautionEdge: "Shadow side: A 2022 5:1 bonus share issue timed before pre-IPO lock-in expiry drew institutional criticism over market optics.",
    },
    {
      name: "Nithin Kamath",
      company: "Zerodha (Founder & CEO)",
      dominant: "laissezFaire",
      supporting: "democratic",
      notThis: "autocratic",
      summary: "Built India's most profitable bootstrapped retail brokerage with ~1,000 staff, zero sales quotas, and open transparency.",
      cautionEdge: "Shadow side: Heavy concentration in active F&O trading left revenues exposed when SEBI tightened derivative rules in late 2024.",
    },
  ],
};

function styleName(styleId) {
  return STYLES.find((s) => s.id === styleId)?.name || styleId;
}

export function classifySpread(spread) {
  if (spread <= 2) {
    return {
      label: "Situational All-Rounder",
      description:
        "Your scores sit within a tight band—you're aiming to flex across all five styles. Your real test will be reading the room fast enough to switch.",
    };
  }
  if (spread >= 5) {
    return {
      label: "High-Conviction Specialist",
      description:
        "You have a sharp, unmistakable leadership signature—high clarity on your strengths, with a wider blind spot to guard.",
    };
  }
  return {
    label: "Balanced Strategist",
    description:
      "You lead with clear primary instincts while keeping enough range to borrow other gears when needed.",
  };
}

// Pure v3 scoring engine: sum of two ratings (2-10), ties broken strictly by rankOrder
export function computeProfile(answers = {}, rankOrder = []) {
  const rows = STYLES.map((style) => {
    const qA = answers[style.questions[0].id] || 0;
    const qB = answers[style.questions[1].id] || 0;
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
    synergy,
  };
}

// 4-tier deterministic CEO Matcher
export function findCeoMatch(dominantId, supportingId, notThisId, poolKey = "global") {
  const pool = CEO_MATCHES[poolKey] || CEO_MATCHES.global;

  const exact = pool.find((c) => c.dominant === dominantId && c.supporting === supportingId);
  if (exact) {
    return {
      matchType: "exact",
      badge: "Exact Match",
      ceo: exact,
      contrastNote: "",
    };
  }

  const mirror = pool.find((c) => c.dominant === supportingId && c.supporting === dominantId);
  if (mirror) {
    return {
      matchType: "mirror",
      badge: "Mirror Match",
      ceo: mirror,
      contrastNote: `You share the exact same two leadership gears as ${mirror.name}, just with reversed lead emphasis.`,
    };
  }

  const domBlind = pool.find((c) => c.dominant === dominantId && c.notThis === notThisId);
  if (domBlind) {
    return {
      matchType: "dominant_blindspot",
      badge: "Closest Dominant Match",
      ceo: domBlind,
      contrastNote: `Like ${domBlind.name}, your primary engine is ${styleName(dominantId)} and you share a ${styleName(notThisId)} blind spot—but where they lean on ${styleName(domBlind.supporting)}, you pair it with ${styleName(supportingId)}.`,
    };
  }

  const domOnly = pool.find((c) => c.dominant === dominantId) || pool[0];
  return {
    matchType: "dominant",
    badge: "Closest Dominant Match",
    ceo: domOnly,
    contrastNote: `Like ${domOnly.name}, your primary engine is ${styleName(dominantId)}—but where they lean on ${styleName(domOnly.supporting)}, you pair it with ${styleName(supportingId)}.`,
  };
}
