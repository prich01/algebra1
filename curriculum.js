/* =========================================================================
   COACH PRICHARD'S FULL-YEAR ALGEBRA 1 CURRICULUM (UNITS 1–10)
- Lesson Guided Notes:  notes/<id>-notes.pdf
- Lesson Practice Keys: keys/<id>-key.pdf
- Unit Review Notes:    notes/<unitId>-review.pdf   (e.g., notes/unit1-review.pdf)
- Unit Review Keys:     keys/<unitId>-review-key.pdf (e.g., keys/unit1-review-key.pdf)
- Paste YouTube embed URLs (https://www.youtube.com/embed/VIDEO_ID) into videoUrl
   ========================================================================= */

const CURRICULUM_DATA = [
  {
    id: "unit1",
    shortTitle: "Unit 1: Linear Equations",
    fullTitle: "UNIT 1: SOLVING LINEAR EQUATIONS",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "EQUILIBRIUM: REACTOR CORE",
      desc: "Apply inverse operations to both sides of a dual-chamber reactor to isolate the variable.",
      preview: "2(x + 3) = 5x − 10",
      par: "4 Moves",
      url: "games/unit1-reactor.html"
    },
    lessons: [
      {
        id: "1.1",
        title: "1.1 - Solving Simple Equations",
        status: "ACTIVE • TODAY",
        duration: "4:21",
        videoUrl: "https://www.youtube.com/embed/2enFZO1RLZ0",
        tip: "Use inverse operations (+/− and ×/÷) to isolate the variable—whatever you do to one side, do to the other."
      },
      {
        id: "1.2",
        title: "1.2 - Solving Multi-Step Equations",
        status: "UPCOMING",
        duration: "6:15",
        videoUrl: "https://www.youtube.com/embed/IEgVh9TsUpQ",
        tip: "Distribute first and combine like terms on each side BEFORE moving terms across the equals sign."
      },
      {
        id: "1.5",
        title: "1.5 - Solving Equations with Variables on Both Sides",
        status: "UPCOMING",
        duration: "6:45",
        videoUrl: "https://www.youtube.com/embed/PYoPV3mJ7-g",
        tip: "Collect variable terms on one side first. Watch for special cases: 5 = 5 means Infinite Solutions; 5 = 9 means No Solution."
      },
      {
        id: "1.6",
        title: "1.6 - Absolute Value Equations",
        status: "UPCOMING",
        duration: "7:10",
        videoUrl: "https://www.youtube.com/embed/HSMnyvSx-kQ",
        tip: "Isolate the absolute value bars FIRST, then split into two equations (+ and −). Always check for extraneous solutions!"
      },
      {
        id: "1.7",
        title: "1.7 - Literal Equations",
        status: "UPCOMING",
        duration: "5:50",
        videoUrl: "https://www.youtube.com/embed/Sm_8QmnHOB8",
        tip: "Treat every other variable like an ordinary number—circle the target variable and undo operations around it in reverse PEMDAS order."
      }
    ],
    review: {
      title: "Unit 1 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Always check extraneous solutions on absolute value equations, and remember special cases (No Solution vs. Infinitely Many Solutions)."
    }
  },
  {
    id: "unit2",
    shortTitle: "Unit 2: Linear Inequalities",
    fullTitle: "UNIT 2: SOLVING LINEAR INEQUALITIES",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "PLASMA BARRIER: INEQUALITY LAB",
      desc: "Master 36 linear, compound, and absolute value inequality waves and lock dual-emitter barriers on the number line.",
      preview: "|2x − 1| < 5",
      par: "36 Waves",
      url: "games/unit2-barrier.html"
    },
    lessons: [
      {
        id: "2.1-2.3",
        title: "2.1–2.3 - Solving, Writing, and Graphing Simple Inequalities",
        status: "ACTIVE • TODAY",
        duration: "6:30",
        videoUrl: "",
        tip: "Open circle (○) for < or >; closed circle (●) for ≤ or ≥. Flip the sign whenever you multiply or divide by a negative!"
      },
      {
        id: "2.4",
        title: "2.4 - Solving Multi-Step Inequalities",
        status: "UPCOMING",
        duration: "6:05",
        videoUrl: "https://www.youtube.com/embed/HP5kwl7wGfY",
        tip: "Simplify each side first, isolate the variable, and check whether your final division step involves a negative coefficient."
      },
      {
        id: "2.5",
        title: "2.5 - Compound Inequalities",
        status: "UPCOMING",
        duration: "7:20",
        videoUrl: "https://www.youtube.com/embed/XIsYVM7OOL0",
        tip: "'AND' inequalities graph the overlap between two endpoints; 'OR' inequalities graph outward in opposite directions."
      },
      {
        id: "2.6",
        title: "2.6 - Absolute Value Inequalities",
        status: "UPCOMING",
        duration: "7:45",
        videoUrl: "https://www.youtube.com/embed/IKOcjMtMonc",
        tip: "Isolate the bars first: Less ThAND (<, ≤) creates an AND compound inequality; GreatOR (>, ≥) creates an OR inequality."
      }
    ],
    review: {
      title: "Unit 2 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Double-check every step where you multiplied or divided by a negative number—did you flip the inequality sign?"
    }
  },
  {
    id: "unit3",
    shortTitle: "Unit 3: Graphing Linear Functions",
    fullTitle: "UNIT 3: GRAPHING LINEAR FUNCTIONS",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "TELEMETRY COMMAND: GRAPH & FUNCTION LAB",
      desc: "Scan live sensor graphs, interpret real-world slopes and intercepts, and decode function behavior across 36 EOC-style waves.",
      preview: "f(x) = a|x − h| + k",
      par: "36 Waves",
      url: "games/unit3-telemetry.html"
    },
    lessons: [
      {
        id: "3.1-3.3",
        title: "3.1–3.3 - Functions",
        status: "ACTIVE • TODAY",
        duration: "6:50",
        videoUrl: "",
        tip: "Every input (x) can pair with ONLY ONE output (y). Use the Vertical Line Test on graphs!"
      },
      {
        id: "3.4",
        title: "3.4 - Function Notation",
        status: "UPCOMING",
        duration: "5:30",
        videoUrl: "https://www.youtube.com/embed/yAd4fEEzuqc",
        tip: "f(x) is just a fancy name for y. Finding f(4) means plug in 4 for x; solving f(x) = 4 means set the equation equal to 4."
      },
      {
        id: "3.5",
        title: "3.5 - Graphing Linear Equations in Standard Form",
        status: "UPCOMING",
        duration: "6:10",
        videoUrl: "https://www.youtube.com/embed/yCjtRbAY_A8",
        tip: "Use the Cover-Up Method: set x = 0 to find the y-intercept, and set y = 0 to find the x-intercept."
      },
      {
        id: "3.6",
        title: "3.6 - Graphing Linear Equations in Slope-Intercept Form",
        status: "UPCOMING",
        duration: "6:25",
        videoUrl: "https://www.youtube.com/embed/93B2TbE8apE",
        tip: "Plot b on the y-axis first, then count Rise over Run using m."
      },
      {
        id: "3.7-3.8",
        title: "3.7–3.8 - Transformations and Graphing Absolute Value",
        status: "UPCOMING",
        duration: "7:15",
        videoUrl: "",
        tip: "In f(x) = a|x − h| + k, the vertex is at (h, k)—remember h shifts horizontally in the opposite direction of its sign!"
      }
    ],
    review: {
      title: "Unit 3 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Know how to find x- and y-intercepts from Standard Form and read the vertex (h, k) from absolute value functions."
    }
  },
  {
    id: "unit4",
    shortTitle: "Unit 4: Writing Linear Functions",
    fullTitle: "UNIT 4: WRITING LINEAR FUNCTIONS",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "INTERCEPT: DRONE PURSUIT",
      desc: "Synthesize slope-intercept, point-slope, parallel/perpendicular, sequence, and piecewise equations across 36 radar waves.",
      preview: "y − y₁ = m(x − x₁)",
      par: "36 Waves",
      url: "games/unit4-intercept.html"
    },
    lessons: [
      {
        id: "4.1",
        title: "4.1 - Writing Equations in Slope-Intercept Form",
        status: "UPCOMING",
        duration: "5:55",
        videoUrl: "",
        tip: "Find the slope m first, then plug in one (x, y) point to solve for b."
      },
      {
        id: "4.2",
        title: "4.2 - Writing Equations in Point-Slope Form",
        status: "UPCOMING",
        duration: "6:20",
        videoUrl: "https://www.youtube.com/embed/aese5cV1hBk",
        tip: "Use y − y₁ = m(x − x₁) whenever you are given a slope and any non-intercept point."
      },
      {
        id: "4.4-4.5",
        title: "4.4–4.5 - Scatter Plots and Lines of Fit",
        status: "UPCOMING",
        duration: "6:40",
        videoUrl: "",
        tip: "Draw your line of best fit splitting the data points evenly, then pick two points ON the line (not necessarily data dots) to write its equation."
      },
      {
        id: "4.6",
        title: "4.6 - Arithmetic Sequences",
        status: "UPCOMING",
        duration: "6:00",
        videoUrl: "https://www.youtube.com/embed/Ql7OXivLun0",
        tip: "Common difference d is your slope! Use aₙ = a₁ + (n − 1)d to find any term in the sequence."
      },
      {
        id: "4.7",
        title: "4.7 - Piecewise Functions",
        status: "UPCOMING",
        duration: "7:05",
        videoUrl: "https://www.youtube.com/embed/8MLuixEG09A",
        tip: "Check which domain interval your x-value falls into BEFORE plugging it into a rule."
      }
    ],
    review: {
      title: "Unit 4 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Always check whether the question asks for Slope-Intercept Form (y = mx + b) or Point-Slope Form."
    }
  },
  {
    id: "unit5",
    shortTitle: "Unit 5: Systems of Equations",
    fullTitle: "UNIT 5: SOLVING SYSTEMS OF LINEAR EQUATIONS",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "SYSTEM OVERRIDE: ELIMINATION LAB",
      desc: "Master graphing, substitution, elimination, special systems, and systems of linear inequalities across 36 radar waves.",
      preview: "{ 2x + y = 9 | x − y = 3 }",
      par: "36 Waves",
      url: "games/unit5-override.html"
    },
    lessons: [
      {
        id: "5.1",
        title: "5.1 - Solving Systems by Graphing",
        status: "UPCOMING",
        duration: "5:45",
        videoUrl: "",
        tip: "The solution to a system is the (x, y) intersection point where both lines cross."
      },
      {
        id: "5.2",
        title: "5.2 - Solving Systems by Substitution",
        status: "UPCOMING",
        duration: "6:35",
        videoUrl: "https://www.youtube.com/embed/wTvXnvHTIek",
        tip: "Look for a variable with a coefficient of 1 or -1, isolate it, and substitute into the OTHER equation."
      },
      {
        id: "5.3",
        title: "5.3 - Solving Systems by Elimination",
        status: "UPCOMING",
        duration: "6:50",
        videoUrl: "https://www.youtube.com/embed/k6kWzBwlpls",
        tip: "Multiply one or both equations so a variable has opposite coefficients (like +4y and −4y), then add straight down."
      },
      {
        id: "5.4-5.5",
        title: "5.4–5.5 - Special Systems and Solving Equations by Graphing",
        status: "UPCOMING",
        duration: "6:15",
        videoUrl: "https://www.youtube.com/embed/oLI92yAhHsQ",
        tip: "Parallel lines never intersect (No Solution); overlapping identical lines have Infinitely Many Solutions."
      },
      {
        id: "5.6",
        title: "5.6 - Graphing Linear Inequalities",
        status: "UPCOMING",
        duration: "5:50",
        videoUrl: "https://www.youtube.com/embed/vsTXYvQUXfY",
        tip: "Dashed line for < or >; solid line for ≤ or ≥. Test (0, 0) to know which half-plane to shade!"
      },
      {
        id: "5.7",
        title: "5.7 - Systems of Linear Inequalities",
        status: "UPCOMING",
        duration: "6:20",
        videoUrl: "https://www.youtube.com/embed/_KXmZyvEhX4",
        tip: "The solution set is the double-shaded region where both inequality shadings overlap."
      }
    ],
    review: {
      title: "Unit 5 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Plug your final (x, y) solution back into BOTH original equations to verify it works!"
    }
  },
  {
    id: "unit6",
    shortTitle: "Unit 6: Exponential Functions",
    fullTitle: "UNIT 6: EXPONENTIAL FUNCTIONS AND SEQUENCES",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "GENE SPLICE: EXPONENT & GROWTH LAB",
      desc: "Synthesize exponent laws, exponential growth and decay models, and geometric sequences across 36 bio-lab waves.",
      preview: "f(x) = a(1 + r)ᵗ",
      par: "36 Waves",
      url: "games/unit6-genesplice.html"
    },
    lessons: [
      {
        id: "6.1a",
        title: "6.1a - Product Rule",
        status: "UPCOMING",
        duration: "5:00",
        videoUrl: "",
        tip: "When multiplying powers with the same base, keep the base and ADD the exponents: aᵐ · aⁿ = aᵐ⁺ⁿ."
      },
      {
        id: "6.1b",
        title: "6.1b - Power Rule",
        status: "UPCOMING",
        duration: "5:00",
        videoUrl: "",
        tip: "When raising a power to a power, keep the base and MULTIPLY the exponents: (aᵐ)ⁿ = aᵐⁿ."
      },
      {
        id: "6.1c",
        title: "6.1c - Quotient Rule",
        status: "UPCOMING",
        duration: "5:00",
        videoUrl: "",
        tip: "When dividing powers with the same base, keep the base and SUBTRACT the exponents: aᵐ / aⁿ = aᵐ⁻ⁿ."
      },
      {
        id: "6.1d",
        title: "6.1d - Negative Exponent Rule",
        status: "UPCOMING",
        duration: "5:00",
        videoUrl: "",
        tip: "A negative exponent flips the base across the fraction bar to become positive: a⁻ⁿ = 1 / aⁿ."
      },
      {
        id: "6.2",
        title: "6.2 - Exponential Functions",
        status: "UPCOMING",
        duration: "6:05",
        videoUrl: "https://www.youtube.com/embed/OgMZ1M0XU78",
        tip: "In y = a(b)ˣ, a is your y-intercept (starting value) and b is your constant multiplier."
      },
      {
        id: "6.3",
        title: "6.3 - Exponential Growth and Decay",
        status: "UPCOMING",
        duration: "6:40",
        videoUrl: "",
        tip: "Convert percent rate r to a decimal first: Growth uses (1 + r), Decay uses (1 − r)."
      },
      {
        id: "6.4",
        title: "6.4 - Geometric Sequences",
        status: "UPCOMING",
        duration: "5:55",
        videoUrl: "https://www.youtube.com/embed/LZlgIJf6lUc",
        tip: "Find the common ratio r by dividing any term by the previous term: aₙ = a₁ · rⁿ⁻¹."
      }
    ],
    review: {
      title: "Unit 6 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Zero negative exponents in your final simplified answers, and watch the (n − 1) exponent in geometric sequences!"
    }
  },
  {
    id: "unit7",
    shortTitle: "Unit 7: Polynomials & Factoring",
    fullTitle: "UNIT 7: POLYNOMIAL EQUATIONS AND FACTORING",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "VAULT CRACKER: AREA MODEL FACTOR LOCK",
      desc: "Expand binomial area boxes, reverse-factor 2×2 area models, and solve quadratic equations across 36 vault waves.",
      preview: "x² − 5x − 24 = 0",
      par: "36 Waves",
      url: "games/unit7-vaultcracker.html"
    },
    lessons: [
      {
        id: "7.1",
        title: "7.1 - Adding and Subtracting Polynomials",
        status: "UPCOMING",
        duration: "5:25",
        videoUrl: "",
        tip: "Distribute the negative sign to EVERY term in the second polynomial when subtracting, then combine like terms."
      },
      {
        id: "7.2",
        title: "7.2 - Multiplying Polynomials: Area Method",
        status: "UPCOMING",
        duration: "6:30",
        videoUrl: "",
        tip: "Set up the Box (Area Model) so every term along the top multiplies every term along the side, then combine like terms on the diagonals."
      },
      {
        id: "7.4",
        title: "7.4 - Zero Product Property",
        status: "UPCOMING",
        duration: "5:35",
        videoUrl: "",
        tip: "If A · B = 0, set each factor equal to zero separately and solve for x."
      },
      {
        id: "7.5",
        title: "7.5 - Factoring when A = 1",
        status: "UPCOMING",
        duration: "6:20",
        videoUrl: "",
        tip: "Find two numbers that MULTIPLY to c and ADD to b."
      },
      {
        id: "7.6",
        title: "7.6 - Factoring when A > 1",
        status: "UPCOMING",
        duration: "7:25",
        videoUrl: "",
        tip: "Always check for a GCF first! Then find two numbers that multiply to a · c and add to b."
      },
      {
        id: "7.8",
        title: "7.8 - Factoring by Grouping",
        status: "UPCOMING",
        duration: "6:45",
        videoUrl: "",
        tip: "Group the four terms into two pairs, factor out the GCF from each pair, and factor out the matching binomial."
      }
    ],
    review: {
      title: "Unit 7 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Always check for a GCF first, and FOIL/multiply your factors back together to verify your factoring!"
    }
  },
  {
    id: "unit8",
    shortTitle: "Unit 8: Graphing Quadratics",
    fullTitle: "UNIT 8: GRAPHING QUADRATIC FUNCTIONS",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "ORBITAL LAUNCH: PARABOLA OPS",
      desc: "Master vertex, standard, and intercept forms, axis of symmetry, and domain & range across 36 orbital waves.",
      preview: "f(x) = a(x − h)² + k",
      par: "36 Waves",
      url: "games/unit8-orbital.html"
    },
    lessons: [
      {
        id: "8.1-8.3",
        title: "8.1–8.3 - Graphing f(x) = ax² + bx + c",
        status: "ACTIVE • TODAY",
        duration: "6:50",
        videoUrl: "",
        tip: "Find the axis of symmetry first with x = −b / (2a), then plug x back in to get the vertex!"
      },
      {
        id: "8.4",
        title: "8.4 - Graphing in Vertex Form",
        status: "UPCOMING",
        duration: "5:55",
        videoUrl: "https://www.youtube.com/embed/XtkS4_qKxgQ",
        tip: "In f(x) = a(x − h)² + k, watch the sign inside the parentheses: (x − h) shifts right by h, (x + h) shifts left!"
      },
      {
        id: "8.5",
        title: "8.5 - Using Intercept Form",
        status: "UPCOMING",
        duration: "6:10",
        videoUrl: "",
        tip: "In f(x) = a(x − p)(x − q), the x-intercepts are p and q, and the vertex sits halfway between them at x = (p + q)/2."
      },
      {
        id: "8.6",
        title: "8.6 - Comparing Linear, Exponential, and Quadratic Functions",
        status: "UPCOMING",
        duration: "5:40",
        videoUrl: "",
        tip: "Check table differences: constant 1st differences = Linear, constant ratio = Exponential, constant 2nd differences = Quadratic."
      }
    ],
    review: {
      title: "Unit 8 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Know how to find the vertex from all three forms: Standard (-b/2a), Vertex (h, k), and Intercept ((p+q)/2)."
    }
  },
  {
    id: "unit9",
    shortTitle: "Unit 9: Solving Quadratics",
    fullTitle: "UNIT 9: SOLVING QUADRATIC EQUATIONS",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "ROOT SCANNER: QUADRATIC PROTOCOL",
      desc: "Master radical simplification, square roots, completing the square, the Quadratic Formula, and discriminants across 36 scanner waves.",
      preview: "x = (-b ± √(b² − 4ac)) / 2a",
      par: "36 Waves",
      url: "games/unit9-rootscanner.html"
    },
    lessons: [
      {
        id: "9.1",
        title: "9.1 - Simplifying Radicals",
        status: "ACTIVE • TODAY",
        duration: "5:30",
        videoUrl: "",
        tip: "Pull out the largest perfect square factor (4, 9, 16, 25, 36...) when simplifying square roots."
      },
      {
        id: "9.2",
        title: "9.2 - Solving by Graphing",
        status: "UPCOMING",
        duration: "6:15",
        videoUrl: "",
        tip: "Set the quadratic equation equal to 0 first, then find the x-intercepts (zeros/roots) where the parabola crosses the x-axis."
      },
      {
        id: "9.3",
        title: "9.3 - Solving by Square Roots",
        status: "UPCOMING",
        duration: "5:45",
        videoUrl: "",
        tip: "Whenever you take the square root of both sides to solve for x², include BOTH ± solutions!"
      },
      {
        id: "9.4",
        title: "9.4 - Quadratic Formula",
        status: "UPCOMING",
        duration: "7:30",
        videoUrl: "",
        tip: "Set the equation equal to 0 first! Check the discriminant (b² − 4ac) to see if there are 2, 1, or 0 real solutions."
      },
      {
        id: "9.5",
        title: "9.5 - Quadratic Inequalities",
        status: "UPCOMING",
        duration: "6:15",
        videoUrl: "",
        tip: "Graph the boundary parabola (dashed vs. solid) and test (0, 0) to shade inside or outside the curve."
      }
    ],
    review: {
      title: "Unit 9 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Always write the equation in standard form ax² + bx + c = 0 before identifying a, b, and c for the Quadratic Formula."
    }
  },
  {
    id: "unit10",
    shortTitle: "Unit 10: Data Analysis",
    fullTitle: "UNIT 10: DATA ANALYSIS AND DISPLAYS",
    status: "ACTIVE PLAYBOOK",
    locked: false,
    sim: {
      title: "DATA PULSE: STATISTICS PROTOCOL",
      desc: "Master mean, median, mode, stem-and-leaf plots, histograms, box-and-whisker plots, and distribution skewness across 16 quick waves.",
      preview: "Mean • Median • Mode • Box Plots",
      par: "16 Waves",
      url: "games/unit10-datapulse.html"
    },
    lessons: [
      {
        id: "10.1",
        title: "10.1 - Measures of Center and Variation",
        status: "ACTIVE • TODAY",
        duration: "5:50",
        videoUrl: "",
        tip: "Always order the data from least to greatest before finding the median and quartiles!"
      },
      {
        id: "10.2",
        title: "10.2 - Box and Whisker Plots",
        status: "UPCOMING",
        duration: "6:05",
        videoUrl: "",
        tip: "Every section of a box-and-whisker plot holds 25% of the data, no matter how wide or narrow it looks."
      },
      {
        id: "10.3",
        title: "10.3 - Shapes of Distributions",
        status: "UPCOMING",
        duration: "5:45",
        videoUrl: "",
        tip: "Symmetric data → use Mean & Standard Deviation; Skewed data → use Median & IQR."
      },
      {
        id: "10.4",
        title: "10.4 - Stem and Leaf Plots and Histograms / Choosing a Data Display",
        status: "UPCOMING",
        duration: "6:15",
        videoUrl: "",
        tip: "Always include a Key on stem-and-leaf plots, and make sure histogram bars touch with equal interval widths."
      }
    ],
    review: {
      title: "Unit 10 Test Review & Study Guide",
      status: "EXAM PREP",
      videoUrl: "",
      tip: "Test Day Checklist: Remember that outliers pull the Mean toward the tail, while the Median & IQR stay resistant!"
    }
  }
];































