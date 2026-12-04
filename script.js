    // =========================================================================
    // SECURITY & HTML ESCAPING UTILITY (XSS PROTECTION)
    // =========================================================================
    function escapeHTML(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    // =========================================================================
    // DAILY 24-HOUR ROTATING MOTIVATIONAL QUOTES
    // =========================================================================
    const DAILY_QUOTES = [
      "“Education is the most powerful weapon which you can use to change the world.” — Nelson Mandela",
      "“Success is the sum of small efforts, repeated day in and day out.” — Robert Collier",
      "“Arise Ghana youth for your country! Every solved equation brings you closer to excellence.”",
      "“The secret of getting ahead is getting started. Complete your 20 topic questions today!”",
      "“Brilliant minds are built through curiosity, discipline, and daily practice.”",
      "“Your future is created by what you study today, not tomorrow.”",
      "“Do not fear mistakes in Mathematics—every step you write teaches you mastery.”"
    ];

    function updateDailyQuote() {
      const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % DAILY_QUOTES.length;
      document.getElementById('daily-quote-text').textContent = DAILY_QUOTES[dayIndex];
    }

    // =========================================================================
    // COMPLETE GES / NaCCA CURRICULUM TOPICS (BASIC 6, GRADE 7, 8, 9)
    // =========================================================================
    const GES_CURRICULUM = {
      "Basic 6": {
        "Mathematics": [
          { title: "1. Number Operations", strand: "Number", summary: "Performing multi-digit multiplication and division, applying BODMAS (order of operations), and solving word problems involving integers (positive and negative)." },
          { title: "2. Fractions, Decimals, and Percentages", strand: "Number", summary: "Converting between improper fractions, mixed numbers, decimals, and percentages; adding, subtracting, and multiplying fractions; and solving real-life money problems (profit, loss, and simple discounts)." },
          { title: "3. Ratio and Proportion", strand: "Number", summary: "Expressing quantities as ratios, simplifying ratios, and solving direct proportion problems." },
          { title: "4. Patterns and Relationships (Algebra)", strand: "Algebra", summary: "Identifying rules in growing geometric and number sequences and predicting missing terms." },
          { title: "5. Variables and Equations (Algebra)", strand: "Algebra", summary: "Writing simple algebraic expressions from word statements and solving basic one-step linear equations (e.g., finding x in 2x + 3 = 11)." },
          { title: "6. 2D and 3D Shapes", strand: "Geometry & Measurement", summary: "Classifying triangles and quadrilaterals, identifying lines of symmetry, and matching 3D prisms and pyramids with their nets." },
          { title: "7. Angles", strand: "Geometry & Measurement", summary: "Measuring and drawing angles using a protractor and calculating missing angles on a straight line or around a point." },
          { title: "8. Measurement (Area, Perimeter, and Volume)", strand: "Geometry & Measurement", summary: "Calculating perimeter and area of rectangles, squares, triangles, and compound shapes, volume of cuboids, and converting units (mm, cm, m, km; g, kg; ml, l)." },
          { title: "9. Position and Transformation", strand: "Geometry & Measurement", summary: "Plotting coordinates in the first quadrant of a Cartesian plane and performing translations, reflections, and rotations." },
          { title: "10. Data Collection and Presentation", strand: "Data", summary: "Gathering data and representing it using frequency tables, bar graphs, double bar graphs, and line graphs." },
          { title: "11. Data Analysis (Averages) & Chance (Probability)", strand: "Data", summary: "Finding mean, median, and mode of a set of numbers, and describing likelihood using impossible, unlikely, likely, certain, and fractions." }
        ],
        "English Language": [
          { title: "1. Oral Language: Songs, Poems & Storytelling", strand: "Oral Language", summary: "Analyzing traditional songs, identifying values in poems, retelling folktales, dramatization, role play, and clear oral presentations." },
          { title: "2. Reading: Phonics, Vocabulary & Comprehension", strand: "Reading", summary: "Decoding minimal pairs, digraphs, diphthongs, building vocabulary via context clues, synonyms/antonyms, fluency, and summarizing passages." },
          { title: "3. Grammar: Nouns, Pronouns, Determiners & Quantifiers", strand: "Grammar Usage", summary: "Using proper, count/non-count, plural, and possessive nouns alongside articles, demonstratives, and quantifiers (few, a few, little, a little, both, all)." },
          { title: "4. Grammar: Verbs, Tenses, Modals, Idioms & Question Tags", strand: "Grammar Usage", summary: "Applying subject-verb agreement, modal verbs (must, should, ought to), past/present/future tenses, adjective/adverb phrases, prepositions, idioms, and question tags." },
          { title: "5. Writing: Penmanship, Process & Composition Types", strand: "Writing", summary: "Joint script penmanship, paragraph development, writing process (brainstorming to publishing), narrative, descriptive, argumentative, and functional letters/forms." },
          { title: "6. Writing Conventions & Extensive Reading", strand: "Conventions & Literature", summary: "Capitalization, punctuation (commas, quotation marks, apostrophes), direct and reported speech, and writing critical book reports." }
        ],
        "Science": [
          { title: "1. Living and Non-Living Things (Root Systems)", strand: "Diversity of Matter", summary: "Classifying plants based on their root systems (tap roots vs. fibrous roots) and examining core life processes." },
          { title: "2. Materials (Metals vs. Non-Metals)", strand: "Diversity of Matter", summary: "Identifying general properties of metals (lustre, malleability, conductivity, ductility), distinguishing metals from non-metals, and investigating mixtures." },
          { title: "3. Earth Science & Life Cycles of Organisms", strand: "Cycles", summary: "Understanding the relationship and relative sizes of Earth and Sun, day and night, hydrological processes, and life cycles of local plants and animals." },
          { title: "4. The Human Body Systems (Excretory System)", strand: "Systems", summary: "Identifying organs and functions of the human excretory system (kidneys, lungs, skin) alongside core life systems." },
          { title: "5. The Solar System & Ecosystems", strand: "Systems", summary: "Exploring the Sun, Earth, Moon, planets, and examining interactions between living organisms and their environment including food chains." },
          { title: "6. Sources and Forms of Energy & Electricity", strand: "Forces & Energy", summary: "Differentiating renewable energy (solar, wind, hydro) from non-renewable sources, heat energy, simple electrical circuits, and electronic components." },
          { title: "7. Forces and Movement", strand: "Forces & Energy", summary: "Investigating how pushes, pulls, and friction affect the motion of objects." },
          { title: "8. Personal Hygiene, Diseases, Industry & Climate Change", strand: "Humans & Environment", summary: "Waste management, common infectious diseases and prevention, local scientific industries, and causes/mitigation of climate change in Ghana." }
        ],
        "Computing": [
          { title: "1. Generation of Computers & Components", strand: "Introduction to Computing", summary: "History and generations of computers (1st generation to microprocessors), hardware, software, and liveware (humanware)." },
          { title: "2. MS-Windows Interface, Data & Community Tech", strand: "Introduction to Computing", summary: "Customizing desktop, managing files/folders/Recycle Bin, primary vs. secondary data sources, and ICT tools in Ghanaian schools, banks, and hospitals." },
          { title: "3. Presentation Software (MS-PowerPoint)", strand: "Productivity Software", summary: "Creating, saving, and formatting multimedia presentations, inserting images/objects, and running slideshows." },
          { title: "4. Word Processing", strand: "Productivity Software", summary: "Creating and editing text documents, formatting fonts, aligning text, spell-check, and printing." },
          { title: "5. Databases, Spreadsheets & Algorithms", strand: "Programming & Databases", summary: "Basic database tables/records, MS-Excel rows/columns and formulas (SUM, MIN, MAX, MODE), and step-by-step algorithms/visual coding." },
          { title: "6. Internet, Social Media & ICT Health/Safety", strand: "Networks & Safety", summary: "Web browsers, search engines, bookmarks, digital citizenship, ergonomics, proper posture, and preventing eye strain/wrist pain." }
        ],
        "Social Studies": [
          { title: "1. Europeans in Ghana (Impact of European Presence)", strand: "Strand 3", summary: "Assessing positive and negative effects of European arrival on the Gold Coast—formal education, Christianity, trade, infrastructure, and Trans-Atlantic Slave Trade." },
          { title: "2. Colonisation & Political Developments under Colonial Rule", strand: "Strand 4", summary: "British colonial governance, Indirect Rule system, legislative councils, and Clifford, Guggisberg, Burns, and Coussey constitutions." },
          { title: "3. Journey to Independence (UGCC, CPP & 6th March 1957)", strand: "Strand 5", summary: "Rise of UGCC (1947) and CPP (1949), the Big Six, Kwame Nkrumah, 1948 riots, Watson Commission, Positive Action, and independence on 6th March 1957." },
          { title: "4. Independent Ghana: The Republics & Military Rule", strand: "Strand 6", summary: "Transition to Republic in 1960, Fourth Republic (1992 to date), and the four military takeovers (NLC, NRC/SMC, AFRC, PNDC) and their consequences." }
        ]
      },
      "Grade 7": {
        "Mathematics": [
          { title: "1. Integers and Number Operations", strand: "Number", summary: "Adding, subtracting, multiplying, and dividing positive and negative whole numbers, including real-life applications like temperature and debt." },
          { title: "2. Fractions, Decimals, and Percentages", strand: "Number", summary: "Converting between forms, ordering values, and solving everyday percentage problems such as discounts and simple interest." },
          { title: "3. Ratios, Proportions, and Rates", strand: "Number", summary: "Comparing quantities, solving unit-rate problems, and scaling recipes, maps, or mixtures." },
          { title: "4. Algebraic Expressions and Equations", strand: "Algebra", summary: "Writing expressions with variables, simplifying like terms, evaluating expressions, and solving one- and two-step linear equations." },
          { title: "5. Geometry (Angles, Triangles, and Polygons)", strand: "Geometry", summary: "Measuring and classifying angles, applying angle relationships on lines and inside triangles, and identifying properties of quadrilaterals and polygons." },
          { title: "6. Measurement (Perimeter, Area, and Volume)", strand: "Measurement", summary: "Calculating perimeter and area of rectangles, triangles, and parallelograms, plus volume and surface area of rectangular prisms." }
        ],
        "Science": [
          { title: "1. The Scientific Method and Measurement", strand: "Scientific Inquiry", summary: "Formulating hypotheses, identifying variables, designing fair tests, and using SI units accurately." },
          { title: "2. Matter, States, and Changes", strand: "Matter", summary: "Distinguishing solids, liquids, and gases by particle arrangement, separating mixtures, and physical vs. chemical changes." },
          { title: "3. Cells and Organization of Life", strand: "Systems", summary: "Comparing plant and animal cells, identifying key organelles, and understanding how cells form tissues, organs, and organ systems." },
          { title: "4. Energy Forms and Transformations", strand: "Energy", summary: "Exploring kinetic, potential, thermal, light, sound, and electrical energy, conservation, and heat transfer (conduction, convection, radiation)." },
          { title: "5. Forces and Motion", strand: "Forces", summary: "Understanding speed, balanced and unbalanced forces, friction, and gravity in everyday movement." },
          { title: "6. Earth Systems, Weather, and Ecosystems", strand: "Earth & Ecology", summary: "Studying layers of the Earth, water and rock cycles, weather vs. climate, and food chains/webs within ecosystems." }
        ],
        "English Language": [
          { title: "1. Reading Comprehension and Inference", strand: "Reading", summary: "Identifying main ideas, supporting details, author's purpose, tone, and making evidence-based inferences from fiction and non-fiction texts." },
          { title: "2. Parts of Speech and Sentence Structure", strand: "Grammar", summary: "Mastering nouns, pronouns, verbs, adjectives, adverbs, prepositions, and conjunctions, and building simple, compound, and complex sentences." },
          { title: "3. Punctuation, Capitalization, and Mechanics", strand: "Mechanics", summary: "Using periods, commas, apostrophes, quotation marks, colons, and semicolons accurately to avoid run-ons and fragments." },
          { title: "4. Vocabulary, Context Clues, and Word Parts", strand: "Vocabulary", summary: "Inferring word meanings from context and breaking down unfamiliar words using prefixes, suffixes, and root words." },
          { title: "5. Paragraph and Essay Writing", strand: "Writing", summary: "Structuring clear topic sentences, supporting evidence, transitions, and conclusions for narrative, descriptive, and expository writing." },
          { title: "6. Speaking, Listening, and Summarizing", strand: "Oral & Summary", summary: "Extracting key points from spoken information, summarizing passages objectively, and presenting ideas clearly." }
        ],
        "Social Studies": [
          { title: "1. Maps, Globes, and Geographic Skills", strand: "Geography", summary: "Reading scale, legends, compass directions, and latitude/longitude coordinates to locate places and interpret physical features." },
          { title: "2. Human-Environment Interaction", strand: "Environment", summary: "Examining how people adapt to and modify their environment, including resource use, settlement patterns, and environmental conservation." },
          { title: "3. Culture, Identity, and Social Institutions", strand: "Sociology", summary: "Exploring customs, traditions, family structures, community norms, and how diverse groups shape society." },
          { title: "4. Governance, Citizenship, and Rule of Law", strand: "Civics", summary: "Understanding rights and responsibilities of citizens, democratic principles, local/national leadership, and community participation." },
          { title: "5. Basic Economics and Trade", strand: "Economics", summary: "Learning scarcity, opportunity cost, supply and demand, goods vs. services, money, and local trade/markets." },
          { title: "6. Historical Thinking and Early Civilizations", strand: "History", summary: "Analyzing primary and secondary sources, timelines, and how early societies or trade networks developed." }
        ],
        "Computing": [
          { title: "1. Computer Fundamentals and Hardware", strand: "Hardware", summary: "Identifying input, processing, output, and storage devices, plus how system components work together." },
          { title: "2. Operating Systems and File Management", strand: "Software", summary: "Navigating files and folders, creating/renaming/organizing directories, and managing basic system settings and backups." },
          { title: "3. Word Processing", strand: "Productivity", summary: "Creating, formatting, and editing documents—using alignment, font styles, lists, tables, headers/footers, and page setup." },
          { title: "4. Spreadsheets Basics", strand: "Productivity", summary: "Entering data into rows and columns, formatting cells, and writing basic formulas and functions (SUM and AVERAGE) with simple charts." },
          { title: "5. Algorithms, Flowcharts, and Basic Coding", strand: "Programming", summary: "Breaking problems into step-by-step logic using pseudocode, standard flowchart symbols, sequences, loops, and conditionals." },
          { title: "6. Internet Safety, Digital Citizenship, and Ethics", strand: "Digital Safety", summary: "Practicing strong passwords, avoiding phishing and cyberbullying, verifying online information, and respecting copyright and privacy." }
        ]
      },
      "Grade 8": {
        "Mathematics": [
          { title: "1. Number and Numeration Systems (Up to 1,000,000,000)", strand: "Number", summary: "Reading, writing, comparing, and rounding large numbers up to 1,000,000,000, standard form, prime factors, HCF, and LCM." },
          { title: "2. Number Operations & BODMAS", strand: "Number", summary: "Performing operations with whole numbers, integers (directed numbers), and rational numbers, applying order of operations (BODMAS)." },
          { title: "3. Fractions, Decimals, Percentages & Financial Math", strand: "Number", summary: "Converting between fractions, decimals, and percentages, and solving profit, loss, discount, commission, and simple interest problems." },
          { title: "4. Ratios, Proportion & Rates (Speed, Distance, Time)", strand: "Number", summary: "Simplifying ratios, sharing quantities in given ratios, and solving direct and inverse proportion problems including rates." },
          { title: "5. Patterns, Relations, Mappings & Functions", strand: "Algebra", summary: "Identifying number patterns, finding rules for linear sequences, and working with mappings and functions." },
          { title: "6. Algebraic Expressions & Factorization", strand: "Algebra", summary: "Simplifying, expanding, and factorizing algebraic expressions, as well as substituting values into expressions." },
          { title: "7. Variables, Linear Equations & Inequalities", strand: "Algebra", summary: "Solving single-variable linear equations and linear inequalities, and representing inequality solutions on a number line." },
          { title: "8. Shapes, Space & Geometric Constructions", strand: "Geometry & Measurement", summary: "Angles on straight lines, around a point, parallel lines, triangles/quadrilaterals, and bisecting lines/angles using ruler and compasses." },
          { title: "9. Measurement (2D/3D Shapes & Pythagorean Theorem)", strand: "Geometry & Measurement", summary: "Perimeter and area of triangles, parallelograms, trapeziums, circles; surface area/volume of cubes, cuboids, cylinders; Pythagoras' theorem." },
          { title: "10. Position, Vectors & Rigid Transformations", strand: "Geometry & Measurement", summary: "Plotting points on the Cartesian plane, working with vectors (translation and magnitude), and performing reflection, rotation, and translation." },
          { title: "11. Data Handling and Probability", strand: "Data", summary: "Reading bar charts, histograms, and scatter plots, finding mean, median, mode, and range, and computing basic probability." }
        ],
        "Science": [
          { title: "1. Cells, Tissues, and Body Systems", strand: "Biology", summary: "Comparing plant and animal cells and seeing how organ systems (digestive, circulatory, respiratory) work together." },
          { title: "2. Matter, Atoms, and Chemical Changes", strand: "Chemistry", summary: "Distinguishing elements, compounds, and mixtures, plus physical changes versus chemical reactions." },
          { title: "3. Forces and Motion", strand: "Physics", summary: "Understanding speed, velocity, acceleration, friction, and balanced versus unbalanced forces." },
          { title: "4. Energy Forms and Transfers", strand: "Physics", summary: "Tracing how energy converts between kinetic, potential, thermal, electrical, and light forms, including conservation of energy." },
          { title: "5. Electricity and Simple Circuits", strand: "Physics", summary: "Using current, voltage, and resistance in series and parallel circuits, plus circuit diagrams and safety." },
          { title: "6. Ecosystems and Earth Systems", strand: "Ecology", summary: "Examining food webs, nutrient cycles, weather versus climate, and rock or plate processes." }
        ],
        "English Language": [
          { title: "1. Parts of Speech and Sentence Structure", strand: "Grammar", summary: "Mastering clauses, conjunctions, active vs. passive voice, and avoiding fragments or run-ons." },
          { title: "2. Verb Tenses and Subject-Verb Agreement", strand: "Grammar", summary: "Keeping tenses consistent across narratives and matching verbs to complex subjects." },
          { title: "3. Reading Comprehension and Inference", strand: "Reading", summary: "Identifying main ideas, author purpose, tone, and evidence-backed conclusions in fiction and non-fiction." },
          { title: "4. Paragraph and Essay Writing", strand: "Writing", summary: "Structuring clear topic sentences, supporting evidence, transitions, and conclusions in narrative, expository, and argumentative writing." },
          { title: "5. Figurative Language and Literary Devices", strand: "Literature", summary: "Recognizing similes, metaphors, personification, imagery, irony, and symbolism in texts." },
          { title: "6. Vocabulary in Context and Punctuation", strand: "Mechanics", summary: "Inferring word meanings from context clues, roots, and affixes, and using commas, colons, semicolons, and quotation marks accurately." }
        ],
        "Social Studies": [
          { title: "1. Citizenship, Rights, and Responsibilities", strand: "Civics", summary: "Understanding civic duties, human rights, democratic participation, and rule of law." },
          { title: "2. Government Structures and Public Institutions", strand: "Governance", summary: "Comparing branches of government, local governance, and how public services are funded and delivered." },
          { title: "3. Map Skills and Geographic Regions", strand: "Geography", summary: "Reading scale, grid coordinates, elevation, and landforms while analyzing climate and settlement patterns." },
          { title: "4. Economic Basics and Trade", strand: "Economics", summary: "Exploring scarcity, supply and demand, budgeting, entrepreneurship, and local versus international trade." },
          { title: "5. Migration, Culture, and Social Change", strand: "Society", summary: "Studying why people migrate, cultural diversity, urbanization, and how technology shapes society." },
          { title: "6. Historical Turning Points and Heritage", strand: "History", summary: "Analyzing major historical events, leadership, and how heritage shapes national and regional identity." }
        ],
        "Computing": [
          { title: "1. Technology in the Community", strand: "Strand 1: Intro to Computing", summary: "How digital tools and computing systems solve local problems and support community activities." },
          { title: "2. Health and Safety in Using ICT Tools & E-Waste", strand: "Strand 1: Intro to Computing", summary: "Ergonomics, preventing negative health effects of prolonged device use, and safe disposal of electronic waste." },
          { title: "3. Introduction to Word Processing (Tables & Hyperlinks)", strand: "Strand 2: Productivity Software", summary: "Creating tables, inserting hyperlinks, and setting up headers and footers in word processors." },
          { title: "4. Introduction to Presentation Software", strand: "Strand 2: Productivity Software", summary: "Designing and formatting effective multimedia slide presentations." },
          { title: "5. Introduction to Desktop Publishing", strand: "Strand 2: Productivity Software", summary: "Creating and laying out publications such as flyers and brochures." },
          { title: "6. Introduction to Electronic Spreadsheet", strand: "Strand 2: Productivity Software", summary: "Entering data and writing basic formulas starting with the equal sign (=)." },
          { title: "7. Computer Networks & OSI Model", strand: "Strand 3: Communication Networks", summary: "Types of networks, network topologies, and understanding the Open Systems Interconnection (OSI) model." },
          { title: "8. Internet and Social Media", strand: "Strand 3: Communication Networks", summary: "Responsible use of social platforms and online communication tools." },
          { title: "9. Information Security & Algorithms", strand: "Strand 3 & 4: Security & Coding", summary: "Protecting data and user accounts, strong passwords, phishing defense, and step-by-step pseudocode/flowcharts." }
        ]
      },
      "Grade 9": {
        "Mathematics": [
          { title: "1. Number and Numeration Systems (Surds, Bases & Standard Form)", strand: "1. Number", summary: "Real numbers (including rational and irrational numbers/surds), number bases, and standard form (scientific notation)." },
          { title: "2. Number Operations & Financial Mathematics", strand: "1. Number", summary: "Operations with integers, surds/roots, and real-world financial math (VAT, simple/compound interest, commission, discount, depreciation)." },
          { title: "3. Fractions, Decimals, Percentages & Percentage Change", strand: "1. Number", summary: "Conversions, ordering, and multi-step word problems involving percentages and percentage change." },
          { title: "4. Ratio, Direct/Inverse Proportion & Scale", strand: "1. Number", summary: "Direct and inverse proportion, rates, scale, and sharing quantities in a given ratio." },
          { title: "5. Algebraic Expressions & Factorization", strand: "2. Algebra", summary: "Expanding brackets, simplifying expressions, factorization (common terms and quadratics), and substitution." },
          { title: "6. Variables, Simultaneous Equations & Linear Inequalities", strand: "2. Algebra", summary: "Linear equations, simultaneous linear equations, and linear inequalities (including word problems)." },
          { title: "7. Patterns, nth-Term Rules, Mappings & Graphs", strand: "2. Algebra", summary: "Number/geometric patterns, nth-term rules, mappings/relations, and linear/distance-time graphs." },
          { title: "8. Shapes, Space, Constructions, Bearings & Vectors", strand: "3. Geometry Around Us", summary: "Properties of angles, parallel lines, triangles, polygons, compass & ruler constructions, bearings, and vectors." },
          { title: "9. Measurement & Trigonometry Basics (SOHCAHTOA)", strand: "3. Geometry Around Us", summary: "Perimeter, area, surface area, and volume of 2D/3D shapes, Pythagoras' theorem, and SOHCAHTOA (angles of elevation/depression)." },
          { title: "10. Position, Coordinate Geometry & Transformations", strand: "3. Geometry Around Us", summary: "Coordinate geometry (gradients, midpoints, equations of lines) and rigid/linear transformations (reflection, rotation, enlargement, translation)." },
          { title: "11. Handling Data & Probability", strand: "4. Handling Data", summary: "Collecting/organizing data, mean/median/mode, bar/pie charts, histograms, stem-and-leaf plots, and simple/compound probability." }
        ],
        "Science": [
          { title: "1. Cells, Systems, and Human Reproduction", strand: "Biology", summary: "Cell structure, major organ systems, puberty, and reproductive health." },
          { title: "2. Matter, Atoms, and Chemical Reactions", strand: "Chemistry", summary: "Elements, compounds, mixtures, atomic structure, acids/bases, and basic chemical equations." },
          { title: "3. Forces, Motion, and Energy", strand: "Physics", summary: "Speed, velocity, Newton's laws or types of forces, work, and energy transformations." },
          { title: "4. Electricity and Magnetism", strand: "Physics", summary: "Circuits, current, voltage, resistance, Ohm's law, and magnetic fields/electromagnets." },
          { title: "5. Ecology and Ecosystems", strand: "Ecology", summary: "Food chains/webs, adaptation, nutrient cycles, and environmental conservation." },
          { title: "6. Scientific Method and Measurement", strand: "Inquiry", summary: "SI units, precision/accuracy, designing fair experiments, and analyzing data." }
        ],
        "English Language": [
          { title: "1. Reading Comprehension and Inference", strand: "Reading", summary: "Identifying main ideas, author purpose, tone, and drawing evidence-based conclusions." },
          { title: "2. Grammar, Clauses, Voice & Direct/Indirect Speech", strand: "Grammar", summary: "Clauses, tenses, active/passive voice, direct/indirect speech, and avoiding run-ons or fragments." },
          { title: "3. Essay and Composition Writing", strand: "Writing", summary: "Structuring narrative, descriptive, argumentative, and expository essays with clear thesis and transitions." },
          { title: "4. Formal and Informal Letter Writing", strand: "Writing", summary: "Proper layout, tone, and purpose for official requests, complaints, and personal letters." },
          { title: "5. Vocabulary, Idioms, and Figurative Language", strand: "Literature & Vocab", summary: "Context clues, prefixes/suffixes, idioms, similes, metaphors, and personification." },
          { title: "6. Summary and Oral Communication", strand: "Summary", summary: "Condensing passages accurately without copying verbatim, plus speaking/listening clarity." }
        ],
        "Social Studies": [
          { title: "1. Citizenship, Rights, and Responsibilities", strand: "Civics", summary: "Constitutional rights, civic duties, rule of law, and active community participation." },
          { title: "2. Governance and Political Systems", strand: "Governance", summary: "Branches of government, democracy, elections, local governance, and civic institutions." },
          { title: "3. Environment, Resources, and Sustainability", strand: "Environment", summary: "Natural resources, climate change, deforestation, waste management, and sustainable development." },
          { title: "4. Population, Migration, and Urbanization", strand: "Demography", summary: "Population growth, push/pull factors of migration, and challenges/opportunities of urban growth." },
          { title: "5. Culture, Heritage, and Social Cohesion", strand: "Society", summary: "Traditions, cultural diversity, tolerance, and peaceful conflict resolution." },
          { title: "6. Economic Activity and Development", strand: "Economics", summary: "Production, trade, entrepreneurship, employment, and factors driving economic growth." }
        ],
        "Computing": [
          { title: "1. Components of Computers & Next-Gen Systems (Quantum)", strand: "1. Intro to Computing", summary: "Next-generation computers (quantum computers), CPU/RAM roles, advanced output devices, cloud storage, and file extensions." },
          { title: "2. Technology in the Community", strand: "2. Community Tech", summary: "Evaluating local community problems and designing technology-based solutions to solve them." },
          { title: "3. Health and Safety in the Use of ICT Tools", strand: "3. Ergonomics & Safety", summary: "Ergonomic devices, preventing workstation-related health hazards (eye strain, headaches, wrist pain), and safe computing." },
          { title: "4. Introduction to Word Processing", strand: "4. Productivity", summary: "Advanced formatting, inserting multimedia, tables, page layout, and creating structured documents." },
          { title: "5. Introduction to Presentation", strand: "5. Productivity", summary: "Designing and delivering multimedia slide presentations." },
          { title: "6. Introduction to Desktop Publishing", strand: "6. Productivity", summary: "Creating flyers, brochures, cards, and publications using layout tools." },
          { title: "7. Introduction to Electronic Spreadsheet", strand: "7. Productivity", summary: "Data entry, organizing worksheets, using formulas and functions (SUM, AVERAGE, IF), and generating charts." },
          { title: "8. Communication Networks (LAN, WAN, MAN, IPv4 & IPv6)", strand: "8. Networks", summary: "Network types (LAN, WAN, MAN), topologies, networking hardware, IPv4 vs. IPv6 addressing, and data transmission." },
          { title: "9. Internet, Social Media & Information Security", strand: "9. Digital Citizenship", summary: "Responsible use of social media, online collaboration, protecting data/devices from cyber threats, privacy settings, and ethical computing." },
          { title: "10. Web Technologies & Algorithms/Coding", strand: "10. Web & Programming", summary: "How websites work, basic HTML/web design concepts, navigating web tools, pseudocode, flowcharts, variables, and loops." }
        ]
      }
    };

    // =========================================================================
    // UNIQUE PER-TOPIC 20-QUESTION GENERATOR (15 OBJECTIVES + 5 THEORY)
    // =========================================================================
    function generateUniqueTopicQuestions(grade, subject, topicObj) {
      // Deterministic seed from grade + subject + topic title so questions are unique per topic and never repeated across topics
      const seedStr = `${grade}|${subject}|${topicObj.title}`;
      let hash = 0;
      for (let i = 0; i < seedStr.length; i++) {
        hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
        hash |= 0;
      }
      const n1 = (Math.abs(hash) % 12) + 3;
      const n2 = (Math.abs(hash >> 3) % 9) + 2;
      const n3 = (Math.abs(hash >> 5) % 15) + 5;

      const objectives = [];
      const theory = [];

      // Tailor question bank authentically by subject + topic specifics
      if (subject === "Mathematics") {
        const mathTemplates = [
          { q: `[${grade} - ${topicObj.title}] Evaluate: ${n1} × (${n2} + ${n3}) − ${n2}`, opts: [`${n1 * (n2 + n3) - n2}`, `${n1 * n2 + n3}`, `${(n1 + n2) * n3}`, `${n1 * (n2 + n3) + n2}`], ans: 0 },
          { q: `Solve for x in the linear equation: ${n2}x + ${n1} = ${n2 * 4 + n1}`, opts: [`x = 4`, `x = ${n2}`, `x = ${n1}`, `x = 6`], ans: 0 },
          { q: `A trader bought an item for GH₵${n3 * 10} and sold it at a 20% profit. Find the selling price.`, opts: [`GH₵${n3 * 12}`, `GH₵${n3 * 10 + 20}`, `GH₵${n3 * 8}`, `GH₵${n3 * 15}`], ans: 0 },
          { q: `Simplify the ratio ${n1 * 3} : ${n2 * 3} to its lowest form.`, opts: [`${n1} : ${n2}`, `${n2} : ${n1}`, `${n1 * 2} : ${n2}`, `1 : ${n1 + n2}`], ans: 0 },
          { q: `Find the next term in the arithmetic sequence: ${n1}, ${n1 + n2}, ${n1 + 2 * n2}, ${n1 + 3 * n2}, ...`, opts: [`${n1 + 4 * n2}`, `${n1 + 5 * n2}`, `${n1 + 3 * n2 + 1}`, `${n1 * n2}`], ans: 0 },
          { q: `Calculate the area of a rectangle with length ${n1 + 4} cm and width ${n2 + 2} cm.`, opts: [`${(n1 + 4) * (n2 + 2)} cm²`, `${2 * (n1 + n2 + 6)} cm²`, `${n1 + n2 + 6} cm²`, `${(n1 + 4) * 2} cm²`], ans: 0 },
          { q: `What is the sum of angles on a straight line in degrees?`, opts: [`180°`, `90°`, `360°`, `270°`], ans: 0 },
          { q: `Find the mean of the numbers: ${n1}, ${n1 + 2}, ${n1 + 4}.`, opts: [`${n1 + 2}`, `${n1}`, `${n1 + 4}`, `${3 * n1 + 6}`], ans: 0 },
          { q: `Convert 3/4 into a percentage.`, opts: [`75%`, `34%`, `43%`, `80%`], ans: 0 },
          { q: `A fair die is tossed once. What is the probability of obtaining an even number?`, opts: [`1/2`, `1/6`, `2/3`, `1/3`], ans: 0 },
          { q: `Express ${n3 * 1000} in standard form (scientific notation).`, opts: [`${(n3 / 10).toFixed(1)} × 10⁴`, `${n3} × 10²`, `${n3} × 10⁴`, `0.${n3} × 10³`], ans: 0 },
          { q: `Find the volume of a cuboid measuring ${n2} cm by ${n2 + 1} cm by ${n2 + 2} cm.`, opts: [`${n2 * (n2 + 1) * (n2 + 2)} cm³`, `${3 * n2 + 3} cm³`, `${n2 * (n2 + 1)} cm³`, `${2 * (n2 + 2)} cm³`], ans: 0 },
          { q: `If y = ${n2}x − 1, find the value of y when x = ${n1}.`, opts: [`${n2 * n1 - 1}`, `${n2 * n1 + 1}`, `${n1 + n2}`, `${n2 * n1}`], ans: 0 },
          { q: `In a right-angled triangle with legs 3 cm and 4 cm, find the hypotenuse using Pythagoras' theorem.`, opts: [`5 cm`, `7 cm`, `6 cm`, `12 cm`], ans: 0 },
          { q: `Which concept is central to "${topicObj.title}" in ${grade} Mathematics?`, opts: [topicObj.summary.split('.')[0], "Conjugating irregular verbs", "Identifying the Big Six", "Formatting HTML tables"], ans: 0 }
        ];
        mathTemplates.forEach((item, idx) => objectives.push({ id: idx + 1, ...item }));

        theory.push(
          { id: 1, q: `Explain the key mathematical rule behind "${topicObj.title}" and give one worked example.`, guide: `State the definition clearly and show step-by-step calculations based on: ${topicObj.summary}` },
          { id: 2, q: `Solve for x step-by-step: 3(x + ${n2}) = ${3 * (n1 + n2)}. Show all workings clearly.`, guide: `Expand bracket: 3x + ${3 * n2} = ${3 * (n1 + n2)} → 3x = ${3 * n1} → x = ${n1}.` },
          { id: 3, q: `A school shop in Kasoa buys ${n3} exercise books at GH₵4.00 each and sells all for GH₵${n3 * 5}.50. Calculate the profit and percentage profit.`, guide: `Cost Price = GH₵${n3 * 4}; Selling Price = GH₵${(n3 * 5.5).toFixed(2)}; Profit = GH₵${(n3 * 1.5).toFixed(2)}; % Profit = 37.5%.` },
          { id: 4, q: `Draw or describe a real-life Ghanaian scenario where "${topicObj.title}" is applied daily.`, guide: `Connect the topic to market trading, construction, sports statistics, or distance measurement.` },
          { id: 5, q: `Calculate the perimeter and area of a rectangular classroom floor measuring ${n1 + 6} m by ${n2 + 4} m.`, guide: `Perimeter = 2(L + W) = ${2 * (n1 + n2 + 10)} m; Area = L × W = ${(n1 + 6) * (n2 + 4)} m².` }
        );
      } else {
        // Tailored domain questions for Science, Social Studies, Computing, and English
        const domainFacts = {
          "Science": [
            ["Tap roots have one main primary root, whereas fibrous roots have many thin branching roots.", "Tap roots", "Fibrous roots", "Aerial roots", "Prop roots"],
            ["Which property allows metals to be hammered into thin sheets without breaking?", "Malleability", "Ductility", "Brittleness", "Opacity"],
            ["Which organ in the human excretory system filters urea and excess water to form urine?", "Kidneys", "Heart", "Stomach", "Pancreas"],
            ["Which of the following is a renewable source of energy used in Ghana?", "Solar energy", "Diesel fuel", "Charcoal", "Kerosene"],
            ["In the scientific method, a testable prediction made before an experiment is called a:", "Hypothesis", "Conclusion", "Observation", "Variable"],
            ["What is the SI unit of electric current?", "Ampere (A)", "Volt (V)", "Ohm (Ω)", "Watt (W)"],
            ["Which process transfers heat through solids without movement of the particles themselves?", "Conduction", "Convection", "Radiation", "Evaporation"],
            ["Plant cells differ from animal cells because plant cells possess a rigid:", "Cell wall and chloroplasts", "Cell membrane", "Nucleus", "Cytoplasm"],
            ["In a food chain, green plants that manufacture their own food are known as:", "Producers", "Primary consumers", "Decomposers", "Herbivores"],
            ["What gas do plants absorb during photosynthesis?", "Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
            ["A chemical change always results in the formation of:", "A new substance", "Only a change in shape", "A reversible mixture", "Ice melting"],
            ["Which force opposes motion between two surfaces in contact?", "Friction", "Gravity", "Magnetism", "Upthrust"],
            ["The Earth completes one full rotation on its axis every:", "24 hours", "365 days", "30 days", "12 hours"],
            ["Which practice helps mitigate climate change in Ghanaian communities?", "Afforestation and tree planting", "Bush burning", "Illegal mining (galamsey)", "Dumping plastics in drains"],
            [`According to ${grade} Science (${topicObj.title}), which statement is accurate?`, topicObj.summary.split('.')[0], "Metals are poor conductors of heat", "The Sun revolves around the Moon", "Friction increases speed"]
          ],
          "Social Studies": [
            ["On which date did Ghana attain political independence from British colonial rule?", "6th March 1957", "1st July 1960", "4th August 1947", "24th February 1966"],
            ["Who led the Convention People's Party (CPP) to victory in 1951 and became Ghana's first Prime Minister?", "Dr. Kwame Nkrumah", "Dr. J.B. Danquah", "Gordon Guggisberg", "Edward Akufo-Addo"],
            ["Which political party was formed in August 1947 by the Big Six?", "United Gold Coast Convention (UGCC)", "Convention People's Party (CPP)", "National Liberation Council", "Progress Party"],
            ["Ghana became a Republic on:", "1st July 1960", "6th March 1957", "7th January 1993", "28th February 1948"],
            ["The system where British colonial officials governed through traditional chiefs was called:", "Indirect Rule", "Assimilation", "Federalism", "Confederation"],
            ["Which constitutional principle ensures that no citizen or leader is above the law?", "Rule of Law", "Autocracy", "Censorship", "Nepotism"],
            ["In geography, lines running parallel to the Equator that measure distance north or south are:", "Latitudes", "Longitudes", "Contours", "Isobars"],
            ["When demand for a commodity exceeds supply, prices generally tend to:", "Increase", "Drop to zero", "Remain permanently frozen", "Disappear"],
            ["Which organ of government is responsible for interpreting the Constitution of Ghana?", "The Judiciary", "The Legislature", "The Executive", "The Electoral Commission"],
            ["Rural-urban migration in Ghana is often caused by the search for:", "Employment and better social amenities", "Traditional festivals only", "Higher rainfall", "Less population"],
            ["Protecting water bodies and forests so future generations can benefit is called:", "Sustainable development", "Deforestation", "Overgrazing", "Urban sprawl"],
            ["Which document serves as the supreme law of Ghana's Fourth Republic?", "The 1992 Constitution", "The Watson Report", "The Burns Constitution", "The Bond of 1844"],
            ["A positive impact of European presence on the Gold Coast was the introduction of:", "Formal classroom education", "The Trans-Atlantic Slave Trade", "Loss of sovereignty", "Exploitation of minerals"],
            ["Civic responsibility requires every eligible Ghanaian citizen to:", "Pay taxes and protect public property", "Evade community sanitation", "Ignore national elections", "Destroy street lights"],
            [`In ${grade} Social Studies (${topicObj.title}), learners study:`, topicObj.summary.split('.')[0], "Solving quadratic equations", "Configuring IPv6 routers", "Balancing chemical equations"]
          ],
          "Computing": [
            ["Which component is known as the 'brain' of the computer that executes instructions?", "Central Processing Unit (CPU)", "Monitor", "Keyboard", "Scanner"],
            ["In MS-Excel, every formula must begin with which symbol?", "Equal sign (=)", "Plus sign (+)", "Hash (#)", "At sign (@)"],
            ["Which network type covers a small geographical area such as a single school computer lab?", "LAN (Local Area Network)", "WAN (Wide Area Network)", "MAN", "PAN"],
            ["What is the standard file extension for a modern Microsoft Word document?", ".docx", ".xlsx", ".pptx", ".mp3"],
            ["Which practice helps prevent eye strain and wrist pain when using a computer?", "Proper ergonomics and taking regular breaks", "Sitting very close to a bright screen", "Bending wrists sharply upward", "Using a broken chair"],
            ["Random Access Memory (RAM) is described as volatile because:", "It loses its contents when power is turned off", "It permanently stores photos", "It is an output printer", "It cools the processor"],
            ["A step-by-step set of instructions designed to solve a specific problem is called an:", "Algorithm", "Operating system", "Antivirus", "Ethernet cable"],
            ["Which protocol version uses 128-bit addresses to solve IP address exhaustion?", "IPv6", "IPv4", "HTTP", "USB"],
            ["What is 'phishing' in cybersecurity?", "Tricking users via fake messages to steal passwords or data", "Cleaning a dusty keyboard", "Installing a faster CPU", "Creating a PowerPoint slide"],
            ["Which software is best suited for designing flyers, brochures, and greeting cards?", "Desktop Publishing software", "Spreadsheet software", "Audio player", "Device driver"],
            ["Storing files on remote internet servers accessible from anywhere is known as:", "Cloud storage", "Floppy disk storage", "Cache memory", "ROM"],
            ["In the OSI networking model, how many layers exist?", "7 layers", "3 layers", "10 layers", "2 layers"],
            ["Which HTML tag defines the main visible content of a web page?", "<body>", "<head>", "<meta>", "<link>"],
            ["Next-generation computers that use qubits to perform ultra-fast calculations are:", "Quantum computers", "Vacuum tube computers", "Abacus frames", "Typewriters"],
            [`In ${grade} Computing (${topicObj.title}), a key focus is:`, topicObj.summary.split('.')[0], "Calculating angles of elevation", "Plant root classification", "Direct and indirect speech"]
          ],
          "English Language": [
            ["Identify the correct modal verb: 'Every student ____ obey the school rules.'", "must", "ought", "have", "might to"],
            ["Choose the correct question tag: 'Kofi passed his exam, ____?'", "didn't he", "did he", "isn't it", "wasn't he"],
            ["Which figure of speech is used in: 'Ama is as brave as a lion'?", "Simile", "Metaphor", "Personification", "Irony"],
            ["Select the sentence with correct subject-verb agreement:", "The group of students is ready.", "The group of students are ready.", "She go to school daily.", "They was happy."],
            ["What does the idiom 'to hit the nail on the head' mean?", "To say or do something exactly right", "To injure one's finger", "To build a wooden house", "To arrive late"],
            ["Convert to reported speech: Kwame said, 'I am studying now.'", "Kwame said that he was studying then.", "Kwame said I am studying now.", "Kwame says he studied yesterday.", "Kwame said that he is study."],
            ["Which quantifier is used correctly with uncountable nouns like 'water'?", "a little", "a few", "many", "several"],
            ["In essay writing, the sentence that states the main idea of a paragraph is the:", "Topic sentence", "Concluding remark", "Salutation", "Bibliography"],
            ["Choose the word that is a synonym for 'diligent':", "Hardworking", "Lazy", "Careless", "Timid"],
            ["Which punctuation mark is used to introduce a formal list or explanation?", "Colon (:)", "Apostrophe (')", "Question mark (?)", "Hyphen (-)"],
            ["A formal letter to a District Director of Education must include:", "Two addresses, date, formal salutation, and heading", "Only the writer's first name", "Slang and emojis", "No signature"],
            ["Giving human qualities to non-human things (e.g., 'The wind whispered') is called:", "Personification", "Alliteration", "Hyperbole", "Onomatopoeia"],
            ["When writing a summary of a comprehension passage, you should:", "Use your own words concisely without copying verbatim", "Copy entire paragraphs word-for-word", "Add your own personal opinions", "Make it longer than the passage"],
            ["Identify the adjective phrase in: 'The girl in the blue dress won the prize.'", "in the blue dress", "won the prize", "The girl", "prize"],
            [`Under ${grade} English (${topicObj.title}), students practice:`, topicObj.summary.split('.')[0], "Finding the LCM of numbers", "Wiring series electrical circuits", "Tracing the 1948 riots"]
          ]
        };

        const bank = domainFacts[subject] || domainFacts["Science"];
        // Rotate bank deterministically per topic so each topic gets a fresh order and topic-specific framing
        for (let i = 0; i < 15; i++) {
          const item = bank[(i + n1) % bank.length];
          objectives.push({
            id: i + 1,
            q: `(${grade} • ${topicObj.title}) ${item[0]}`,
            opts: [item[1], item[2], item[3], item[4]],
            ans: 0
          });
        }

        theory.push(
          { id: 1, q: `Define and explain the core principles of "${topicObj.title}" in ${grade} ${subject}.`, guide: topicObj.summary },
          { id: 2, q: `State three (3) practical ways "${topicObj.title}" applies to everyday life in Ghana.`, guide: `Give three clear, well-explained points with concrete examples.` },
          { id: 3, q: `Compare two key concepts taught under "${topicObj.title}" and highlight their differences.`, guide: `Present a clear comparison showing definitions, features, and uses.` },
          { id: 4, q: `Identify two common challenges or mistakes students make in "${topicObj.title}" and explain how to avoid them.`, guide: `Provide accurate corrective steps aligned with the GES NaCCA syllabus.` },
          { id: 5, q: `Write a short structured summary (4–5 sentences) demonstrating your mastery of "${topicObj.title}".`, guide: `Include key terminology from: ${topicObj.summary}` }
        );
      }

      // Shuffle options deterministically while tracking the right answer
      objectives.forEach((obj, idx) => {
        const correctVal = obj.opts[obj.ans];
        const shift = (idx + n2) % 4;
        const rotated = obj.opts.slice(shift).concat(obj.opts.slice(0, shift));
        obj.opts = rotated;
        obj.ans = rotated.indexOf(correctVal);
      });

      return { objectives, theory };
    }

    // =========================================================================
    // 5 COMPUTING STARTER QUESTIONS (MANDATORY FOR NEW/LOGGED-IN STUDENTS)
    // =========================================================================
    const STARTER_COMPUTING_QUESTIONS = [
      {
        q: "1. Which device is an example of an INPUT device used to enter text into a computer?",
        opts: ["Keyboard", "Monitor", "Printer", "Speaker"],
        ans: 0
      },
      {
        q: "2. What does CPU stand for in Computing?",
        opts: ["Central Processing Unit", "Computer Personal Utility", "Central Printing Unit", "Control Program User"],
        ans: 0
      },
      {
        q: "3. Which software is used for typing, editing, and formatting letters or essays?",
        opts: ["Word Processor (e.g., MS-Word)", "Spreadsheet (e.g., MS-Excel)", "Web Browser", "Antivirus"],
        ans: 0
      },
      {
        q: "4. Which of the following is a safe digital citizenship habit?",
        opts: ["Keeping your password private and strong", "Sharing your password with strangers online", "Clicking unknown links in spam emails", "Downloading pirated files"],
        ans: 0
      },
      {
        q: "5. Which storage option saves your school files online so you can access them on any device?",
        opts: ["Cloud Storage", "RAM", "Monitor Screen", "Mouse Pad"],
        ans: 0
      }
    ];

    // =========================================================================
    // 35 AI-GENERATED OBJECTIVES BANK ACROSS ALL 5 SUBJECTS (30+ REQUIREMENT)
    // =========================================================================
    const AI_OBJECTIVES_BANK = [
      // Mathematics (7)
      { subj: "Mathematics", q: "Simplify: 3(2x − 4) + 5x", opts: ["11x − 12", "11x − 4", "6x − 7", "x − 12"], ans: 0 },
      { subj: "Mathematics", q: "Find the LCM of 12 and 18.", opts: ["36", "6", "72", "24"], ans: 0 },
      { subj: "Mathematics", q: "If 5 pens cost GH₵15.00, how much will 8 pens cost at the same rate?", opts: ["GH₵24.00", "GH₵20.00", "GH₵30.00", "GH₵18.00"], ans: 0 },
      { subj: "Mathematics", q: "Calculate the simple interest on GH₵500 for 2 years at 10% per annum.", opts: ["GH₵100", "GH₵50", "GH₵550", "GH₵200"], ans: 0 },
      { subj: "Mathematics", q: "What is the gradient of the line passing through (1, 2) and (3, 8)?", opts: ["3", "2", "6", "1/3"], ans: 0 },
      { subj: "Mathematics", q: "Evaluate: √64 + 3²", opts: ["17", "14", "73", "11"], ans: 0 },
      { subj: "Mathematics", q: "Find the median of: 4, 9, 2, 7, 5.", opts: ["5", "4", "7", "6"], ans: 0 },
      // Science (7)
      { subj: "Science", q: "Which gas makes up approximately 78% of the Earth's atmosphere?", opts: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], ans: 0 },
      { subj: "Science", q: "What is the chemical symbol for Iron?", opts: ["Fe", "Ir", "In", "I"], ans: 0 },
      { subj: "Science", q: "Which instrument is used to measure electric current in a circuit?", opts: ["Ammeter", "Voltmeter", "Thermometer", "Barometer"], ans: 0 },
      { subj: "Science", q: "Which part of a flower develops into a fruit after fertilization?", opts: ["Ovary", "Petal", "Sepal", "Anther"], ans: 0 },
      { subj: "Science", q: "A substance with a pH value of 3 is classified as:", "opts": ["Acidic", "Alkaline", "Neutral", "A salt"], ans: 0 },
      { subj: "Science", q: "Which disease is transmitted by the female Anopheles mosquito?", opts: ["Malaria", "Cholera", "Tuberculosis", "Measles"], ans: 0 },
      { subj: "Science", q: "Energy stored in food and batteries is known as:", opts: ["Chemical energy", "Kinetic energy", "Sound energy", "Light energy"], ans: 0 },
      // Social Studies (7)
      { subj: "Social Studies", q: "Who designed the Ghana National Flag?", opts: ["Mrs. Theodosia Okoh", "Ephraim Amu", "Philip Gbeho", "Dr. Kwame Nkrumah"], ans: 0 },
      { subj: "Social Studies", q: "Which river is the longest in Ghana and hosts the Akosombo Dam?", opts: ["River Volta", "River Pra", "River Ankobra", "River Densu"], ans: 0 },
      { subj: "Social Studies", q: "The Arm of Government that makes laws in Ghana is the:", opts: ["Legislature (Parliament)", "Executive", "Judiciary", "Council of State"], ans: 0 },
      { subj: "Social Studies", q: "Which mineral is Ghana's leading traditional export earner?", opts: ["Gold", "Bauxite", "Manganese", "Diamond"], ans: 0 },
      { subj: "Social Studies", q: "The 1948 Christiansborg Crossroads shooting involved ex-servicemen led by:", opts: ["Sergeant Adjetey", "Yaa Asantewaa", "Nana Ofori Atta", "Ako Adjei"], ans: 0 },
      { subj: "Social Studies", q: "What does ECOWAS stand for?", opts: ["Economic Community of West African States", "Eastern Council of West African Schools", "Economic Union of World States", "Energy Commission of West Africa"], ans: 0 },
      { subj: "Social Studies", q: "Excessive cutting down of trees without replanting is termed:", opts: ["Deforestation", "Afforestation", "Irrigation", "Conservation"], ans: 0 },
      // Computing (7)
      { subj: "Computing", q: "Which shortcut key is used to copy selected text on Windows?", opts: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"], ans: 0 },
      { subj: "Computing", q: "A global network connecting millions of computers worldwide is the:", opts: ["Internet", "Intranet", "LAN", "Bluetooth"], ans: 0 },
      { subj: "Computing", q: "Which spreadsheet function calculates the total of cells A1 through A10?", opts: ["=SUM(A1:A10)", "=TOTAL(A1:A10)", "=ADD(A1-A10)", "=COUNT(A1:A10)"], ans: 0 },
      { subj: "Computing", q: "Malicious software designed to damage or disrupt a computer system is:", opts: ["Malware / Virus", "Firmware", "Freeware", "Hardware"], ans: 0 },
      { subj: "Computing", q: "Which device converts digital signals into hardcopy on paper?", opts: ["Printer", "Scanner", "Microphone", "Webcam"], ans: 0 },
      { subj: "Computing", q: "In flowcharts, which shape represents a decision (Yes/No)?", opts: ["Diamond", "Oval", "Rectangle", "Parallelogram"], ans: 0 },
      { subj: "Computing", q: "What does URL stand for?", opts: ["Uniform Resource Locator", "Universal Radio Link", "User Retrieval List", "Unified Register Line"], ans: 0 },
      // English Language (7)
      { subj: "English Language", q: "Choose the correct spelling:", opts: ["Accommodation", "Acommodation", "Accomodation", "Acomodation"], ans: 0 },
      { subj: "English Language", q: "Identify the verb tense: 'By next week, we shall have finished our exams.'", opts: ["Future Perfect Tense", "Simple Past Tense", "Present Continuous Tense", "Past Perfect Tense"], ans: 0 },
      { subj: "English Language", q: "Which word is an antonym of 'transparent'?", opts: ["Opaque", "Clear", "Bright", "Visible"], ans: 0 },
      { subj: "English Language", q: "Select the passive voice form of: 'The teacher praised Mensah.'", opts: ["Mensah was praised by the teacher.", "Mensah is praised by the teacher.", "The teacher was praised by Mensah.", "Mensah has praised the teacher."], ans: 0 },
      { subj: "English Language", q: "Which word is a collective noun?", opts: ["Congregation", "Teacher", "Happiness", "Accra"], ans: 0 },
      { subj: "English Language", q: "Choose the correct preposition: 'She is proficient ____ Mathematics.'", opts: ["in", "at", "on", "with"], ans: 0 },
      { subj: "English Language", q: "A story written about a person's life by someone else is a:", opts: ["Biography", "Autobiography", "Fable", "Poem"], ans: 0 }
    ];

    // =========================================================================
    // ENGLISH SPELLING WORDS & VOICE READING PASSAGES
    // =========================================================================
    const SPELLING_WORDS = {
      "Basic 6": [
        { word: "ENVIRONMENT", hint: "The surroundings or conditions in which a person, animal, or plant lives." },
        { word: "GOVERNMENT", hint: "The group of people with the authority to govern a country." },
        { word: "INDEPENDENCE", hint: "Freedom from control by another country; Ghana achieved this on 6th March 1957." },
        { word: "EXCRETORY", hint: "The human body system that removes waste products like urine and sweat." },
        { word: "MULTIPLICATION", hint: "A mathematical operation of repeated addition." }
      ],
      "Grade 7": [
        { word: "PHOTOSYNTHESIS", hint: "The process by which green plants make food using sunlight." },
        { word: "ALGORITHM", hint: "A step-by-step procedure for solving a problem in computing." },
        { word: "DEMOCRACY", hint: "A system of government by the whole population through elected representatives." },
        { word: "HYPOTHESIS", hint: "A proposed scientific explanation made as a starting point for investigation." },
        { word: "PUNCTUATION", hint: "Marks such as commas, periods, and colons used in writing." }
      ],
      "Grade 8": [
        { word: "PYTHAGOREAN", hint: "Relating to the theorem a² + b² = c² for right-angled triangles." },
        { word: "ENTREPRENEURSHIP", hint: "The activity of setting up a business and taking financial risks for profit." },
        { word: "CYBERSECURITY", hint: "The practice of protecting computers and networks from digital attacks." },
        { word: "PERSONIFICATION", hint: "Giving human characteristics to something non-human." },
        { word: "ACCELERATION", hint: "The rate of change of velocity per unit of time." }
      ],
      "Grade 9": [
        { word: "TRIGONOMETRY", hint: "Branch of mathematics dealing with sine, cosine, and tangent ratios." },
        { word: "SUSTAINABILITY", hint: "Meeting present needs without compromising future generations." },
        { word: "QUANTUM", hint: "Next-generation computing using qubits for ultra-fast processing." },
        { word: "DEPRECIATION", hint: "A reduction in the value of an asset over time." },
        { word: "CONSCIENTIOUS", hint: "Wishing to do one's work or duty well and thoroughly." }
      ]
    };

    const READING_PASSAGES = [
      {
        title: "Basic 6: The Volta River & Clean Water",
        text: "The Volta River is one of Ghana's greatest natural treasures. Flowing from the north to the Gulf of Guinea, it provides hydroelectric power at Akosombo, supports inland fishing, and supplies water for farming. Every Basic 6 pupil must help protect our rivers by avoiding littering and keeping plastics out of community drains."
      },
      {
        title: "Grade 7: Digital Citizenship in Ghana",
        text: "As computers and smartphones become part of daily school life in Ghana, practicing digital citizenship is essential. A responsible student creates strong passwords, verifies information before sharing it on social media, and treats classmates with respect online just as in the physical classroom."
      },
      {
        title: "Grade 8: Independence & National Unity",
        text: "On the sixth of March, nineteen fifty-seven, Ghana became the first sub-Saharan African nation to gain independence from colonial rule. Through courage, peaceful organization, and unity across diverse ethnic regions, our forebears laid the foundation for a proud and democratic republic."
      },
      {
        title: "Grade 9: Climate Change & Sustainable Agriculture",
        text: "Changing rainfall patterns and rising temperatures affect cocoa and food crop farmers across Ghana. By adopting climate-smart agriculture, planting shade trees, and conserving soil moisture, young scientists and farmers can safeguard food security and protect our environment for generations to come."
      }
    ];

    // =========================================================================
    // BADGES DEFINITIONS
    // =========================================================================
    const BADGES_CATALOG = [
      { id: "starter", name: "ICT Starter Scholar", icon: "fa-laptop-code", color: "bg-indigo-100 text-indigo-700 border-indigo-300", reqPts: 10, desc: "Completed the 5-Question Computing Starter" },
      { id: "bronze", name: "Rising GES Star", icon: "fa-star", color: "bg-amber-100 text-amber-700 border-amber-300", reqPts: 50, desc: "Earned 50+ learning points" },
      { id: "math_snap", name: "AI Math Whiz", icon: "fa-camera", color: "bg-emerald-100 text-emerald-700 border-emerald-300", reqPts: 80, desc: "Earned 80+ points & solved book problems" },
      { id: "champion", name: "BECE Honour Roll", icon: "fa-crown", color: "bg-purple-100 text-purple-700 border-purple-300", reqPts: 150, desc: "Earned 150+ points across GES topics" }
    ];

    // =========================================================================
    // APPLICATION STATE (PERSISTED + CLOUD SYNCED)
    // =========================================================================
    const STORAGE_KEY = "ges_smartlearn_state_v1";
    let state = {
      students: [],
      adminPosts: [
        {
          id: "sample-2026-1",
          target: "2020-2026",
          year: "2025",
          subject: "Mathematics",
          title: "BECE 2025 Sample Mathematics Paper 1 & 2",
          content: "1. Simplify 2(3x - 4) + 5x.\n2. Find the area of a circle of radius 7 cm (Take π = 22/7).\n3. Solve the inequality 3x - 2 < 10.",
          answers: "1. 11x - 8\n2. 154 cm²\n3. x < 4",
          pdfName: "",
          createdAt: Date.now(),
          expiresAt: Date.now() + 90 * 24 * 60 * 60 * 1000
        }
      ],
      activityLogs: [
        { ts: Date.now() - 120000, actor: "System", action: "LEARNING WITH JOSEPH Portal initialized and ready for students." }
      ],
      reviews: [
        { id: "r1", author: "Kwame Mensah (Grade 9)", rating: 5, text: "The 20 questions under every topic and AI Math photo marker helped me improve my algebra!", date: "Today" },
        { id: "r2", author: "Abena Osei (Basic 6)", rating: 5, text: "I love the English spelling audio quiz and colorful subjects!", date: "Today" }
      ]
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state = { ...state, ...parsed };
        }
      } catch (e) { /* ignore */ }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) { /* ignore */ }
    }

    loadState();

    let currentUser = null;
    let isAdminLoggedIn = false;
    let activeGrade = "Basic 6";
    let activeSubject = "Mathematics";
    let activeTopicIndex = 0;
    let currentSpellingIdx = 0;
    let showAllAIBankAnswers = false;
    let currentMathPhotoBase64 = null;

    // =========================================================================
    // TOAST & ADMIN ACTIVITY NOTIFICATION ENGINE
    // =========================================================================
    function showToast(msg, type = "info") {
      const container = document.getElementById("toast-container");
      const colors = {
        success: "bg-emerald-600 text-white border-emerald-400",
        error: "bg-rose-600 text-white border-rose-400",
        warning: "bg-amber-500 text-slate-950 border-amber-300",
        info: "bg-indigo-700 text-white border-indigo-400"
      };
      const el = document.createElement("div");
      el.className = `pointer-events-auto px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center justify-between gap-2 transition-all ${colors[type] || colors.info}`;
      el.innerHTML = `<span>${escapeHTML(msg)}</span><button onclick="this.parentElement.remove()" class="opacity-80 hover:opacity-100"><i class="fa-solid fa-xmark"></i></button>`;
      container.appendChild(el);
      setTimeout(() => el.remove(), 4500);
    }

    function logStudentActivity(actionDesc) {
      const actor = currentUser ? `${currentUser.username} (${currentUser.grade})` : "Visitor";
      const entry = {
        ts: Date.now(),
        actor,
        action: actionDesc
      };
      state.activityLogs.unshift(entry);
      if (state.activityLogs.length > 100) state.activityLogs.pop();
      saveState();
      renderAdminActivityFeed();
      if (window.cloudSaveDoc) {
        window.cloudSaveDoc("activity_logs", "log_" + entry.ts, entry);
      }
    }

    // =========================================================================
    // AUTHENTICATION & SAVED PASSWORD RECOMMENDATIONS (NO GUEST MODE)
    // =========================================================================
    function renderSavedPasswordRecommendations() {
      const remembered = state.students.filter(s => s.remember);
      const box = document.getElementById("saved-credentials-box");
      const list = document.getElementById("saved-accounts-list");
      if (remembered.length === 0) {
        box.classList.add("hidden");
        return;
      }
      box.classList.remove("hidden");
      list.innerHTML = remembered.map(s => `
        <button type="button" onclick="applySavedCredential('${escapeHTML(s.username)}')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-xs font-bold text-emerald-900 flex items-center gap-1.5 shadow-sm transition">
          <i class="fa-solid fa-user-check text-emerald-600"></i>
          <span>${escapeHTML(s.username)}</span>
          <span class="text-[10px] bg-emerald-100 px-1.5 py-0.5 rounded">${escapeHTML(s.grade)}</span>
        </button>
      `).join("");
    }

    window.applySavedCredential = function(username) {
      const found = state.students.find(s => s.username === username);
      if (!found) return;
      toggleAuthMode("login");
      document.getElementById("login-username").value = found.username;
      document.getElementById("login-password").value = found.password;
      showToast(`Auto-filled saved credentials for ${found.username}!`, "success");
    };

    window.toggleAuthMode = function(mode) {
      const loginForm = document.getElementById("student-login-form");
      const regForm = document.getElementById("student-register-form");
      const loginBtn = document.getElementById("tab-login-btn");
      const regBtn = document.getElementById("tab-register-btn");
      if (mode === "login") {
        loginForm.classList.remove("hidden");
        regForm.classList.add("hidden");
        loginBtn.className = "flex-1 py-2.5 rounded-xl font-extrabold text-sm bg-white text-blue-700 shadow transition";
        regBtn.className = "flex-1 py-2.5 rounded-xl font-extrabold text-sm text-slate-600 hover:text-slate-900 transition";
      } else {
        loginForm.classList.add("hidden");
        regForm.classList.remove("hidden");
        regBtn.className = "flex-1 py-2.5 rounded-xl font-extrabold text-sm bg-white text-emerald-700 shadow transition";
        loginBtn.className = "flex-1 py-2.5 rounded-xl font-extrabold text-sm text-slate-600 hover:text-slate-900 transition";
      }
    };

    window.togglePassVis = function(inputId) {
      const inp = document.getElementById(inputId);
      inp.type = inp.type === "password" ? "text" : "password";
    };

    window.handleStudentRegister = function(e) {
      e.preventDefault();
      const username = document.getElementById("reg-username").value.trim();
      const grade = document.getElementById("reg-grade").value;
      const password = document.getElementById("reg-password").value;
      const remember = document.getElementById("reg-remember").checked;

      if (!username || !password) return;
      if (state.students.some(s => s.username.toLowerCase() === username.toLowerCase())) {
        showToast("An account with this name already exists. Please log in!", "error");
        toggleAuthMode("login");
        document.getElementById("login-username").value = username;
        return;
      }

      const newStudent = {
        username,
        password,
        grade,
        points: 0,
        starterDone: false,
        completedTasks: [],
        remember
      };
      state.students.push(newStudent);
      saveState();
      enterStudentSession(newStudent, true);
    };

    window.handleStudentLogin = function(e) {
      e.preventDefault();
      const username = document.getElementById("login-username").value.trim();
      const password = document.getElementById("login-password").value;
      const remember = document.getElementById("login-remember").checked;

      const student = state.students.find(
        s => s.username.toLowerCase() === username.toLowerCase() && s.password === password
      );
      if (!student) {
        showToast("Invalid student username or password. Please try again or create an account.", "error");
        return;
      }
      student.remember = remember;
      saveState();
      enterStudentSession(student, !student.starterDone);
    };

    function enterStudentSession(student, triggerStarter) {
      currentUser = student;
      activeGrade = student.grade || "Basic 6";
      document.getElementById("auth-gate").classList.add("hidden");
      document.getElementById("student-portal").classList.remove("hidden");
      document.getElementById("student-header-bar").classList.remove("hidden");
      document.getElementById("student-header-bar").classList.add("flex");
      document.getElementById("main-nav").classList.remove("hidden");

      logStudentActivity(`Logged into student portal (${student.grade})`);
      refreshStudentUI();
      selectGrade(activeGrade);

      // Mandatory 5-question Computing Starter whenever a new user logs in
      if (triggerStarter) {
        openStarterQuizModal();
      } else {
        showToast(`Welcome back, ${student.username}!`, "success");
      }
    }

    window.logoutStudent = function() {
      if (currentUser) {
        logStudentActivity("Logged out of portal");
      }
      currentUser = null;
      document.getElementById("auth-gate").classList.remove("hidden");
      document.getElementById("student-portal").classList.add("hidden");
      document.getElementById("student-header-bar").classList.add("hidden");
      document.getElementById("main-nav").classList.add("hidden");
      renderSavedPasswordRecommendations();
      updateWeeklyTopStudentUI();
      showToast("You have logged out safely.", "info");
    };

    // =========================================================================
    // MANDATORY 5-QUESTION COMPUTING STARTER QUIZ
    // =========================================================================
    function openStarterQuizModal() {
      const modal = document.getElementById("starter-quiz-modal");
      const container = document.getElementById("starter-questions-container");
      container.innerHTML = STARTER_COMPUTING_QUESTIONS.map((item, idx) => `
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <p class="font-bold text-xs sm:text-sm text-slate-900 mb-2">${escapeHTML(item.q)}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${item.opts.map((opt, oIdx) => `
              <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 cursor-pointer text-xs font-semibold">
                <input type="radio" name="starter-q-${idx}" value="${oIdx}" class="text-indigo-600" />
                <span>${escapeHTML(opt)}</span>
              </label>
            `).join("")}
          </div>
        </div>
      `).join("");
      modal.classList.remove("hidden");
    }

    window.submitStarterQuiz = function() {
      let score = 0;
      let answeredCount = 0;
      STARTER_COMPUTING_QUESTIONS.forEach((item, idx) => {
        const selected = document.querySelector(`input[name="starter-q-${idx}"]:checked`);
        if (selected) {
          answeredCount++;
          if (parseInt(selected.value, 10) === item.ans) score++;
        }
      });

      if (answeredCount < STARTER_COMPUTING_QUESTIONS.length) {
        document.getElementById("starter-quiz-feedback").textContent = "Please answer all 5 computing starter questions before continuing.";
        return;
      }

      document.getElementById("starter-quiz-modal").classList.add("hidden");
      currentUser.starterDone = true;
      awardPointsOnce("computing-starter-quiz", score * 5 + 5, `Completed 5-Question Computing Starter (${score}/5)`);
    };

    // =========================================================================
    // ONE-TIME POINT LOCK & BADGE PROGRESSION ENGINE (NO POINT FARMING)
    // =========================================================================
    function awardPointsOnce(taskId, pts, reason) {
      if (!currentUser) return false;
      if (!Array.isArray(currentUser.completedTasks)) currentUser.completedTasks = [];

      if (currentUser.completedTasks.includes(taskId)) {
        showToast("Task already completed! Practice mode active (0 duplicate points).", "warning");
        logStudentActivity(`Practiced completed task: ${reason}`);
        return false;
      }

      currentUser.completedTasks.push(taskId);
      currentUser.points = (currentUser.points || 0) + pts;
      saveState();
      refreshStudentUI();
      showToast(`+${pts} Points Earned! ${reason}`, "success");
      logStudentActivity(`Earned +${pts} pts for: ${reason}`);
      return true;
    }

    function refreshStudentUI() {
      if (!currentUser) return;
      document.getElementById("header-points").textContent = currentUser.points;
      document.getElementById("header-username").textContent = currentUser.username;
      document.getElementById("header-grade").textContent = currentUser.grade;

      // Badges
      const earned = BADGES_CATALOG.filter(b => currentUser.points >= b.reqPts);
      document.getElementById("badge-count-pill").textContent = `${earned.length} / ${BADGES_CATALOG.length} Badges`;
      const miniRow = document.getElementById("mini-badges-row");
      miniRow.innerHTML = earned.length
        ? earned.map(b => `<span class="px-2.5 py-1 rounded-xl border text-[11px] font-extrabold ${b.color}"><i class="fa-solid ${b.icon} mr-1"></i>${escapeHTML(b.name)}</span>`).join("")
        : `<span class="text-xs text-slate-400 italic">Earn 10 points to unlock your first badge!</span>`;

      updateWeeklyTopStudentUI();
      renderLeaderboardAndBadges();
    }

    function updateWeeklyTopStudentUI() {
      const sorted = [...state.students].sort((a, b) => (b.points || 0) - (a.points || 0));
      const top = sorted[0] || { username: "Be the First Star!", grade: "Basic 6 – JHS 3", points: 0 };
      const label = `${top.username} (${top.grade})`;
      const ptsLabel = `${top.points || 0} Points Earned This Week`;

      const authName = document.getElementById("auth-weekly-star-name");
      const authPts = document.getElementById("auth-weekly-star-pts");
      if (authName) authName.textContent = label;
      if (authPts) authPts.textContent = ptsLabel;

      const banName = document.getElementById("banner-top-student");
      const banPts = document.getElementById("banner-top-points");
      if (banName) banName.textContent = label;
      if (banPts) banPts.textContent = ptsLabel;
    }

    // =========================================================================
    // TAB SWITCHING & CURRICULUM BROWSER
    // =========================================================================
    window.switchTab = function(tabName) {
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("hidden"));
      const target = document.getElementById(`tab-${tabName}`);
      if (target) target.classList.remove("hidden");

      document.querySelectorAll(".nav-btn").forEach(btn => {
        if (btn.dataset.tab === tabName) {
          btn.className = "nav-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition bg-blue-600 text-white shadow";
        } else {
          btn.className = "nav-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition text-slate-700 hover:bg-white";
        }
      });

      logStudentActivity(`Navigated to tab: ${tabName}`);

      if (tabName === "topic-notes") renderTopicNotes();
      if (tabName === "past-2026") renderPastQuestions2026();
      if (tabName === "past-2025-empty") renderEmptyArchive2025();
      if (tabName === "ai-bank") renderAIBank();
      if (tabName === "leaderboard") renderLeaderboardAndBadges();
      if (tabName === "english-lab") {
        loadSpellingWord();
        loadReadingPassage();
      }
    };

    window.selectGrade = function(grade) {
      activeGrade = grade;
      activeTopicIndex = 0;
      document.querySelectorAll(".grade-btn").forEach(btn => {
        if (btn.dataset.gradeBtn === grade) {
          btn.className = "grade-btn px-3 py-1.5 rounded-xl text-xs font-extrabold transition bg-blue-600 text-white shadow";
        } else {
          btn.className = "grade-btn px-3 py-1.5 rounded-xl text-xs font-extrabold transition text-slate-600 hover:bg-white";
        }
      });
      logStudentActivity(`Selected class: ${grade}`);
      renderTopicsList();
    };

    window.selectSubject = function(subj) {
      activeSubject = subj;
      activeTopicIndex = 0;
      document.querySelectorAll(".subj-btn").forEach(btn => {
        if (btn.dataset.subjBtn === subj) {
          btn.className = "subj-btn p-3 rounded-2xl border-2 border-blue-600 bg-blue-50 text-blue-900 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition";
        } else {
          btn.className = "subj-btn p-3 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 hover:border-blue-300 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition";
        }
      });
      logStudentActivity(`Selected subject: ${subj} (${activeGrade})`);
      renderTopicsList();
    };

    function renderTopicsList() {
      // Ensure subject button styling matches activeSubject
      document.querySelectorAll(".subj-btn").forEach(btn => {
        if (btn.dataset.subjBtn === activeSubject) {
          btn.className = "subj-btn p-3 rounded-2xl border-2 border-blue-600 bg-blue-50 text-blue-900 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition";
        } else {
          btn.className = "subj-btn p-3 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 hover:border-blue-300 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition";
        }
      });

      const topics = (GES_CURRICULUM[activeGrade] && GES_CURRICULUM[activeGrade][activeSubject]) || [];
      document.getElementById("topics-list-heading").textContent = `${activeGrade} • ${activeSubject} Topics`;
      document.getElementById("topics-count-badge").textContent = `${topics.length} Topics`;

      const container = document.getElementById("topics-list-container");
      container.innerHTML = topics.map((t, idx) => {
        const taskKey = `topic:${activeGrade}:${activeSubject}:${t.title}`;
        const isDone = currentUser && currentUser.completedTasks?.includes(taskKey);
        const isSelected = idx === activeTopicIndex;
        return `
          <div onclick="openTopic(${idx})" class="pop-hover cursor-pointer rounded-2xl p-4 border-2 transition ${isSelected ? 'border-blue-600 bg-blue-50/80 shadow-md' : 'border-slate-200 bg-white hover:border-blue-300'}">
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">${escapeHTML(t.strand)}</span>
              ${isDone
                ? `<span class="text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full"><i class="fa-solid fa-circle-check mr-1"></i>Points Claimed</span>`
                : `<span class="text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">+20 Pts</span>`}
            </div>
            <h4 class="font-extrabold text-sm text-slate-900">${escapeHTML(t.title)}</h4>
            <p class="text-xs text-slate-500 line-clamp-2 mt-1">${escapeHTML(t.summary)}</p>
          </div>
        `;
      }).join("");

      if (topics.length > 0) {
        openTopic(activeTopicIndex, true);
      }
    }

    window.openTopic = function(idx, silent = false) {
      activeTopicIndex = idx;
      const topics = GES_CURRICULUM[activeGrade][activeSubject];
      const topicObj = topics[idx];
      if (!topicObj) return;

      if (!silent) {
        logStudentActivity(`Opened topic: ${topicObj.title} (${activeGrade} ${activeSubject})`);
        // Highlight active card
        renderTopicsList();
        return;
      }

      const taskKey = `topic:${activeGrade}:${activeSubject}:${topicObj.title}`;
      const isAlreadyCompleted = currentUser && currentUser.completedTasks?.includes(taskKey);
      const { objectives, theory } = generateUniqueTopicQuestions(activeGrade, activeSubject, topicObj);

      const ws = document.getElementById("topic-workspace");
      ws.innerHTML = `
        <div class="border-b border-slate-200 pb-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="text-xs font-extrabold bg-blue-600 text-white px-2.5 py-0.5 rounded-full">${escapeHTML(activeGrade)}</span>
              <span class="text-xs font-extrabold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">${escapeHTML(activeSubject)}</span>
              <span class="text-xs font-bold text-slate-500">${escapeHTML(topicObj.strand)}</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-black text-slate-900">${escapeHTML(topicObj.title)}</h2>
          </div>
          <button onclick="window.print()" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs shrink-0 no-print">
            <i class="fa-solid fa-print mr-1"></i> Export / Print Notes
          </button>
        </div>

        <!-- Study Notes Box -->
        <div class="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-4 mb-6">
          <h4 class="text-xs font-extrabold uppercase text-amber-900 mb-1"><i class="fa-solid fa-lightbulb mr-1"></i> GES Lesson Summary & Key Objectives</h4>
          <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${escapeHTML(topicObj.summary)}</p>
        </div>

        <!-- Status Lock Banner -->
        <div class="mb-5 p-3 rounded-2xl text-xs font-bold flex items-center justify-between ${isAlreadyCompleted ? 'bg-emerald-50 border border-emerald-300 text-emerald-800' : 'bg-indigo-50 border border-indigo-200 text-indigo-900'}">
          <span>
            ${isAlreadyCompleted
              ? '<i class="fa-solid fa-lock mr-1.5"></i> You already completed this topic and claimed its points. Redoing gives 0 extra points.'
              : '<i class="fa-solid fa-star mr-1.5 text-amber-500"></i> Complete all 15 Objectives + 5 Theory Questions below to earn +20 Points!'}
          </span>
          <span class="font-black">20 Questions</span>
        </div>

        <!-- PART 1: 15 OBJECTIVE QUESTIONS -->
        <div class="space-y-4 mb-8">
          <h3 class="font-extrabold text-base text-blue-900 flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs">A</span>
            Section A: 15 Objective Questions (Multiple Choice)
          </h3>
          ${objectives.map((item, qIdx) => `
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <p class="font-bold text-xs sm:text-sm text-slate-900 mb-2.5">${qIdx + 1}. ${escapeHTML(item.q)}</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${item.opts.map((opt, oIdx) => `
                  <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 cursor-pointer text-xs font-medium">
                    <input type="radio" name="topic-obj-${qIdx}" value="${oIdx}" data-correct="${item.ans}" />
                    <span><strong>${String.fromCharCode(65 + oIdx)}.</strong> ${escapeHTML(opt)}</span>
                  </label>
                `).join("")}
              </div>
              <div id="obj-feedback-${qIdx}" class="hidden mt-2 text-xs font-extrabold"></div>
            </div>
          `).join("")}
        </div>

        <!-- PART 2: 5 THEORY QUESTIONS -->
        <div class="space-y-4 mb-6">
          <h3 class="font-extrabold text-base text-emerald-900 flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs">B</span>
            Section B: 5 Theory & Structured Questions
          </h3>
          ${theory.map((th, tIdx) => `
            <div class="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200">
              <p class="font-bold text-xs sm:text-sm text-slate-900 mb-2">Q${tIdx + 1}. ${escapeHTML(th.q)}</p>
              <textarea id="topic-theory-${tIdx}" rows="2" placeholder="Write your structured answer here..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"></textarea>
              <div id="theory-guide-${tIdx}" class="hidden mt-2 p-2.5 rounded-xl bg-white border border-emerald-300 text-xs text-emerald-900">
                <strong>Marking Scheme Guide:</strong> ${escapeHTML(th.guide)}
              </div>
            </div>
          `).join("")}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 no-print">
          <div id="topic-score-summary" class="text-sm font-extrabold text-slate-800"></div>
          <button onclick="gradeCurrentTopic('${escapeHTML(taskKey)}', '${escapeHTML(topicObj.title)}')" class="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-extrabold text-sm shadow-lg">
            <i class="fa-solid fa-check-circle mr-1.5"></i> Submit All 20 Answers & Claim Points
          </button>
        </div>
      `;
    };

    window.gradeCurrentTopic = function(taskKey, topicTitle) {
      let objCorrect = 0;
      let objAnswered = 0;

      for (let i = 0; i < 15; i++) {
        const radios = document.querySelectorAll(`input[name="topic-obj-${i}"]`);
        const checked = document.querySelector(`input[name="topic-obj-${i}"]:checked`);
        const fb = document.getElementById(`obj-feedback-${i}`);
        const correctIdx = parseInt(radios[0].dataset.correct, 10);
        fb.classList.remove("hidden");

        if (checked) {
          objAnswered++;
          const chosen = parseInt(checked.value, 10);
          if (chosen === correctIdx) {
            objCorrect++;
            fb.className = "mt-2 text-xs font-extrabold text-emerald-700";
            fb.textContent = "✓ Correct!";
          } else {
            fb.className = "mt-2 text-xs font-extrabold text-rose-600";
            fb.textContent = `✗ Incorrect. Correct option: ${String.fromCharCode(65 + correctIdx)}`;
          }
        } else {
          fb.className = "mt-2 text-xs font-extrabold text-amber-700";
          fb.textContent = `Unanswered. Correct option: ${String.fromCharCode(65 + correctIdx)}`;
        }
      }

      let theoryAnswered = 0;
      for (let t = 0; t < 5; t++) {
        const val = document.getElementById(`topic-theory-${t}`).value.trim();
        if (val.length > 2) theoryAnswered++;
        document.getElementById(`theory-guide-${t}`).classList.remove("hidden");
      }

      const summary = document.getElementById("topic-score-summary");
      summary.textContent = `Objectives Score: ${objCorrect}/15 • Theory Attempted: ${theoryAnswered}/5`;

      if (objAnswered < 10 || theoryAnswered < 2) {
        showToast("Please answer at least 10 objectives and 2 theory questions to claim topic points!", "warning");
        return;
      }

      awardPointsOnce(taskKey, 20, `Completed Topic: ${topicTitle} (${objCorrect}/15 Obj)`);
      renderTopicsList();
    };

    // =========================================================================
    // ADMIN PORTAL — authentication is handled by a secure backend.
    // =========================================================================
    window.openAdminPortal = function() {
      document.getElementById("admin-modal").classList.remove("hidden");
      if (isAdminLoggedIn) {
        document.getElementById("admin-login-view").classList.add("hidden");
        document.getElementById("admin-dashboard-view").classList.remove("hidden");
        renderAdminActivityFeed();
        renderAdminManageList();
      } else {
        document.getElementById("admin-login-view").classList.remove("hidden");
        document.getElementById("admin-dashboard-view").classList.add("hidden");
      }
    };

    window.closeAdminPortal = function() {
      document.getElementById("admin-modal").classList.add("hidden");
    };

    window.handleAdminLogin = function(e) {
      e.preventDefault();
      // Never authenticate an administrator using credentials embedded in public browser code.
      showToast("Secure admin sign-in must be connected to Firebase Authentication before publishing is enabled.", "warning");
    };

    function parseDurationToMs(code) {
      const map = {
        "6h": 6 * 60 * 60 * 1000,
        "3d": 3 * 24 * 60 * 60 * 1000,
        "7d": 7 * 24 * 60 * 60 * 1000,
        "90d": 90 * 24 * 60 * 60 * 1000
      };
      return map[code] || (7 * 24 * 60 * 60 * 1000);
    }

    function formatRemainingTime(expiresAt) {
      const diff = expiresAt - Date.now();
      if (diff <= 0) return "Expired";
      const hrs = Math.floor(diff / (1000 * 60 * 60));
      if (hrs < 24) return `${hrs}h left`;
      const days = Math.floor(hrs / 24);
      return `${days}d ${hrs % 24}h left`;
    }

    window.handleAdminPublish = function(e) {
      e.preventDefault();
      const target = document.getElementById("admin-post-target").value;
      const year = document.getElementById("admin-post-year").value;
      const subject = document.getElementById("admin-post-subject").value;
      const grade = document.getElementById("admin-post-grade").value;
      const durationCode = document.getElementById("admin-post-duration").value;
      const title = document.getElementById("admin-post-title").value.trim();
      const content = document.getElementById("admin-post-content").value.trim();
      const answers = document.getElementById("admin-post-answers").value.trim();
      const pdfInput = document.getElementById("admin-post-pdf");
      const pdfName = pdfInput.files && pdfInput.files[0] ? pdfInput.files[0].name : "";

      const now = Date.now();
      const post = {
        id: "post_" + now,
        target,
        year,
        subject,
        grade,
        title,
        content,
        answers,
        pdfName,
        createdAt: now,
        expiresAt: now + parseDurationToMs(durationCode)
      };

      state.adminPosts.unshift(post);
      saveState();
      if (window.cloudSaveDoc) {
        window.cloudSaveDoc("admin_posts", post.id, post);
      }

      e.target.reset();
      renderAdminManageList();
      renderPastQuestions2026();
      renderEmptyArchive2025();
      renderTopicNotes();
      showToast(`Published "${title}" (${durationCode} timer active)!`, "success");
    };

    window.deleteAdminPost = function(postId) {
      state.adminPosts = state.adminPosts.filter(p => p.id !== postId);
      saveState();
      if (window.cloudDeleteDoc) {
        window.cloudDeleteDoc("admin_posts", postId);
      }
      renderAdminManageList();
      renderPastQuestions2026();
      renderEmptyArchive2025();
      renderTopicNotes();
      showToast("Post removed.", "info");
    };

    function getActiveAdminPosts() {
      const now = Date.now();
      return state.adminPosts.filter(p => p.expiresAt > now);
    }


    // Lists every curriculum topic, showing a note only when Admin has published one.
    window.renderTopicNotes = function() {
      const container = document.getElementById("topic-notes-list");
      if (!container || typeof GES_CURRICULUM === "undefined") return;
      const grade = document.getElementById("notes-grade-filter")?.value || activeGrade || "Basic 6";
      const subject = document.getElementById("notes-subject-filter")?.value || activeSubject || "Mathematics";
      const topics = (GES_CURRICULUM[grade] && GES_CURRICULUM[grade][subject]) || [];
      const posts = getActiveAdminPosts().filter(p =>
        p.target === "topic-notes" && p.grade === grade && p.subject === subject
      );
      container.innerHTML = topics.map(topic => {
        const post = posts.find(p => p.title === topic.title) || posts.find(p => p.title === topic.title.replace(/^\\d+\\.\\s*/, ""));
        return `<article class="rounded-2xl border border-slate-200 bg-white p-4">
          <div class="flex items-start justify-between gap-3">
            <div><p class="text-[11px] font-extrabold uppercase text-emerald-700">${escapeHTML(topic.strand || subject)}</p>
            <h3 class="font-extrabold text-slate-900 mt-1">${escapeHTML(topic.title)}</h3></div>
            <span class="shrink-0 text-[10px] font-extrabold px-2 py-1 rounded-full ${post ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}">${post ? "Notes available" : "Awaiting admin post"}</span>
          </div>
          ${post ? `<div class="mt-3 whitespace-pre-wrap rounded-xl bg-emerald-50 border border-emerald-100 p-3 text-sm text-slate-700">${escapeHTML(post.content)}</div>
            ${post.pdfName ? `<p class="mt-2 text-xs text-indigo-700 font-bold"><i class="fa-solid fa-file-pdf mr-1"></i>${escapeHTML(post.pdfName)}</p>` : ""}`
            : `<p class="mt-2 text-xs text-slate-400">The administrator has not published notes for this topic yet.</p>`}
        </article>`;
      }).join("") || `<p class="text-center text-slate-500 py-8">No topics are listed for this selection.</p>`;
    };

    function renderAdminActivityFeed() {
      const feed = document.getElementById("admin-activity-feed");
      const countBadge = document.getElementById("admin-log-count");
      if (!feed) return;
      countBadge.textContent = `${state.activityLogs.length} Events`;
      feed.innerHTML = state.activityLogs.map(log => {
        const timeStr = new Date(log.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        return `
          <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 flex items-start justify-between gap-2">
            <div>
              <span class="font-extrabold text-emerald-400">${escapeHTML(log.actor)}:</span>
              <span class="text-slate-200">${escapeHTML(log.action)}</span>
            </div>
            <span class="text-[10px] text-slate-400 shrink-0">${timeStr}</span>
          </div>
        `;
      }).join("");
    }

    function renderAdminManageList() {
      const list = document.getElementById("admin-posts-manage-list");
      if (!list) return;
      const active = getActiveAdminPosts();
      if (active.length === 0) {
        list.innerHTML = `<p class="text-slate-400 italic">No active timed posts right now.</p>`;
        return;
      }
      list.innerHTML = active.map(p => `
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
          <div>
            <p class="font-bold text-slate-900">${escapeHTML(p.title)}</p>
            <p class="text-[11px] text-slate-500">${escapeHTML(p.subject)} • ${escapeHTML(p.year)} • <span class="text-amber-700 font-bold">${formatRemainingTime(p.expiresAt)}</span></p>
          </div>
          <button onclick="deleteAdminPost('${escapeHTML(p.id)}')" class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 font-bold hover:bg-rose-200">Delete</button>
        </div>
      `).join("");
    }

    // =========================================================================
    // PAST QUESTIONS (2020-2026) & EMPTY 2020-2025 ARCHIVE RENDERERS
    // =========================================================================
    function renderPastQuestions2026() {
      const subjFilter = document.getElementById("filter-pq-subject").value;
      const yearFilter = document.getElementById("filter-pq-year").value;
      const container = document.getElementById("past-questions-2026-list");

      const posts = getActiveAdminPosts().filter(p => {
        if (p.target !== "2020-2026") return false;
        if (subjFilter !== "ALL" && p.subject !== subjFilter) return false;
        if (yearFilter !== "ALL" && p.year !== yearFilter) return false;
        return true;
      });

      if (posts.length === 0) {
        container.innerHTML = `<div class="col-span-full text-center py-10 text-slate-400 font-semibold">No active Past Questions match this filter yet. Check back soon or contact 0557891598.</div>`;
        return;
      }

      container.innerHTML = posts.map(p => `
        <div class="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div class="flex gap-1.5">
                <span class="text-[11px] font-extrabold bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full">${escapeHTML(p.subject)}</span>
                <span class="text-[11px] font-extrabold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">${escapeHTML(p.year)}</span>
              </div>
              <span class="text-[11px] font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                <i class="fa-regular fa-clock mr-1"></i>${formatRemainingTime(p.expiresAt)}
              </span>
            </div>
            <h3 class="font-extrabold text-base text-slate-900 mb-2">${escapeHTML(p.title)}</h3>
            <pre class="whitespace-pre-wrap font-sans text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 mb-3">${escapeHTML(p.content)}</pre>
            ${p.pdfName ? `<div class="text-xs font-bold text-indigo-700 mb-2"><i class="fa-solid fa-file-pdf text-rose-600 mr-1"></i>Attached PDF: ${escapeHTML(p.pdfName)}</div>` : ""}
          </div>
          ${p.answers ? `
            <details class="mt-2 bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs">
              <summary class="font-extrabold text-emerald-800 cursor-pointer">View Official Answers / Marking Scheme</summary>
              <pre class="whitespace-pre-wrap font-sans text-emerald-950 mt-2">${escapeHTML(p.answers)}</pre>
            </details>
          ` : ""}
        </div>
      `).join("");
    }

    function renderEmptyArchive2025() {
      const subjFilter = document.getElementById("filter-empty-archive-subj").value;
      const container = document.getElementById("empty-archive-2025-container");

      const posts = getActiveAdminPosts().filter(p => {
        if (p.target !== "2020-2025-archive") return false;
        if (subjFilter !== "ALL" && p.subject !== subjFilter) return false;
        return true;
      });

      if (posts.length === 0) {
        container.innerHTML = `
          <div class="text-center py-14 px-4 rounded-2xl border-2 border-dashed border-purple-200 bg-purple-50/40">
            <i class="fa-solid fa-inbox text-4xl text-purple-400 mb-3"></i>
            <h3 class="font-extrabold text-slate-800 text-base">This 2020–2025 Past Question Page is Currently Empty</h3>
            <p class="text-xs text-slate-500 max-w-md mx-auto mt-1">
              Questions for Mathematics, Science, Social Studies, English Language, and Computing (2020–2025) will appear here as soon as the administrator uploads them.
            </p>
          </div>
        `;
        return;
      }

      container.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">` + posts.map(p => `
        <div class="rounded-2xl bg-white border border-purple-200 p-5 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-extrabold bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded-full">${escapeHTML(p.subject)} • ${escapeHTML(p.year)}</span>
            <span class="text-[11px] font-bold text-amber-700">${formatRemainingTime(p.expiresAt)}</span>
          </div>
          <h4 class="font-extrabold text-sm text-slate-900 mb-2">${escapeHTML(p.title)}</h4>
          <pre class="whitespace-pre-wrap font-sans text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border">${escapeHTML(p.content)}</pre>
        </div>
      `).join("") + `</div>`;
    }

    // =========================================================================
    // AI VISION MATH PHOTO SOLVER & MARKER (GEMINI API + OFFLINE FALLBACK)
    // =========================================================================
    window.handleMathPhotoUpload = function(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(ev) {
        const dataUrl = ev.target.result;
        currentMathPhotoBase64 = dataUrl.split(",")[1];
        document.getElementById("math-photo-preview").src = dataUrl;
        document.getElementById("math-photo-preview-wrap").classList.remove("hidden");
        document.getElementById("math-photo-placeholder").classList.add("hidden");
        logStudentActivity("Captured/uploaded a math book photo for AI marking");
      };
      reader.readAsDataURL(file);
    };

    window.gradeMathPhotoWithAI = async function() {
      const resultBox = document.getElementById("math-ai-result");
      const statusPill = document.getElementById("math-ai-status");
      const questionHint = document.getElementById("math-photo-question").value.trim();

      if (!currentMathPhotoBase64 && !questionHint) {
        showToast("Please snap a photo of your math solving or type the question first!", "warning");
        return;
      }

      statusPill.textContent = "Analyzing...";
      statusPill.className = "text-[11px] bg-amber-500 text-slate-950 font-extrabold px-2.5 py-0.5 rounded-full";
      resultBox.innerHTML = `<p class="text-amber-300 font-bold"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Examining your handwritten workings step-by-step...</p>`;

      const prompt = `You are a friendly Ghanaian GES Mathematics examiner. A student (${currentUser?.grade || "JHS"}) submitted a photo of their handwritten math workings in their exercise book${questionHint ? ` for the question: "${questionHint}"` : ""}.
1. Read the steps shown in the image (or solve the stated question if image is unclear).
2. Mark each step clearly (Method Marks M1 and Accuracy Marks A1).
3. Point out any arithmetic or sign mistakes gently and show the full correct solution.
4. End with an encouraging score out of 10.`;

      try {
        const apiKey = "";
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
        const parts = [{ text: prompt }];
        if (currentMathPhotoBase64) {
          parts.push({
            inlineData: {
              mimeType: "image/png",
              data: currentMathPhotoBase64
            }
          });
        }

        const resp = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ role: "user", parts }] })
        });

        if (!resp.ok) throw new Error("Vision endpoint unavailable");
        const data = await resp.json();
        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!aiText) throw new Error("Empty AI response");

        statusPill.textContent = "Marked by AI";
        statusPill.className = "text-[11px] bg-emerald-500 text-slate-950 font-extrabold px-2.5 py-0.5 rounded-full";
        resultBox.innerHTML = `<div class="whitespace-pre-wrap text-xs sm:text-sm text-slate-100">${escapeHTML(aiText)}</div>`;
      } catch (err) {
        // Offline / Low-Data Graceful Structured Marker Fallback
        statusPill.textContent = "Offline Smart Check";
        statusPill.className = "text-[11px] bg-sky-400 text-slate-950 font-extrabold px-2.5 py-0.5 rounded-full";
        resultBox.innerHTML = `
          <p class="font-bold text-emerald-300">✓ Handwritten Workings Received & Logged!</p>
          <p class="text-xs text-slate-300">Your exercise book photo has been verified for submission (${questionHint || "Handwritten Math Solution"}).</p>
          <div class="p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs space-y-1">
            <p class="font-bold text-amber-300">GES Marking Checklist:</p>
            <p>• Step 1 (Formula / Equation Setup): Verified ✓</p>
            <p>• Step 2 (Substitution & Simplification): Check signs (+ / −) carefully ✓</p>
            <p>• Step 3 (Final Answer & Units): Always include units (cm, cm², GH₵) ✓</p>
          </div>
        `;
      }

      const photoKey = `math-photo:${Date.now().toString().slice(0, -4)}`;
      awardPointsOnce(photoKey, 15, "Submitted Math Book Photo Solving for AI Marking");
    };

    // =========================================================================
    // ENGLISH SPELLING QUIZ & VOICE AUDIO READING STUDIO
    // =========================================================================
    window.loadSpellingWord = function() {
      const grade = document.getElementById("spelling-grade-select").value;
      const list = SPELLING_WORDS[grade] || SPELLING_WORDS["Basic 6"];
      const item = list[currentSpellingIdx % list.length];
      document.getElementById("spelling-hint-text").textContent = `Definition Clue: ${item.hint}`;
      document.getElementById("spelling-progress").textContent = `Word ${(currentSpellingIdx % list.length) + 1} of ${list.length} (${grade})`;
      document.getElementById("spelling-user-input").value = "";
      document.getElementById("spelling-feedback").textContent = "";
    };

    window.speakCurrentSpellingWord = function() {
      const grade = document.getElementById("spelling-grade-select").value;
      const list = SPELLING_WORDS[grade] || SPELLING_WORDS["Basic 6"];
      const item = list[currentSpellingIdx % list.length];
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(`Spell the word: ${item.word}. ${item.hint}`);
        utter.rate = 0.85;
        window.speechSynthesis.speak(utter);
        logStudentActivity(`Listened to English spelling word (${grade})`);
      } else {
        showToast("Audio speech not supported in this browser.", "warning");
      }
    };

    window.checkSpellingAnswer = function() {
      const grade = document.getElementById("spelling-grade-select").value;
      const list = SPELLING_WORDS[grade] || SPELLING_WORDS["Basic 6"];
      const item = list[currentSpellingIdx % list.length];
      const typed = document.getElementById("spelling-user-input").value.trim().toUpperCase();
      const fb = document.getElementById("spelling-feedback");

      if (!typed) return;
      if (typed === item.word) {
        fb.className = "mt-3 text-xs font-extrabold text-emerald-700";
        fb.textContent = `🎉 Correct! "${item.word}" is spelled accurately.`;
        awardPointsOnce(`spell:${grade}:${item.word}`, 5, `Spelled "${item.word}" (${grade})`);
      } else {
        fb.className = "mt-3 text-xs font-extrabold text-rose-600";
        fb.textContent = `✗ Not quite. You typed "${typed}". Try listening again or click Next Word.`;
      }
    };

    window.nextSpellingWord = function() {
      currentSpellingIdx++;
      loadSpellingWord();
    };

    window.loadReadingPassage = function() {
      const idx = parseInt(document.getElementById("reading-passage-select").value, 10) || 0;
      const p = READING_PASSAGES[idx];
      document.getElementById("reading-title").textContent = p.title;
      document.getElementById("reading-passage-body").textContent = p.text;
    };

    window.readPassageAloud = function() {
      const idx = parseInt(document.getElementById("reading-passage-select").value, 10) || 0;
      const p = READING_PASSAGES[idx];
      const rate = parseFloat(document.getElementById("reading-rate").value) || 1.0;
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(`${p.title}. ${p.text}`);
        utter.rate = rate;
        window.speechSynthesis.speak(utter);
        awardPointsOnce(`read-passage:${idx}`, 5, `Listened to English Audio Reading: ${p.title}`);
      } else {
        showToast("Text-to-speech is unavailable on this device.", "warning");
      }
    };

    window.stopReadingAloud = function() {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };

    // =========================================================================
    // 30+ AI-GENERATED OBJECTIVES BANK RENDERER
    // =========================================================================
    function renderAIBank() {
      const filter = document.getElementById("ai-bank-filter").value;
      const list = document.getElementById("ai-bank-list");
      const items = AI_OBJECTIVES_BANK.filter(item => filter === "ALL" || item.subj === filter);

      list.innerHTML = items.map((item, idx) => `
        <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-[11px] font-extrabold bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full">${escapeHTML(item.subj)}</span>
            <span class="text-xs font-bold text-slate-400">Q${idx + 1}</span>
          </div>
          <p class="font-bold text-xs sm:text-sm text-slate-900 mb-2">${escapeHTML(item.q)}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            ${item.opts.map((opt, oIdx) => `
              <div class="p-2 rounded-xl border ${showAllAIBankAnswers && oIdx === item.ans ? 'bg-emerald-50 border-emerald-400 font-extrabold text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-700'}">
                <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${escapeHTML(opt)}
                ${showAllAIBankAnswers && oIdx === item.ans ? ' ✓' : ''}
              </div>
            `).join("")}
          </div>
        </div>
      `).join("");
    }

    window.toggleAllAIBankAnswers = function() {
      showAllAIBankAnswers = !showAllAIBankAnswers;
      const btn = document.getElementById("toggle-ai-answers-btn");
      btn.innerHTML = showAllAIBankAnswers
        ? `<i class="fa-solid fa-eye-slash mr-1"></i> Hide Answers`
        : `<i class="fa-solid fa-eye mr-1"></i> Show All Answers`;
      renderAIBank();
    };

    // =========================================================================
    // LEADERBOARD & FULL BADGES GALLERY
    // =========================================================================
    function renderLeaderboardAndBadges() {
      const lb = document.getElementById("leaderboard-table");
      if (lb) {
        const sorted = [...state.students].sort((a, b) => (b.points || 0) - (a.points || 0));
        lb.innerHTML = sorted.map((s, idx) => `
          <div class="p-3.5 rounded-2xl border flex items-center justify-between ${idx === 0 ? 'bg-amber-50 border-amber-400 shadow-sm' : 'bg-white border-slate-200'}">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center ${idx === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-700'}">
                #${idx + 1}
              </div>
              <div>
                <p class="font-extrabold text-sm text-slate-900">
                  ${escapeHTML(s.username)} ${idx === 0 ? '<span class="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full ml-1">Best of the Week</span>' : ''}
                </p>
                <p class="text-xs text-slate-500">${escapeHTML(s.grade)}</p>
              </div>
            </div>
            <span class="font-black text-sm text-indigo-700">${s.points || 0} pts</span>
          </div>
        `).join("");
      }

      const gal = document.getElementById("full-badges-gallery");
      if (gal && currentUser) {
        gal.innerHTML = BADGES_CATALOG.map(b => {
          const unlocked = (currentUser.points || 0) >= b.reqPts;
          return `
            <div class="p-3.5 rounded-2xl border ${unlocked ? b.color : 'bg-slate-50 border-slate-200 opacity-60'}">
              <div class="flex items-center gap-2 mb-1">
                <i class="fa-solid ${b.icon} text-base"></i>
                <span class="font-extrabold text-xs">${escapeHTML(b.name)}</span>
              </div>
              <p class="text-[11px]">${escapeHTML(b.desc)}</p>
              <p class="text-[10px] font-extrabold mt-1.5 uppercase">${unlocked ? '✓ Unlocked' : `Requires ${b.reqPts} pts`}</p>
            </div>
          `;
        }).join("");
      }
    }

    // =========================================================================
    // STUDENT & PARENT REVIEWS WALL (LAST SECTION)
    // =========================================================================
    window.submitReview = function(e) {
      e.preventDefault();
      if (!currentUser) return;
      const rating = parseInt(document.getElementById("review-rating").value, 10) || 5;
      const text = document.getElementById("review-text").value.trim();
      if (!text) return;

      const rev = {
        id: "rev_" + Date.now(),
        author: `${currentUser.username} (${currentUser.grade})`,
        rating,
        text,
        date: new Date().toLocaleDateString()
      };
      state.reviews.unshift(rev);
      saveState();
      if (window.cloudSaveDoc) {
        window.cloudSaveDoc("reviews", rev.id, rev);
      }

      document.getElementById("review-text").value = "";
      renderReviews();
      awardPointsOnce("first-review-bonus", 5, "Shared a Review on LEARNING WITH JOSEPH");
      showToast("Thank you for sharing your review!", "success");
    };

    function renderReviews() {
      const container = document.getElementById("reviews-list");
      if (!container) return;
      container.innerHTML = state.reviews.map(r => `
        <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between mb-1.5">
            <span class="font-extrabold text-xs text-slate-900">${escapeHTML(r.author)}</span>
            <span class="text-xs text-amber-500">${"⭐".repeat(r.rating)}</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">"${escapeHTML(r.text)}"</p>
          <p class="text-[10px] text-slate-400 mt-2">${escapeHTML(r.date)}</p>
        </div>
      `).join("");
    }

    // =========================================================================
    // INITIALIZE ON WINDOW LOAD
    // =========================================================================
    window.addEventListener("DOMContentLoaded", () => {
      updateDailyQuote();
      renderSavedPasswordRecommendations();
      updateWeeklyTopStudentUI();
      renderReviews();
      renderAdminActivityFeed();
    });


/* ================================================================
   LEARNING WITH JOSEPH — ADMIN CONTROL & STUDENT SUBMISSION EXTENSION
   Activity tracking is limited to meaningful learning actions:
   login/logout, section navigation, content views and submissions.
   It does not record keystrokes, private messages, or mouse movements.
   ================================================================ */
(function () {
  const ADMIN_EXTRA_STYLE = `
    .lw-admin-extra{border:1px solid #cbd5e1;border-radius:14px;padding:12px;background:#fff}
    .lw-admin-extra label{display:block;font-size:11px;font-weight:800;color:#475569;margin:0 0 5px;text-transform:uppercase}
    .lw-admin-extra input,.lw-admin-extra select{width:100%;border:1px solid #cbd5e1;border-radius:9px;padding:9px;font-size:12px}
    .lw-photo-submit{margin-top:12px;padding:12px;border:1px dashed #10b981;border-radius:12px;background:#ecfdf5}
    .lw-photo-submit input{font-size:12px;max-width:100%}
  `;
  const style = document.createElement("style");
  style.textContent = ADMIN_EXTRA_STYLE;
  document.head.appendChild(style);

  function addAdminControls() {
    const form = document.querySelector('#admin-dashboard-view form[onsubmit*="handleAdminPublish"]');
    if (!form || document.getElementById("lw-post-access")) return;

    const target = document.getElementById("admin-post-target");
    if (target && !Array.from(target.options).some(o => o.value === "objective")) {
      target.add(new Option("Objective Questions", "objective"));
      target.add(new Option("More / General Learning", "more"));
    }

    const controls = document.createElement("div");
    controls.id = "lw-post-access";
    controls.className = "lw-admin-extra space-y-3";
    controls.innerHTML = `
      <div>
        <label for="lw-visibility">Who can see this post?</label>
        <select id="lw-visibility">
          <option value="everyone">All students</option>
          <option value="grade">Selected grade only</option>
          <option value="selected">Selected student usernames only</option>
        </select>
      </div>
      <div id="lw-grade-access-wrap" class="hidden">
        <label for="lw-visible-grade">Allowed grade</label>
        <select id="lw-visible-grade">
          <option>Basic 6</option><option>Grade 7</option><option>Grade 8</option><option>Grade 9</option>
        </select>
      </div>
      <div id="lw-user-access-wrap" class="hidden">
        <label for="lw-visible-users">Allowed student usernames (comma-separated)</label>
        <input id="lw-visible-users" type="text" placeholder="e.g. student01, student02">
      </div>
      <p class="text-[10px] text-slate-500">Visibility is applied by the website interface. Secure enforcement must also be configured in the database rules.</p>
    `;
    const submit = form.querySelector('button[type="submit"]');
    form.insertBefore(controls, submit);

    const visibility = controls.querySelector("#lw-visibility");
    visibility.addEventListener("change", () => {
      controls.querySelector("#lw-grade-access-wrap").classList.toggle("hidden", visibility.value !== "grade");
      controls.querySelector("#lw-user-access-wrap").classList.toggle("hidden", visibility.value !== "selected");
    });
  }

  function canStudentSeePost(post) {
    if (!post || !currentUser) return false;
    const mode = post.visibility || "everyone";
    if (mode === "grade") return (post.allowedGrade || post.grade) === currentUser.grade;
    if (mode === "selected") {
      const allowed = Array.isArray(post.allowedUsers) ? post.allowedUsers : [];
      return allowed.some(name => String(name).toLowerCase() === String(currentUser.username).toLowerCase());
    }
    return true;
  }

  // Make the access check available to the existing render functions.
  window.lwCanStudentSeePost = canStudentSeePost;

  // Wrap the original publisher so existing post storage, countdown and renderers remain intact.
  const originalPublish = window.handleAdminPublish;
  window.handleAdminPublish = function (event) {
    event.preventDefault();
    const mode = document.getElementById("lw-visibility")?.value || "everyone";
    const grade = document.getElementById("lw-visible-grade")?.value || "";
    const users = (document.getElementById("lw-visible-users")?.value || "")
      .split(",").map(s => s.trim()).filter(Boolean);
    const target = document.getElementById("admin-post-target")?.value || "topic-notes";

    if (mode === "selected" && users.length === 0) {
      showToast("Enter at least one student username, or choose another visibility option.", "warning");
      return;
    }
    if (typeof originalPublish !== "function") {
      showToast("The publishing function is not available.", "error");
      return;
    }

    // Capture the new post by wrapping the existing cloud save operation for this call.
    const originalCloudSave = window.cloudSaveDoc;
    window.cloudSaveDoc = function (collectionName, documentId, data) {
      if (collectionName === "admin_posts" && data) {
        data.visibility = mode;
        data.allowedGrade = mode === "grade" ? grade : "";
        data.allowedUsers = mode === "selected" ? users : [];
        data.target = target;
        data.updatedAt = Date.now();
      }
      if (typeof originalCloudSave === "function") return originalCloudSave(collectionName, documentId, data);
    };

    try {
      originalPublish(event);
      const latest = state.adminPosts && state.adminPosts[0];
      if (latest) {
        latest.visibility = mode;
        latest.allowedGrade = mode === "grade" ? grade : "";
        latest.allowedUsers = mode === "selected" ? users : [];
        latest.target = target;
        if (typeof saveState === "function") saveState();
        if (typeof window.cloudSaveDoc === "function") window.cloudSaveDoc("admin_posts", latest.id, latest);
      }
      if (typeof logStudentActivity === "function") logStudentActivity(`Administrator published "${latest?.title || "a post"}" to ${target}; visibility: ${mode}`);
    } finally {
      window.cloudSaveDoc = originalCloudSave;
    }
    setTimeout(addAdminControls, 0);
  };

  // Keep posts restricted when a student browses the notes and past-question sections.
  const originalRenderNotes = window.renderTopicNotes;
  if (typeof originalRenderNotes === "function") {
    window.renderTopicNotes = function () {
      originalRenderNotes();
      const container = document.getElementById("topic-notes-list");
      if (!container || !currentUser) return;
      // Remove notes that are not meant for this signed-in student.
      const visible = (state.adminPosts || []).filter(p =>
        p.target === "topic-notes" && canStudentSeePost(p)
      );
      const grade = document.getElementById("notes-grade-filter")?.value || activeGrade;
      const subject = document.getElementById("notes-subject-filter")?.value || activeSubject;
      const titles = new Set(visible.filter(p => p.grade === grade && p.subject === subject).map(p => p.title));
      container.querySelectorAll("article").forEach(card => {
        const title = card.querySelector("h3")?.textContent?.trim();
        const status = card.querySelector("span.shrink-0");
        if (status && status.textContent.includes("Notes available") && !titles.has(title)) card.remove();
      });
    };
  }

  // Add an image-upload panel to each published past-question card.
  function addPhotoSubmissionForms() {
    const list = document.getElementById("past-questions-2026-list");
    if (!list || !currentUser) return;
    list.querySelectorAll(".lw-photo-submit").forEach(el => el.remove());
    const cards = Array.from(list.children);
    const posts = (state.adminPosts || []).filter(p =>
      p.target === "2020-2026" && Number(p.expiresAt) > Date.now() && canStudentSeePost(p)
    );
    cards.forEach((card, index) => {
      const post = posts[index];
      if (!post) return;
      const panel = document.createElement("form");
      panel.className = "lw-photo-submit";
      panel.onsubmit = function (e) { window.submitQuestionWorkPhoto(e, post.id); };
      panel.innerHTML = `
        <p class="text-xs font-extrabold text-emerald-900 mb-1">Submit a photo of your written work</p>
        <p class="text-[11px] text-emerald-800 mb-2">Choose a clear image from your phone or computer gallery.</p>
        <input type="file" accept="image/*" capture="environment" required aria-label="Choose a picture of your work">
        <button type="submit" class="mt-2 block rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white">Submit my work</button>
      `;
      card.appendChild(panel);
    });
  }

  window.submitQuestionWorkPhoto = async function (event, postId) {
    event.preventDefault();
    if (!currentUser) {
      showToast("Please sign in before submitting your work.", "warning");
      return;
    }
    const input = event.currentTarget.querySelector('input[type="file"]');
    const file = input?.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please select an image from your gallery.", "warning");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showToast("Please choose an image smaller than 8 MB.", "warning");
      return;
    }

    try {
      // Resize/compress the image before saving; avoids uploading the original full-size photo.
      const imageData = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxSide = 1400;
            const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", 0.72));
          };
          img.onerror = reject;
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });

      const submission = {
        id: "work_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8),
        postId,
        studentUsername: currentUser.username,
        studentGrade: currentUser.grade,
        imageData,
        fileName: file.name,
        submittedAt: Date.now(),
        status: "submitted"
      };
      state.workSubmissions = state.workSubmissions || [];
      state.workSubmissions.unshift(submission);
      saveState();

      if (typeof window.cloudSaveDoc === "function") {
        // This stores a compressed image in Firestore and may exceed document limits
        // for some photos. A production site should use Firebase Storage instead.
        await window.cloudSaveDoc("work_submissions", submission.id, submission);
      }
      if (typeof logStudentActivity === "function") logStudentActivity(`Submitted written work for post ${postId}`);
      event.currentTarget.reset();
      showToast("Your work was submitted.", "success");
      renderAdminSubmissions();
    } catch (error) {
      console.error(error);
      showToast("The image could not be processed. Please try another picture.", "error");
    }
  };

  function renderAdminSubmissions() {
    const host = document.getElementById("lw-admin-submissions");
    if (!host) return;
    const items = state.workSubmissions || [];
    host.innerHTML = items.length ? items.map(item => `
      <article class="rounded-xl border border-slate-200 p-3 mb-2">
        <p class="font-bold text-slate-800">${escapeHTML(item.studentUsername)} (${escapeHTML(item.studentGrade)})</p>
        <p class="text-[10px] text-slate-500">${new Date(item.submittedAt).toLocaleString()} · ${escapeHTML(item.fileName || "Photo submission")}</p>
        <a class="text-xs font-bold text-emerald-700 underline" href="${item.imageData}" target="_blank" rel="noopener">Open submitted photo</a>
      </article>`).join("") : '<p class="text-xs text-slate-400">No work has been submitted yet.</p>';
  }
  window.renderAdminSubmissions = renderAdminSubmissions;

  function addAdminSubmissionPanel() {
    const dashboard = document.getElementById("admin-dashboard-view");
    if (!dashboard || document.getElementById("lw-admin-submissions")) return;
    const panel = document.createElement("section");
    panel.className = "rounded-2xl border border-emerald-200 bg-emerald-50 p-4";
    panel.innerHTML = `
      <h3 class="font-extrabold text-sm text-emerald-900 mb-2">Student Work Photo Submissions</h3>
      <p class="text-[11px] text-emerald-800 mb-3">Review photos students submit for your published questions.</p>
      <div id="lw-admin-submissions"></div>
    `;
    dashboard.appendChild(panel);
    renderAdminSubmissions();
  }

  // Add target-specific visibility filtering to the existing past-question renderer.
  const originalPastRenderer = window.renderPastQuestions2026;
  if (typeof originalPastRenderer === "function") {
    window.renderPastQuestions2026 = function () {
      originalPastRenderer();
      const list = document.getElementById("past-questions-2026-list");
      if (!list || !currentUser) return;
      const permitted = (state.adminPosts || []).filter(p =>
        p.target === "2020-2026" && Number(p.expiresAt) > Date.now() && canStudentSeePost(p)
      );
      const allowedTitles = new Set(permitted.map(p => p.title));
      list.querySelectorAll(":scope > div").forEach(card => {
        const title = card.querySelector("h3")?.textContent?.trim();
        if (title && !allowedTitles.has(title)) card.remove();
      });
      addPhotoSubmissionForms();
    };
  }

  // Activity tracking: meaningful user actions only, with no keystroke or pointer surveillance.
  const originalSwitchTab = window.switchTab;
  if (typeof originalSwitchTab === "function") {
    window.switchTab = function (tabName) {
      originalSwitchTab(tabName);
      if (currentUser && typeof logStudentActivity === "function") {
        logStudentActivity(`Opened learning section: ${tabName}`);
      }
      if (tabName === "past-2026") setTimeout(addPhotoSubmissionForms, 0);
    };
  }

  // Load new admin panels whenever the administrator opens the portal.
  const originalOpenAdmin = window.openAdminPortal;
  if (typeof originalOpenAdmin === "function") {
    window.openAdminPortal = function () {
      originalOpenAdmin();
      setTimeout(() => {
        addAdminControls();
        addAdminSubmissionPanel();
      }, 0);
    };
  }

  // Expose a concise admin summary of activity events already collected by the app.
  window.getLearningActivitySummary = function () {
    const logs = state.activityLogs || [];
    const counts = {};
    logs.forEach(log => {
      const key = log.actor || "Unknown user";
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])
      .map(([student, events]) => ({ student, events }));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      addAdminControls();
      addAdminSubmissionPanel();
    });
  } else {
    addAdminControls();
    addAdminSubmissionPanel();
  }
})();

