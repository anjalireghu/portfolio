export const projects = [
  {
    number: '01',
    title: 'VitalView AI',
    slug: 'vitalview-ai',
    path: '/work/vitalview-ai',
    category: 'Healthcare AI',
    description:
      'A reporting and validation workflow for clinicians reviewing AI-assisted insights with clarity, accountability, and speed.',
    summary:
      'A healthcare AI case study about designing high-trust workflows for clinicians reviewing complex scan insights.',
    role: 'Product strategy, UX design, research synthesis',
    timeline: '2025',
    tags: ['Clinical workflows', 'Validation states', 'Decision support'],
  },
  {
    number: '02',
    title: 'Human-AI Interaction',
    slug: 'human-ai-interaction',
    path: '/work/human-ai-interaction',
    category: 'Trust and feedback',
    description:
      'Design patterns for AI products that make confidence, uncertainty, feedback, and correction feel legible to people.',
    summary:
      'A pattern-led exploration of how AI products can make confidence, uncertainty, and user correction easier to understand.',
    role: 'UX research, interaction design, product thinking',
    timeline: '2025',
    tags: ['Trust signals', 'Feedback loops', 'AI explainability'],
  },
  {
    number: '03',
    title: 'Service Design Reflection',
    slug: 'service-design-reflection',
    path: '/work/service-design-reflection',
    category: 'Experience systems',
    description:
      'A restaurant front-of-house experience reframed through UX and service design: roles, handoffs, rhythm, and recovery.',
    summary:
      'Thindi, a Dublin restaurant, was losing items from takeaway orders every single day. I traced the errors to the design of one artifact, the printed kitchen ticket, and redesigned it within the constraints of an 80mm thermal printer and software the restaurant does not control.',
    role: 'Solo designer & researcher',
    methods:
      'Contextual inquiry, error logging, comparative artifact analysis, stakeholder interviews, paper prototyping',
    timeline: '1 week, July 2026',
    status: 'Results presented to manager',
    tags: ['Service blueprinting', 'Observation', 'Journey mapping'],
    caseStudy: {
      title: 'Cutting packing errors at Thindi Dundrum restaurant by redesigning one printed ticket',
      eyebrow: 'Thindi Kitchen Ticket Redesign',
      heading: 'Blamed on staff, caused by design: redesigning the kitchen ticket.',
      summary:
        "Thindi's Dundrum branch was losing 3–4 items from takeaway orders on peak days. I traced the errors to the KOT, the kitchen order ticket that tells staff what goes in every bag, and redesigned it as a spec the restaurant could take to its POS provider, within the limits of a KOT printer.",
      chips: [
        'Field research',
        'Information design',
        'Human factors',
        'Service design',
        'Paper prototyping',
        'Stakeholder interviews',
      ],
      stats: [
        '[TK: N] errors logged over [TK: X] weeks of shifts',
        '[TK: X%] of refunds traced to packing errors',
        '~€[TK: X]/month estimated cost of missing items',
        '[TK: X% fewer errors / X seconds faster verification] in packing simulation with the redesigned ticket',
      ],
      resultsNote:
        'Manager and front-of-house staff independently estimated 3 to 4 missing items per day. The error log will be used to compare this staff estimate against recorded incidents.',
      methodsList: [
        {
          title: 'Contextual inquiry',
          body: 'Observed and worked the packing station across [TK: N] shifts, including Friday-night rush, documenting how staff actually read, mark, and verify tickets.',
        },
        {
          title: 'Error log',
          body: 'Logged every missing-item error over [TK: X weeks], tagged by date, shift type, order channel, and failure mode. [TK: N errors logged.]',
        },
        {
          title: 'Refund records',
          body: 'Reviewed [TK: 3] months of refund and complaint records with the manager, separating ticket-plausible causes from unrelated issues such as late drivers and wrong addresses.',
        },
        {
          title: 'Comparative artifact analysis',
          body: 'Compared four ticket formats: Just Eat, Deliveroo, Uber Eats, and the in-house Flipdish print. Same staff, same kitchen, same rush, but different information design.',
        },
      ],
      packingSteps: [
        'Scan the print for easily forgotten categories such as drinks, poppadoms, and desserts',
        'Circle those items by hand',
        'Hand-write counts at the bottom of the ticket, such as "poppadom x2" or "coke x3"',
        'Strike through each line as its item goes in the bag',
        'Count items on the receipt against items in the bag',
      ],
      ticketFormats: [
        {
          name: 'Deliveroo',
          values: ['Yes, with per-category counts', 'Yes, "No of items: 7"', 'Yes', '2x prefix', 'Large, spaced', 'No'],
        },
        {
          name: 'Uber Eats',
          values: ['Yes', 'No', 'Strong', '2x prefix, bold', 'Large, bold names', 'No'],
        },
        {
          name: 'Just Eat',
          values: ['Yes', 'No', 'Partial', '1x prefix', 'Extra line spacing', 'No'],
        },
        {
          name: 'Flipdish in-house',
          values: ['Weak, thin dividers', 'No', 'Broken, sometimes misattached', 'Buried', 'Dense, truncated', 'Yes, up to five per ticket'],
        },
      ],
      failureModes: [
        {
          title: 'Ghost items',
          body: 'The Flipdish print opens with a block of zero-value lines, sometimes up to five €0.00 entries before the first real item. Packers must wade through noise before reaching signal, and real items camouflage among ghosts.',
        },
        {
          title: 'Ambiguous modifiers',
          body: '+Poppadom can print as a modifier hanging off a naan. It is not conceptually part of a naan, but it appears indented and is easily read as part of the line above. Line truncation compounds the problem.',
        },
        {
          title: 'Structural collapse',
          body: 'Items inside deals and bundles lose their category grouping. What the customer bought as a structured meal arrives at the packing station as a flat, disordered list.',
        },
        {
          title: 'Missing aggregation',
          body: 'There is no item count anywhere on the ticket. Verification requires manually counting lines under time pressure, against dense type, with modifiers that may or may not be separate packable items. Staff compensate by writing the count themselves.',
        },
      ],
      constraints: [
        '80mm thermal paper, effectively monochrome',
        'No control over the POS or Flipdish software, so the redesign must be a vendor-implementable ticket spec, not a new system',
        'Zero training budget, so the new ticket must work for current staff with no behaviour change',
        'Must survive rush, so every design decision is judged at peak load, not during quiet service',
      ],
      designPrinciples: [
        ['Suppress zero-value lines entirely', 'Ghost items'],
        ['Promote every packable item to its own full line', 'Ambiguous modifiers'],
        ['Preserve category grouping inside deals', 'Structural collapse'],
        ['Add a summary count line at the ticket foot', 'Missing aggregation'],
        ['Increase line height and add a dedicated tick zone per line', 'Adjacent-strike errors'],
      ],
    },
  },
]
