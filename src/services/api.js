const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
const USE_MOCK = true; // Set to false once the backend API is connected

export async function sendMessage(sessionId, message) {
  if (USE_MOCK) {
    return mockBackendResponse(message);
  }

  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, message })
  });

  if (!response.ok) {
    throw new Error(`Server returned error status ${response.status}`);
  }
  return await response.json();
}

function mockBackendResponse(msg) {
  const text = msg.toLowerCase();

  // 1. Conflict detection flow
  if (text.includes("clash") || (text.includes("acid") && text.includes("diarrhea"))) {
    return {
      type: "conflict",
      message: "Detected a critical physiological clash: Acute Pitta heat (hyperacidity) reported alongside cold digestive collapse (watery diarrhea).",
      tiebreaker: {
        question: "Which acute symptom represents your primary immediate distress?",
        options: ["Upper GI Burning Acidity", "Lower GI Cold Watery Diarrhea"]
      },
      profile: { symptoms: ["burning acidity", "cold watery diarrhea"] }
    };
  }

  // 2. Conflict tiebreaker resolution: Acidity
  if (text.includes("burning acidity")) {
    return {
      type: "recommendation",
      profile: { symptoms: ["acute pitta hyperacidity", "amlapitta"] },
      recommendations: [
        {
          rank: 1,
          herb: "Śatāvarī",
          scientific_name: "Asparagus racemosus Willd.",
          score: 9.6,
          reason: "Sheeta virya (cooling potency) pacifies acute Pitta heat, protects mucosal lining, and normalizes gastric secretion.",
          evidence_trail: [
            "Resolved: Pitta predominant presentation",
            "Mapped Indication: Tikta-Madhura Rasa, Pitta Shamana",
            "Classical Alignment: Charaka Samhita Chikitsasthana 15/45"
          ],
          source: {
            text: "Charaka Samhita",
            chapter: "Chikitsasthana 15",
            reference: "Grahani Dosha Chikitsa, Verse 45"
          }
        }
      ],
      lifestyle: [
        {
          text: "Consume cold infusion of coriander seeds (Dhanyaka Hima) with mishri twice daily.",
          source: "Sushruta Samhita Uttaratantra 45/21"
        }
      ]
    };
  }

  // 3. Conflict tiebreaker resolution: Diarrhea
  if (text.includes("watery diarrhea")) {
    return {
      type: "recommendation",
      profile: { symptoms: ["cold watery diarrhea", "atisara", "vitiated vata"] },
      recommendations: [
        {
          rank: 1,
          herb: "Kuṭaja",
          scientific_name: "Holarrhena antidysenterica Wall.",
          score: 9.7,
          reason: "Potent Kashaya (astringent) and Grahi (absorptive/binding) action specifically designated for acute watery bowel frequency.",
          evidence_trail: [
            "Resolved: Atisara / digestive absorption collapse",
            "Mapped Indication: Pureesh Sangrahaniya",
            "Classical Alignment: Charaka Samhita Sutrasthana 4/15"
          ],
          source: {
            text: "Charaka Samhita",
            chapter: "Sutrasthana 4",
            reference: "Pureesh Sangrahaniya Mahakashaya, Verse 15"
          }
        }
      ],
      lifestyle: [
        {
          text: "Take light gruel prepared with parched rice and roasted cumin water (Manda/Peya).",
          source: "Charaka Samhita Chikitsasthana 19/33"
        }
      ]
    };
  }

  // 4. Branching flow: initial trigger
  if (text.includes("cough") || text.includes("coughg")) {
    if (!text.includes("dry") && !text.includes("productive") && !text.includes("congestion")) {
      return {
        type: "question",
        message: "To identify the doshic balance, could you clarify the nature of your cough?",
        options: ["Dry hacking with throat irritation", "Productive with chest congestion"],
        profile: { symptoms: ["cough (unspecified)"] }
      };
    }
  }

  // 5. Branching resolution: Dry Cough (Vata Kasa)
  if (text.includes("dry hacking") || text.includes("dry cough")) {
    return {
      type: "recommendation",
      profile: { symptoms: ["dry hacking cough", "vata kasa", "throat irritation"] },
      recommendations: [
        {
          rank: 1,
          herb: "Yaṣṭīmadhu",
          scientific_name: "Glycyrrhiza glabra L.",
          score: 9.5,
          reason: "Demulcent, soothing expectorant with Madhura rasa to soften respiratory mucosa and calm dry Vata spasmodic reflexes.",
          evidence_trail: [
            "Reported: Dry Cough & Throat Irritation",
            "Mapped Indication: Kanthya & Kasahara",
            "Classical Text Alignment: Charaka Samhita Sutrasthana 4/13"
          ],
          source: {
            text: "Charaka Samhita",
            chapter: "Sutrasthana 4",
            reference: "Kanthya Mahakashaya, Verse 13"
          }
        }
      ],
      lifestyle: [
        {
          text: "Gargle with warm water infused with Yashtimadhu churna and pure ghee.",
          source: "Charaka Samhita Chikitsasthana 18/62"
        }
      ]
    };
  }

  // 6. Branching resolution: Productive Cough (Kapha Kasa)
  if (text.includes("productive") || text.includes("chest congestion")) {
    return {
      type: "recommendation",
      profile: { symptoms: ["productive cough", "kapha kasa", "chest congestion"] },
      recommendations: [
        {
          rank: 1,
          herb: "Vāsā",
          scientific_name: "Justicia adhatoda L.",
          score: 9.8,
          reason: "Premier classical bronchodilator and mucolytic herb that liquefies stagnant Kapha and clears bronchial obstruction.",
          evidence_trail: [
            "Reported: Productive Cough & Congestion",
            "Mapped Indication: Kasahara, Shwasahara, Chedana",
            "Passes Safety Filter: No active acute hemoptysis",
            "Classical Alignment: Charaka Samhita Chikitsasthana 18/104"
          ],
          source: {
            text: "Charaka Samhita",
            chapter: "Chikitsasthana 18",
            reference: "Kasa Chikitsa Adhyaya, Verse 104"
          }
        },
        {
          rank: 2,
          herb: "Sitopalādi Cūrṇa",
          scientific_name: "Classical Polyherbal Formulation",
          score: 9.2,
          reason: "Enhances respiratory bioavailability and dispels deep-seated chest congestion.",
          evidence_trail: [
            "Reported: Chest Congestion",
            "Classical Alignment: Sharangdhara Samhita Madhyama Khanda 6/134"
          ],
          source: {
            text: "Sharangadhara Samhita",
            chapter: "Madhyama Khanda 6",
            reference: "Verse 134-137"
          }
        }
      ],
      lifestyle: [
        {
          text: "Take 1 teaspoon of raw organic honey mixed with a pinch of black pepper (Maricha) after warm meals.",
          source: "Charaka Samhita Sutrasthana 27/245"
        },
        {
          text: "Steam inhalation with 2-3 drops of Eucalyptus oil or crushed Ajwain seeds twice daily.",
          source: "Bhavaprakasha Samhita Nighantu 12/8"
        }
      ]
    };
  }

  // Default clean flow (Stress/Insomnia/Vata exhaustion)
  return {
    type: "recommendation",
    profile: { symptoms: ["chronic stress", "insomnia", "nervous exhaustion"] },
    recommendations: [
      {
        rank: 1,
        herb: "Aśvagandhā",
        scientific_name: "Withania somnifera Dunal",
        score: 9.4,
        reason: "Matches documented classical indication for mental fatigue, sleep disruption, and Vata grounding.",
        evidence_trail: [
          "Reported: Insomnia & Nervous Exhaustion",
          "Mapped Indication: Balya & Rasayana",
          "Passes Safety Filter: No active pregnancy or hyperthyroidism reported",
          "Classical Text Alignment: Charaka Samhita Sutrasthana 4/16"
        ],
        source: {
          text: "Charaka Samhita",
          chapter: "Sutrasthana 4",
          reference: "Balya Mahakashaya, Verse 16"
        }
      }
    ],
    lifestyle: [
      {
        text: "Drink warm cow's milk infused with a pinch of nutmeg and ghee prior to sleep.",
        source: "Charaka Samhita Sutrasthana 5/90"
      },
      {
        text: "Perform nightly warm sesame oil foot massage (Pada Abhyanga) before 10 PM.",
        source: "Charaka Samhita Chikitsasthana 28/95"
      }
    ]
  };
}