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

function generateUniqueTopicQuestions(grade, subject, topicObj, topicIndex) {
      const seedStr = `${grade}|${subject}|${topicIndex}`;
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

const SPELLING_WORDS = {
  "Basic 6": [
    {
      "word": "ENVIRONMENT",
      "hint": "The surroundings or conditions in which a person, animal, or plant lives."
    },
    {
      "word": "GOVERNMENT",
      "hint": "The group of people with the authority to govern a country."
    },
    {
      "word": "INDEPENDENCE",
      "hint": "Freedom from control by another country; Ghana achieved this on 6th March 1957."
    },
    {
      "word": "EXCRETORY",
      "hint": "The human body system that removes waste products like urine and sweat."
    },
    {
      "word": "MULTIPLICATION",
      "hint": "A mathematical operation of repeated addition."
    }
  ],
  "Grade 7": [
    {
      "word": "PHOTOSYNTHESIS",
      "hint": "The process by which green plants make food using sunlight."
    },
    {
      "word": "ALGORITHM",
      "hint": "A step-by-step procedure for solving a problem in computing."
    },
    {
      "word": "DEMOCRACY",
      "hint": "A system of government by the whole population through elected representatives."
    },
    {
      "word": "HYPOTHESIS",
      "hint": "A proposed scientific explanation made as a starting point for investigation."
    },
    {
      "word": "PUNCTUATION",
      "hint": "Marks such as commas, periods, and colons used in writing."
    }
  ],
  "Grade 8": [
    {
      "word": "PYTHAGOREAN",
      "hint": "Relating to the theorem a² + b² = c² for right-angled triangles."
    },
    {
      "word": "ENTREPRENEURSHIP",
      "hint": "The activity of setting up a business and taking financial risks for profit."
    },
    {
      "word": "CYBERSECURITY",
      "hint": "The practice of protecting computers and networks from digital attacks."
    },
    {
      "word": "PERSONIFICATION",
      "hint": "Giving human characteristics to something non-human."
    },
    {
      "word": "ACCELERATION",
      "hint": "The rate of change of velocity per unit of time."
    }
  ],
  "Grade 9": [
    {
      "word": "TRIGONOMETRY",
      "hint": "Branch of mathematics dealing with sine, cosine, and tangent ratios."
    },
    {
      "word": "SUSTAINABILITY",
      "hint": "Meeting present needs without compromising future generations."
    },
    {
      "word": "QUANTUM",
      "hint": "Next-generation computing using qubits for ultra-fast processing."
    },
    {
      "word": "DEPRECIATION",
      "hint": "A reduction in the value of an asset over time."
    },
    {
      "word": "CONSCIENTIOUS",
      "hint": "Wishing to do one's work or duty well and thoroughly."
    }
  ]
};

const READING_COMPREHENSION = [
  [
    { q: "Which direction does the Volta River flow before reaching the Gulf of Guinea?", opts: ["From the south", "From the east", "From the north", "From the west"], ans: 2 },
    { q: "What does the Akosombo Dam provide?", opts: ["Hydroelectric power", "Road transport", "Gold mining", "Sea fishing"], ans: 0 },
    { q: "How can pupils help protect rivers?", opts: ["Put plastics in drains", "Avoid littering", "Remove shade trees", "Dump waste in water"], ans: 1 }
  ],
  [
    { q: "What should a responsible student do before sharing information online?", opts: ["Verify the information", "Share it immediately", "Ask a stranger for a password", "Ignore its source"], ans: 0 },
    { q: "Which is a good password practice?", opts: ["Use a strong password", "Share it with classmates", "Use the word password", "Post it publicly"], ans: 0 },
    { q: "How should students treat classmates online?", opts: ["With respect", "As strangers to mock", "By sharing private messages", "By spreading rumors"], ans: 0 }
  ],
  [
    { q: "On what date did Ghana gain independence?", opts: ["1 July 1960", "6 March 1957", "6 March 1960", "1 July 1957"], ans: 1 },
    { q: "Ghana was the first sub-Saharan African nation to gain independence from whom?", opts: ["France", "Portugal", "Colonial rule", "Germany"], ans: 2 },
    { q: "What helped Ghana's forebears lay the foundation for the republic?", opts: ["Division and conflict", "Courage, peaceful organization, and unity", "Avoiding organization", "Foreign rule"], ans: 1 }
  ],
  [
    { q: "Which changes affect cocoa and food crop farmers?", opts: ["Changing rainfall and rising temperatures", "Shorter school days", "More ocean tides", "Fewer roads"], ans: 0 },
    { q: "Which practice is part of climate-smart agriculture?", opts: ["Removing all shade trees", "Conserving soil moisture", "Burning every field", "Wasting irrigation water"], ans: 1 },
    { q: "What can climate-smart farming help safeguard?", opts: ["Food security", "Plastic waste", "Traffic flow", "Mining output"], ans: 0 }
  ]
];

module.exports = {
  READING_COMPREHENSION,
  STARTER_COMPUTING_QUESTIONS,
  SPELLING_WORDS,
  generateUniqueTopicQuestions
};
