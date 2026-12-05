/**
 * =============================================================================
 * DETECTIVE CONAN: RONDO OF THE BLUE JEWEL — MASTER CASEBOOK DATASET (v32.1)
 * =============================================================================
 * File        : js/guide-data.js
 * Global      : window.CONAN_GUIDE_DATA
 * ROM Source  : 1:1 Verified against English Edition ROM (conan_en_batch2_v73.nds)
 *               MD5: 6C6A762F52A91D4C4161983120C9D95C (346 English script files)
 *
 * ARCHITECTURE & SCHEMA OVERVIEW:
 *   - title / version       : Application title & release version banner (v32.1)
 *   - totalKeywords (232)   : Complete in-game Keyword Casebook across Chapters 1-6
 *   - chapters (8)          : Chronological 100% single-playthrough Walkthrough
 *                             (Prologue, Chapters 1-5, Final Chapter, Epilogue)
 *                             * Embeds hierarchical action trees, inline Keyword
 *                               card triggers, Choice/Writing/Mix/Present/
 *                               Breakthrough visual previews, clickable Location ->
 *                               Background deep-links (bgLinks), and exact ROM-verified
 *                               Special Tool activations (Other -> Tool HUD slot).
 *   - keywords (6 chapters) : All 232 Person/Clue/Quote cards with progressive
 *                             profile/evidence updates synchronized to ALL_INFO_MESS_V67.
 *   - puzzles (24)          : All 24 Puzzle Piece locations (including 6 Missables).
 *   - floorplans (4)        : All 4 Floor Plan Check maps (aligned to v72 N/S/E/W compass).
 *   - memories (6 CGs)      : All 6 Affection Event CGs (+26/+40 point math, >= 50 unlock).
 *   - conanExam (50)        : Complete 5-Set / 50-Question Conan Exam with manga scans.
 *   - moviePuzzles (15)     : Official English movie poster titles (Overlay 2 verified).
 *   - npcCharacters (17)    : Complete supporting NPC cast across Prologue -> Epilogue.
 *   - backgrounds (299)     : All 299 unique Super Full UHD (1024x768) backgrounds extracted
 *                             1:1 from pack/background.pak in conan_en_batch2_v73.nds.
 *                             Story Locations (90) are pinned first per chapter; zero
 *                             technical jargon or out-of-chapter plot spoilers.
 *   - backgrounds (299)     : Also tagged with 4-tier binary-verified ROM origin metadata
 *                             (8 unused_leftover, 4 reused, 15 shared, 272 original).
 *   - funFacts              : Complete byte-for-byte ROM forensics comparison between
 *                             Conan & Kindaichi (2009, C7KJ) and Rondo of the Blue Jewel
 *                             (2011, TKNJ) powering Tab 10 (#tab-funfacts) & Ctrl+K.
 *   - specialTools (8)      : All 8 Special Tools extracted 1:1 from menu/pm_etc.zzz (clean
 *                             transparent PNG cards, 1024x640) and menu/pm_menu_main.zzz[13]
 *                             (clean HUD plates, 384x384, zero Japanese pixel artifacts).
 *
 * MAINTENANCE CONTRACT:
 *   1. Always load js/guide-data.js BEFORE js/casebook-engine.js in index.html.
 *   2. Every image path must resolve locally inside img/ for offline file:// & GitHub Pages.
 *   3. All stepIds, bgIds, and keyword IDs are cross-validated by the Release QA Suite.
 * =============================================================================
 */
window.CONAN_GUIDE_DATA = {
  "title": "Detective Conan: Rondo of the Blue Jewel",
  "version": "v32.1 • Complete 1:1 English Edition Walkthrough & Casebook (Super Full UHD)",
  "totalKeywords": 232,
  "chapters": [
    {
      "id": "ch0",
      "code": "PROLOGUE",
      "title": "Prologue: Android Onimaru",
      "subtitle": "Opening Broadcast, Night Pursuit & Playable Prologue Cutscene Theater",
      "protagonist": "Opening Story",
      "puzzles": [],
      "floorplans": [],
      "memories": [],
      "keywordCount": 0,
      "steps": [
        {
          "id": "c0_1",
          "type": "STORY",
          "loc": "Opening Cutscene",
          "action": "Watch the Opening TV Broadcast & Nighttime Pursuit",
          "detail": "Completely linear opening with zero choices, zero missable Puzzle Pieces, zero Keywords, and zero Logic Point penalties. Watch the opening scenes right here in the interactive Cutscene Theater!",
          "hasPrologueVideo": true,
          "actions": [
            {
              "tag": "STORY",
              "text": "Watch the <strong>Android Onimaru</strong> TV episode intro and the midnight motorcycle chase outside Tokyo Police HQ."
            },
            {
              "tag": "INFO",
              "text": "Completely linear prologue — zero choices, zero missables, and zero penalties."
            }
          ],
          "bgLinks": [
            {
              "label": "Opening Cutscene",
              "bgId": "bg_200",
              "bgName": "The Professor's Tragedy",
              "ch": "ch0"
            }
          ]
        }
      ]
    },
    {
      "id": "ch1",
      "code": "CHAPTER 1",
      "title": "Chapter 1: The Fallen Hero",
      "subtitle": "Studio Murder of Katsuragi Touma — 38 Keywords, 4 Puzzle Pieces & 3 Heart-Up Choices (+26 pts each)",
      "protagonist": "Edogawa Conan",
      "puzzles": [
        1,
        2,
        3,
        4
      ],
      "floorplans": [],
      "memories": [
        "ev1"
      ],
      "keywordCount": 38,
      "steps": [
        {
          "id": "c1_01",
          "type": "TALK",
          "loc": "School Route",
          "action": "School Route Opening & First Conversations",
          "detail": "Note: You MUST talk to Haibara Ai before the Detective Boys topic unlocks. Look on School Route is optional flavour text only.",
          "keywordsUnlocked": [
            "k1_01",
            "k1_02",
            "k1_03",
            "k1_04",
            "k1_05",
            "k1_06"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Chapter start auto-unlocks <strong>6 core Profiles</strong> (Conan, Ran, Kogorou, Agasa, Detective Boys, Haibara).",
              "inlineKws": [
                "k1_01",
                "k1_02",
                "k1_03",
                "k1_04",
                "k1_05",
                "k1_06"
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Haibara Ai</strong> (mandatory first before Detective Boys topic unlocks)."
            },
            {
              "tag": "TALK",
              "text": "<strong>Detective Boys</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'Why Drop Off?'</strong>"
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "School Route",
              "bgId": "bg_044",
              "bgName": "School Route",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_02",
          "type": "CHOICE",
          "loc": "School Route",
          "action": "Choose Where to Head Next",
          "branchNote": "NO IMPACT ON 100% COMPLETION: Both routes automatically go to Agasa's House with zero effect on Logic Points, Keywords, or Affection. 'Mouri Agency' plays a short extra gag before Genta insists on watching Onimaru at Prof. Agasa's; 'Agasa's House' is faster.",
          "actions": [
            {
              "tag": "CHOICE",
              "text": "Prompt <em>'Where to go?'</em>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "Pick <strong>EITHER</strong> <strong>'Mouri Agency'</strong> or <strong>'Agasa's House'</strong>."
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "School Route",
              "bgId": "bg_044",
              "bgName": "School Route",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_03",
          "type": "TALK",
          "loc": "Agasa's House",
          "action": "Receive the AGATHA Communicator at Agasa's House",
          "detail": "Talking to Prof. Agasa first is mandatory before Haibara agrees to cover for Conan so he can head to Mouri Agency.",
          "actions": [
            {
              "tag": "TALK",
              "text": "<strong>Prof. Agasa</strong> first &rarr; receive the <strong>AGATHA Comm. Unit</strong>."
            },
            {
              "tag": "TALK",
              "text": "<strong>Haibara Ai</strong> &rarr; she agrees to cover for Conan."
            }
          ],
          "bgLinks": [
            {
              "label": "Agasa's House",
              "bgId": "bg_003",
              "bgName": "Agasa's House",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_04",
          "type": "CHOICE",
          "loc": "Mouri Agency",
          "action": "Question Kogorou About Onimaru",
          "detail": "Do NOT pick 'Watch Kamen Yaiba' or 'Watch Onimaru Too' — both cost Logic Points (-4 pts).",
          "actions": [
            {
              "tag": "TALK",
              "text": "<strong>Mouri Ran</strong> first."
            },
            {
              "tag": "TALK",
              "text": "<strong>Mouri Kogorou</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'What to ask?'</em> &rarr; Pick <strong>'Check Onimaru File'</strong> (avoid both TV options: -4 Logic Pts).",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Check Onimaru File",
                    "img": "img/deductions/choice_c1_04_0.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Mouri Agency",
              "bgId": "bg_000",
              "bgName": "Mouri Agency",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_05",
          "type": "PUZZLE",
          "loc": "Mouri Agency",
          "puzzleId": 1,
          "action": "Search Mouri Agency for Puzzle Piece #1 & Onimaru Clippings",
          "detail": "Reading the clippings unlocks Katsuragi Touma's profile and advances the story. Window, Sofa, and TV are optional Look spots.",
          "keywordsUnlocked": [
            "k1_07"
          ],
          "actions": [
            {
              "tag": "LOOK",
              "text": "Inspect <strong>Mouri Agency</strong> (2 spots):",
              "children": [
                {
                  "tag": "PUZZLE",
                  "text": "Tap the <strong>tall filing cabinet behind the sofa</strong> &rarr; <strong>PUZZLE PIECE #1</strong>!"
                },
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>right-hand clipping shelf</strong> to read Kogorou's Onimaru clippings (triggers Katsuragi Touma's arrival).",
                  "inlineKws": [
                    "k1_07"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Mouri Agency",
              "bgId": "bg_000",
              "bgName": "Mouri Agency",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_06",
          "type": "TALK",
          "loc": "Mouri Agency",
          "action": "Interview Katsuragi Touma at Mouri Agency",
          "detail": "Updates Katsuragi Touma's profile (Stage 2) and triggers the nighttime Onimaru murder news cutscene.",
          "actions": [
            {
              "tag": "TALK",
              "text": "<strong>Katsuragi Touma</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Request'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'Who Is Onimaru?'</strong> (updates profile &amp; triggers nighttime news cutscene)"
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Mouri Agency",
              "bgId": "bg_000",
              "bgName": "Mouri Agency",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_07",
          "type": "LOOK",
          "loc": "Mouri Agency (Next Morning)",
          "action": "Next Morning TV News & Studio Departure",
          "detail": "Last chance to grab Puzzle Piece #1 from the tall filing cabinet if you missed it yesterday.",
          "actions": [
            {
              "tag": "LOOK",
              "text": "Inspect <strong>Mouri Agency</strong>:",
              "children": [
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>TV</strong> to watch the Eir Pharma PR Chief murder report (mandatory)."
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Mouri Kogorou</strong> (twice)",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "View live studio press broadcast"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'About This Case'</strong>"
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Mouri Ran</strong> to depart for the studio."
            }
          ],
          "bgLinks": [
            {
              "label": "Mouri Agency (Next Morning)",
              "bgId": "bg_000",
              "bgName": "Mouri Agency",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_08",
          "type": "TALK",
          "loc": "Studio Side Gate",
          "action": "Spot the Two Foreigners at Studio Side Gate",
          "detail": "Optional: tap Look on the two foreigners before talking to Haibara.",
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Studio Side Gate</strong> (past the Main Gate press crowd)",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Haibara Ai</strong> to discuss the two tense foreigners."
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Studio Side Gate",
              "bgId": "bg_008",
              "bgName": "Studio Side Gate",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_09",
          "type": "TALK",
          "loc": "Set Overview",
          "action": "Meet Cast & Crew on Set Overview",
          "detail": "Triggers the commemorative Group Photo with Onimaru, the stunt shoot, and Katsuragi's fatal fall backstage.",
          "keywordsUnlocked": [
            "k1_08",
            "k1_09",
            "k1_10"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Meet actress <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_08\"><strong>Kaedeno Momiji</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> &amp; AD <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_09\"><strong>Kawada Yumi</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
              "inlineKws": [
                "k1_08",
                "k1_09"
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Mouri Ran</strong> (or <strong>Kawada Yumi</strong>)."
            },
            {
              "tag": "TALK",
              "text": "<strong>Kawada Yumi</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About Katsuragi'</strong> (triggers Group Photo &amp; fatal stunt fall)",
                  "inlineKws": [
                    "k1_10"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Set Overview",
              "bgId": "bg_014",
              "bgName": "Set Overview",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_10",
          "type": "PUZZLE",
          "loc": "Backstage",
          "puzzleId": 4,
          "action": "Inspect Backstage Crime Scene & Grab Puzzle Piece #4",
          "detail": "Studio Fan and Steel Beam are optional Look checks here. Finishing both Staff topics unlocks 'Fall Stunt Plan' and updates Katsuragi's profile.",
          "keywordsUnlocked": [
            "k1_11",
            "k1_12",
            "k1_13"
          ],
          "actions": [
            {
              "tag": "LOOK",
              "text": "Inspect <strong>Backstage</strong> (mandatory before Talk — 2 spots):",
              "children": [
                {
                  "tag": "PUZZLE",
                  "text": "Tap the <strong>deflated crash mat</strong> under Katsuragi &rarr; <strong>PUZZLE PIECE #4</strong>!",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Why is it cut?'</em> &rarr; Pick <strong>'It was pre-cut'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: It was pre-cut",
                        "img": "img/deductions/choice_c1_10_1.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ],
                  "inlineKws": [
                    "k1_13"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>caved-in Onimaru suit chest</strong> on Katsuragi's body.",
                  "inlineKws": [
                    "k1_12"
                  ]
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Staff</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Mat'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'Fall Stunt Plan'</strong>",
                  "inlineKws": [
                    "k1_11"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Backstage",
              "bgId": "bg_016",
              "bgName": "Backstage",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_11",
          "type": "CHOICE",
          "loc": "Set Overview -> Green Room",
          "action": "Green Room Deduction — Accident or Murder?",
          "detail": "Note: Only 'Broken Suit' advances the scene here! Presenting 'Cut in the Mat' gives a gentle hint asking you to pick another odd clue.",
          "keywordsUnlocked": [
            "k1_14",
            "k1_15"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Meet Producer <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_14\"><strong>Shibata Daisuke</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> &amp; Veteran <strong>Det. Akamine</strong> on Set Overview, then enter Green Room.",
              "inlineKws": [
                "k1_14",
                "k1_15"
              ]
            },
            {
              "tag": "CHOICE",
              "text": "Prompt <em>'Katsuragi's death:'</em> &rarr; Pick <strong>'It was murder'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: It was murder",
                "img": "img/deductions/choice_c1_11_2.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "PRESENT",
              "text": "Prompt <em>'What doesn't fit an accident...?'</em> &rarr; Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_12\"><strong>'Broken Suit'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
              "visual": {
                "type": "PRESENT",
                "title": "Present CLUE: Broken Suit",
                "img": "img/deductions/present_c1_11_k1_12.jpg",
                "note": "Select 'Broken Suit' and tap OK."
              }
            }
          ],
          "bgLinks": [
            {
              "label": "Set Overview",
              "bgId": "bg_014",
              "bgName": "Set Overview",
              "ch": "ch1"
            },
            {
              "label": "Green Room",
              "bgId": "bg_011",
              "bgName": "Green Room",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_12",
          "type": "KEYWORD",
          "loc": "Backstage & Upper Set",
          "action": "Forensic Talk & 4 Backstage Deductions",
          "detail": "You can present 'Broken Suit' and 'Cut in the Mat' in either order; both choices follow immediately after their respective clue.",
          "keywordsUnlocked": [
            "k1_16"
          ],
          "actions": [
            {
              "tag": "TALK",
              "text": "<strong>Det. Akamine</strong> (exhaust all 5 topics)",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Body'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'Broken Suit'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'Time of Death'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Scene'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'Accident or Murder'</strong>"
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Det. Shimura</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'Cut in the Mat'</strong>"
                }
              ],
              "inlineKws": [
                "k1_16"
              ]
            },
            {
              "tag": "PRESENT",
              "text": "Deduction 1 &rarr; Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_12\"><strong>'Broken Suit'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'Why the chest?'</em> &rarr; Pick <strong>'It was weakened'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: It was weakened",
                    "img": "img/deductions/choice_c1_12_3.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ],
              "visual": {
                "type": "PRESENT",
                "title": "Present CLUE: Broken Suit",
                "img": "img/deductions/present_c1_12_k1_12.jpg",
                "note": "Select 'Broken Suit' and tap OK."
              }
            },
            {
              "tag": "PRESENT",
              "text": "Deduction 2 &rarr; Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_13\"><strong>'Cut in the Mat'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'Where is max load?'</em> &rarr; Pick <strong>'The edges'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: The edges",
                    "img": "img/deductions/choice_c1_12_4.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ],
              "visual": {
                "type": "PRESENT",
                "title": "Present CLUE: Cut in the Mat",
                "img": "img/deductions/present_c1_12_k1_13.jpg",
                "note": "Select 'Cut in the Mat' and tap OK."
              }
            }
          ],
          "bgLinks": [
            {
              "label": "Backstage",
              "bgId": "bg_016",
              "bgName": "Backstage",
              "ch": "ch1"
            },
            {
              "label": "Upper Set",
              "bgId": "bg_015",
              "bgName": "Upper Set",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_13",
          "type": "CHOICE",
          "loc": "Staff Lounge",
          "action": "Question Stuntman Komiya & Staff in Staff Lounge",
          "detail": "Unlocks Komiya Masaru's profile and the 'Katsuragi's Early Arrival' quote.",
          "keywordsUnlocked": [
            "k1_17",
            "k1_18"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Staff Lounge</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Komiya Masaru</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Tie to Katsuragi'</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'Their relation?'</em> &rarr; Pick <strong>'Komiya is senior'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: Komiya is senior",
                            "img": "img/deductions/choice_c1_13_5.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ],
                      "inlineKws": [
                        "k1_18"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Where Were You?'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k1_17"
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Staff</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Katsuragi Today'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Something Rare'</strong>"
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Staff Lounge",
              "bgId": "bg_018",
              "bgName": "Staff Lounge",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_14",
          "type": "PUZZLE",
          "loc": "Guard Booth",
          "puzzleId": 2,
          "action": "Check Guard Booth Logbook & Grab Puzzle Piece #2",
          "detail": "Confirms Shibata arrived 1st and Katsuragi arrived 2nd in his Onimaru suit (updates 'Katsuragi's Early Arrival' and unlocks 'Shibata Arrived First').",
          "keywordsUnlocked": [
            "k1_19"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Guard Booth</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Guard Booth</strong>:",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>sign-in logbook on the far-left counter</strong> &rarr; <strong>PUZZLE PIECE #2</strong>!",
                      "inlineKws": [
                        "k1_19"
                      ]
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Security Guard</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'What to ask?'</em> &rarr; Pick <strong>'Katsuragi's time'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Katsuragi's time",
                        "img": "img/deductions/choice_c1_14_6.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Guard Booth",
              "bgId": "bg_009",
              "bgName": "Guard Booth",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_15",
          "type": "TALK",
          "loc": "Hallway -> Upper Set -> Set Overview -> Near Green Room",
          "action": "Studio Witness Sweep (4 Locations in Order)",
          "detail": "Exhausting Kaedeno's 'Mark on Hands' unlocks 'Kaedeno's Makeup'. Visiting Near Green Room logs both Foreign Woman and Foreign Man.",
          "keywordsUnlocked": [
            "k1_20",
            "k1_21",
            "k1_22"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Kawada Yumi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Why She's Here'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Where We Are'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Upper Set</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Kaedeno Momiji</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Changed Script'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Tie to Katsuragi'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Mark on Hands'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k1_20"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Set Overview</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Shibata Daisuke</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Katsuragi'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Kept on Your Toes'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Kaedeno'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Komiya'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Near Green Room</strong> &rarr; spot the two foreigners, then return to <strong>Green Room</strong>.",
              "inlineKws": [
                "k1_21",
                "k1_22"
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Hallway",
              "bgId": "bg_012",
              "bgName": "Hallway",
              "ch": "ch1"
            },
            {
              "label": "Upper Set",
              "bgId": "bg_015",
              "bgName": "Upper Set",
              "ch": "ch1"
            },
            {
              "label": "Set Overview",
              "bgId": "bg_014",
              "bgName": "Set Overview",
              "ch": "ch1"
            },
            {
              "label": "Near Green Room",
              "bgId": "bg_010",
              "bgName": "Near Green Room",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_16",
          "type": "HEART",
          "loc": "Green Room -> Upper Set",
          "heartId": "ev1_0",
          "eventId": "ev1",
          "action": "Partner Select #1 & Heart-Up #1 (Ran)",
          "detail": "CRITICAL: You MUST pick Ran as your Partner here so Heart-Up #1 triggers! Also unlocks the 'Alone on Set' clue.",
          "keywordsUnlocked": [
            "k1_23"
          ],
          "actions": [
            {
              "tag": "PARTNER",
              "text": "Partner Select #1 (Green Room) &rarr; Pick <strong>MOURI RAN</strong>!"
            },
            {
              "tag": "MOVE",
              "text": "<strong>Upper Set</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Upper Set</strong>:",
                  "children": [
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>painted backdrop / hiding spot</strong> to talk with Ran."
                    }
                  ],
                  "inlineKws": [
                    "k1_23"
                  ]
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #1 (Ran) &rarr; <em>'Your reply?'</em>: select <strong>'Answer seriously'</strong> (<strong>+26 Affection</strong>)!"
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: Answer seriously",
            "img": "img/deductions/aff_ev1_0.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Green Room",
              "bgId": "bg_011",
              "bgName": "Green Room",
              "ch": "ch1"
            },
            {
              "label": "Upper Set",
              "bgId": "bg_015",
              "bgName": "Upper Set",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_17",
          "type": "PUZZLE",
          "loc": "Backstage -> Prefab Warehouse",
          "puzzleId": 3,
          "action": "Beam Scratch, Warehouse Suits & Puzzle Piece #3",
          "detail": "Completes all 4/4 Puzzle Pieces in Chapter 1! Unlocks 'Beam Scratch', 'Custom-Fitted Suits', and 'Close-Up Suit'. Return to Green Room afterward.",
          "keywordsUnlocked": [
            "k1_24",
            "k1_25",
            "k1_26"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Backstage</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Backstage</strong>:",
                  "children": [
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>UPPER STEEL BEAM</strong> to find rope scrapes (<em>Beam Scratch</em>).",
                      "inlineKws": [
                        "k1_24"
                      ]
                    }
                  ]
                },
                {
                  "tag": "TOOL",
                  "text": "When the bottom-right <code>Other</code> button transforms into <code>Suspend.</code> (<em>'Suspenders'</em>), tap <strong>Elastic Suspenders</strong> to climb the upper steel beam and inspect the scuff marks.",
                  "toolId": "tool_suspenders",
                  "toolName": "Elastic Suspenders",
                  "toolPlate": "Suspend.",
                  "toolCardImg": "img/tools/tool_suspenders_card.png",
                  "toolPlateImg": "img/tools/tool_suspenders_plate.png"
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Prefab Warehouse</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Prefab Warehouse</strong> (3 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Lower-right <strong>plastic drawer box</strong> &rarr; <strong>PUZZLE PIECE #3</strong>!"
                    },
                    {
                      "tag": "SPOT",
                      "text": "<strong>Clothing rack of Onimaru suits</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'About their suits:'</em> &rarr; Pick <strong>'Can't swap suits'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: Can't swap suits",
                            "img": "img/deductions/choice_c1_17_7.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ],
                      "inlineKws": [
                        "k1_25",
                        "k1_26"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "<strong>Storage shelf</strong> &rarr; spot the shock-absorbing rope, then return to <strong>Green Room</strong>."
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Backstage",
              "bgId": "bg_016",
              "bgName": "Backstage",
              "ch": "ch1"
            },
            {
              "label": "Prefab Warehouse",
              "bgId": "bg_013",
              "bgName": "Prefab Warehouse",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_18",
          "type": "KEYWORD",
          "loc": "Green Room -> Hallway -> Staff Lounge -> Guard Booth",
          "action": "Partner Select #2, Fingerprints & Komiya's Confession",
          "detail": "Note: You can also visit Set Overview (Staff: 'Prep for Changes') and Prefab Warehouse (Staff: 'About the Suits', 'About Maintenance') for extra flavour before heading to Main Gate.",
          "keywordsUnlocked": [
            "k1_27",
            "k1_28",
            "k1_29",
            "k1_30"
          ],
          "actions": [
            {
              "tag": "TOOL",
              "text": "In the <strong>Green Room</strong>, when <code>Other</code> transforms into <code>Comm.</code> (<em>'AGATHA Comm. Unit'</em>), tap <strong>AGATHA Comm.</strong> to call <strong>Prof. Agasa</strong> so he can analyze the beam scuff and the frayed rope.",
              "toolId": "tool_agatha",
              "toolName": "AGATHA Comm.",
              "toolPlate": "Comm.",
              "toolCardImg": "img/tools/tool_agatha_card.png",
              "toolPlateImg": "img/tools/tool_agatha_plate.png"
            },
            {
              "tag": "INFO",
              "text": "Prof. Agasa confirms the <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_27\"><strong>Safety Rope</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> test in Green Room.",
              "inlineKws": [
                "k1_27"
              ]
            },
            {
              "tag": "PARTNER",
              "text": "Partner Select #2 &rarr; Pick <strong>MOURI RAN</strong>!"
            },
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Shimura</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Suit'</strong>",
                      "inlineKws": [
                        "k1_28"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Whose Prints?'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Mat'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Staff Lounge</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Komiya Masaru</strong>",
                  "children": [
                    {
                      "tag": "PRESENT",
                      "text": "Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_28\"><strong>'Suit Fingerprints'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present CLUE: Suit Fingerprints",
                        "img": "img/deductions/present_c1_18_k1_28.jpg",
                        "note": "Select 'Suit Fingerprints' and tap OK."
                      },
                      "inlineKws": [
                        "k1_28"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Suit Sabotage'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Why Sabotage It?'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Mat Sabotage'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Crime Time Alibi'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k1_29",
                    "k1_30"
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Staff</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Shibata'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Shibata's Actions'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Guard Booth</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Security Guard</strong>",
                  "children": [
                    {
                      "tag": "PRESENT",
                      "text": "Present Person: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_14\"><strong>'Shibata Daisuke'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present PERSON: Shibata Daisuke",
                        "img": "img/deductions/present_c1_18_k1_14.jpg",
                        "note": "Select 'Shibata Daisuke' and tap OK."
                      }
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Green Room",
              "bgId": "bg_011",
              "bgName": "Green Room",
              "ch": "ch1"
            },
            {
              "label": "Hallway",
              "bgId": "bg_012",
              "bgName": "Hallway",
              "ch": "ch1"
            },
            {
              "label": "Staff Lounge",
              "bgId": "bg_018",
              "bgName": "Staff Lounge",
              "ch": "ch1"
            },
            {
              "label": "Guard Booth",
              "bgId": "bg_009",
              "bgName": "Guard Booth",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_19",
          "type": "HEART",
          "loc": "Studio Main Gate",
          "heartId": "ev1_1",
          "eventId": "ev1",
          "action": "Heart-Up #2 at Studio Main Gate (Ran)",
          "detail": "Make sure to pick 'Having a meeting?' to earn +26 Affection with Ran.",
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Studio Main Gate</strong> (with Ran as Partner)",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Mouri Ran</strong>",
                  "children": [
                    {
                      "tag": "HEART",
                      "text": "Heart-Up #2 (Ran) &rarr; <em>'Your reply?'</em>: select <strong>'Having a meeting?'</strong> (<strong>+26 Affection</strong>; total <strong>52 &ge; 50</strong>!)."
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Return to <strong>Green Room</strong>."
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: Having a meeting?",
            "img": "img/deductions/aff_ev1_1.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Studio Main Gate",
              "bgId": "bg_006",
              "bgName": "Studio Main Gate",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_20",
          "type": "HEART",
          "loc": "Green Room",
          "heartId": "ev1_2",
          "eventId": "ev1",
          "action": "Heart-Up #3 in Green Room & Partner Select #3",
          "detail": "Event CG #1 is 100% locked in once Affection reaches 50+ pts (2 of 3 Heart-Ups). Partner Select #3 only changes minor investigation banter in Hallway/Set/Lounge/Backstage.",
          "actions": [
            {
              "tag": "HEART",
              "text": "Heart-Up #3 (Ran, Green Room) &rarr; <em>'Your reply?'</em>: select <strong>'Of course!'</strong> (<strong>+26 Affection</strong>; total <strong>78/78</strong>)."
            },
            {
              "tag": "PARTNER",
              "text": "Partner Select #3 &rarr; Pick <strong>ANY partner</strong> you like! Once you already have <strong>50+ Affection</strong> (2 of 3 Heart-Ups), Ran will still appear in the Prefab Warehouse to unlock Event CG #1 regardless of who you pick here."
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: Of course!",
            "img": "img/deductions/aff_ev1_2.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Green Room",
              "bgId": "bg_011",
              "bgName": "Green Room",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_21",
          "type": "KEYWORD",
          "loc": "Hallway -> Set Overview -> Staff Lounge -> Backstage",
          "action": "Confront Kawada, Keyword Mix Shibata & Check Backstage",
          "detail": "Unlocks all remaining Quotes & Clues from Kawada, Shibata, Staff, and the Two Foreigners before returning to Green Room!",
          "keywordsUnlocked": [
            "k1_31",
            "k1_32",
            "k1_34",
            "k1_33",
            "k1_35",
            "k1_36"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Kawada Yumi</strong>",
                  "children": [
                    {
                      "tag": "PRESENT",
                      "text": "Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_13\"><strong>'Cut in the Mat'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present CLUE: Cut in the Mat",
                        "img": "img/deductions/present_c1_21_k1_13.jpg",
                        "note": "Select 'Cut in the Mat' and tap OK."
                      }
                    },
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Reason to suspect?'</em> &rarr; Pick <strong>'Carries a blade'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Carries a blade",
                        "img": "img/deductions/choice_c1_21_8.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    },
                    {
                      "tag": "PRESENT",
                      "text": "Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_30\"><strong>'Komiya Saw Kawada'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present QUOTE: Komiya Saw Kawada",
                        "img": "img/deductions/present_c1_21_k1_30.jpg",
                        "note": "Select 'Komiya Saw Kawada' and tap OK."
                      }
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Mat Sabotage'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Why Sabotage It?'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'After Sabotaging'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k1_31",
                    "k1_32"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Set Overview</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Shibata Daisuke</strong>",
                  "children": [
                    {
                      "tag": "MIX",
                      "text": "Keyword Mix: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_18\"><strong>'Katsuragi's Early Arrival'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> + <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_19\"><strong>'Shibata Arrived First'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "MIX",
                        "title": "Keyword Mix: Katsuragi's Early Arrival + Shibata Arrived First",
                        "img": "img/deductions/mix_ch1.jpg",
                        "note": "Combine Katsuragi's Early Arrival + Shibata Arrived First to unlock Shibata's Private Mtg."
                      },
                      "inlineKws": [
                        "k1_35"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'During the Shoot'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k1_34",
                    "k1_33"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Staff Lounge</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Staff</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Shibata'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Backstage</strong> &rarr; encounter the Two Foreigners, then return to <strong>Green Room</strong>.",
              "inlineKws": [
                "k1_36"
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Hallway",
              "bgId": "bg_012",
              "bgName": "Hallway",
              "ch": "ch1"
            },
            {
              "label": "Set Overview",
              "bgId": "bg_014",
              "bgName": "Set Overview",
              "ch": "ch1"
            },
            {
              "label": "Staff Lounge",
              "bgId": "bg_018",
              "bgName": "Staff Lounge",
              "ch": "ch1"
            },
            {
              "label": "Backstage",
              "bgId": "bg_016",
              "bgName": "Backstage",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_22",
          "type": "MEMORY",
          "loc": "Green Room -> Prefab Warehouse",
          "action": "Unlock Event CG #1 & Find the Harness",
          "detail": "After finding the Harness (37/38 Keywords so far; #38 unlocks right after the Showdown!), select 'Deduction Ready' / move to Set Overview to launch the Sleeping Kogorou Showdown.",
          "unlockEventId": "ev1",
          "keywordsUnlocked": [
            "k1_37"
          ],
          "actions": [
            {
              "tag": "PRESENT",
              "text": "In <strong>Green Room</strong> &rarr; Prompt <em>'Proof linking the suit and rope?'</em>: Present Clue <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_10\"><strong>'Group Photo'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
              "visual": {
                "type": "PRESENT",
                "title": "Present CLUE: Group Photo",
                "img": "img/deductions/present_c1_22_k1_10.jpg",
                "note": "Select 'Group Photo' and tap OK."
              }
            },
            {
              "tag": "MOVE",
              "text": "<strong>Prefab Warehouse</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Prefab Warehouse</strong>:",
                  "children": [
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>cardboard boxes on the back shelf</strong> to uncover the <strong>Harness</strong>.",
                      "inlineKws": [
                        "k1_37"
                      ]
                    }
                  ]
                },
                {
                  "tag": "CG",
                  "text": "With Affection &ge; 50, <strong>Event CG #1 (Conan &amp; Ran)</strong> unlocks automatically right here!"
                }
              ]
            },
            {
              "tag": "TOOL",
              "text": "Once all studio clues are gathered (at <strong>Prefab Warehouse</strong> or any studio room), tap <code>Other</code> &rarr; <strong>Stun-Gun Wristwatch</strong> (<code>Watch</code>) to launch the Sleeping Kogorou Showdown.",
              "toolId": "tool_wristwatch",
              "toolName": "Stun-Gun Wristwatch",
              "toolPlate": "Watch",
              "toolCardImg": "img/tools/tool_wristwatch_card.png",
              "toolPlateImg": "img/tools/tool_wristwatch_plate.png"
            }
          ],
          "bgLinks": [
            {
              "label": "Green Room",
              "bgId": "bg_011",
              "bgName": "Green Room",
              "ch": "ch1"
            },
            {
              "label": "Prefab Warehouse",
              "bgId": "bg_013",
              "bgName": "Prefab Warehouse",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_23",
          "type": "REBUTTAL",
          "loc": "Set Overview (Sleeping Kogorou Showdown)",
          "action": "Sleeping Kogorou Showdown — Expose the Studio Killer",
          "flowchart": {
            "id": "fc1",
            "title": "Chapter 1 — Full Case Flowchart (14 Cards)",
            "img": "img/flowchart/flowchart_ch1.png"
          },
          "substeps": [
            "Present Keyword ('Proof Kaedeno is not the culprit?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_20\"><strong>Kaedeno's Makeup</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Choice ('Katsuragi was...?'): <strong>Already dead</strong>.",
            "Present Keyword ('Where was his body hidden?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_13\"><strong>Cut in the Mat</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Choice ('Where's the blood?'): <strong>Soaked into suit</strong>.",
            "Present Keyword ('Proof of a safe & quick landing:'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_27\"><strong>Safety Rope</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> OR <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_26\"><strong>Close-Up Suit</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> OR <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_37\"><strong>Harness</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (any of the 3 accepted).",
            "Present Keyword ('Proof of where the rope was tied:'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_24\"><strong>Beam Scratch</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Choice ('Why enough time?'): <strong>All crew out front</strong>.",
            "Name the Culprit ('Who is the killer?'): Present Person <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_14\"><strong>Shibata Daisuke</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span>.",
            "Rebuttal #1 ('Find flaw!'): Object to Line #8: <em>'Komiya wore the spare to pose!!'</em> -> Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_25\"><strong>Custom-Fitted Suits</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Choice ('When was Katsuragi killed?'): <strong>This morning</strong>.",
            "Present Keyword ('Quote proving time to kill Katsuragi?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_34\"><strong>Shibata's Private Meeting</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Choice ('Shibata did what?'): <strong>Exploited them</strong>.",
            "Present Keywords ('1st & 2nd quotes proving he altered traps:'): Present <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_29\"><strong>Suit Tamper Truth (Komiya)</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> AND <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_31\"><strong>Mat Tamper Truth (Kawada)</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (either order).",
            "Rebuttal #2 ('Find flaw!'): Object to Line #7: <em>'Proof I was on set when I wasn't?!'</em> -> Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_33\"><strong>Shibata Knew Guests</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Final Proof (\"What proved he was 'still alive'?\"): Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_10\"><strong>Group Photo</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>!"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Follow all 15 showdown answers below in exact order for zero Logic Point loss:"
            }
          ],
          "substepVisuals": {
            "0": {
              "type": "PRESENT",
              "title": "Present CLUE: Kaedeno's Makeup",
              "img": "img/deductions/present_c1_23_sub0_k1_20.jpg",
              "note": "Select 'Kaedeno's Makeup' and tap OK."
            },
            "1": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Already dead",
              "img": "img/deductions/choice_c1_23_sub1.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "2": {
              "type": "PRESENT",
              "title": "Present CLUE: Cut in the Mat",
              "img": "img/deductions/present_c1_23_sub2_k1_13.jpg",
              "note": "Select 'Cut in the Mat' and tap OK."
            },
            "3": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Soaked into suit",
              "img": "img/deductions/choice_c1_23_sub3.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "4": {
              "type": "PRESENT",
              "title": "Present CLUE: Safety Rope",
              "img": "img/deductions/present_c1_23_sub4_k1_27.jpg",
              "note": "Select 'Safety Rope' and tap OK."
            },
            "5": {
              "type": "PRESENT",
              "title": "Present CLUE: Beam Scratch",
              "img": "img/deductions/present_c1_23_sub5_k1_24.jpg",
              "note": "Select 'Beam Scratch' and tap OK."
            },
            "6": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: All crew out front",
              "img": "img/deductions/choice_c1_23_sub6.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "7": {
              "type": "PRESENT",
              "title": "Present PERSON: Shibata Daisuke",
              "img": "img/deductions/present_c1_23_sub7_k1_14.jpg",
              "note": "Select 'Shibata Daisuke' and tap OK."
            },
            "8": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough QUOTE: Custom-Fitted Suits",
              "img": "img/deductions/break_c1_23_sub8_k1_25.jpg",
              "note": "Select 'Custom-Fitted Suits' and tap OK."
            },
            "9": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: This morning",
              "img": "img/deductions/choice_c1_23_sub9.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "10": {
              "type": "PRESENT",
              "title": "Present QUOTE: Shibata's Private Meeting",
              "img": "img/deductions/present_c1_23_sub10_k1_34.jpg",
              "note": "Select 'Shibata's Private Meeting' and tap OK."
            },
            "11": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Exploited them",
              "img": "img/deductions/choice_c1_23_sub11.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "12": {
              "type": "PRESENT",
              "title": "Present QUOTE: Suit Tamper Truth (Komiya)",
              "img": "img/deductions/present_c1_23_sub12_k1_29.jpg",
              "note": "Select 'Suit Tamper Truth (Komiya)' and tap OK."
            },
            "13": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough QUOTE: Shibata Knew Guests",
              "img": "img/deductions/break_c1_23_sub13_k1_33.jpg",
              "note": "Select 'Shibata Knew Guests' and tap OK."
            },
            "14": {
              "type": "PRESENT",
              "title": "Present CLUE: Group Photo",
              "img": "img/deductions/present_c1_23_sub14_k1_10.jpg",
              "note": "Select 'Group Photo' and tap OK."
            }
          },
          "bgLinks": [
            {
              "label": "Set Overview (Sleeping Kogorou Showdown)",
              "bgId": "bg_014",
              "bgName": "Set Overview",
              "ch": "ch1"
            }
          ]
        },
        {
          "id": "c1_24",
          "type": "MINIGAME",
          "loc": "Avenue (Chase Scene)",
          "action": "Save First! Then Clear Turbo Skateboard Chase #1 (Keyword #38)",
          "detail": "Clearing Turbo Skateboard Chase #1 unlocks Solar Skateboard (38/38 Keywords), wrapping up Chapter 1 with 4/4 Puzzle Pieces and Event CG #1!",
          "keywordsUnlocked": [
            "k1_38"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "<strong>SAVE BEFORE STARTING:</strong> Right after the Showdown, when Onimaru flees and the command menu opens (with <strong>'Other'</strong> changed to <strong><code>Board</code> (<strong>Turbo-Engine Skateboard</strong>)</strong>), <strong>open the Menu and SAVE your game first</strong> before tapping <code>Board</code> (<strong>Turbo-Engine Skateboard</strong>)!"
            },
            {
              "tag": "MINIGAME",
              "text": "Tap <strong><code>Board</code> (<strong>Turbo-Engine Skateboard</strong>)</strong> and <strong>CLEAR the Turbo Skateboard Chase</strong> to catch up to Onimaru!"
            },
            {
              "tag": "INFO",
              "text": "<strong>NO AUTO-RETRY WARNING (Missable Keyword #38):</strong> If time runs out, there is <em>no Retry prompt</em> — the story moves on immediately and you permanently miss Keyword #38 (<button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k1_38\"><strong>Solar Skateboard</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>), leaving Chapter 1 stuck at 37/38. If you fall behind mid-chase, press <strong>START &rarr; Restart Stage</strong> before the timer hits 0, or reload your Save!",
              "inlineKws": [
                "k1_38"
              ]
            },
            {
              "tag": "TOOL",
              "text": "Right after saving, tap <code>Other</code> &rarr; <strong>Turbo-Engine Skateboard</strong> (<code>Board</code>) to launch Turbo Skateboard Chase #1!",
              "toolId": "tool_skateboard",
              "toolName": "Turbo-Engine Skateboard",
              "toolPlate": "Board",
              "toolCardImg": "img/tools/tool_skateboard_card.png",
              "toolPlateImg": "img/tools/tool_skateboard_plate.png"
            }
          ],
          "minigameImg": "img/minigames/mg_skateboard.jpg",
          "minigameCaption": "Turbo Skateboard Chase #1 (Ch. 1) — Clear to unlock missable Keyword #38: Solar Skateboard!",
          "bgLinks": [
            {
              "label": "Avenue (Chase Scene)",
              "bgId": "bg_088",
              "bgName": "Avenue",
              "ch": "ch1"
            }
          ]
        }
      ]
    },
    {
      "id": "ch2",
      "code": "CHAPTER 2",
      "title": "Chapter 2: Locked Door at Eir Pharma",
      "subtitle": "Director Kanbara's Murder & Kaitou Kid — 41 Keywords, 4 Puzzle Pieces, 1 Floorplan & 2 Heart-Up Choices (+40 pts each)",
      "protagonist": "Edogawa Conan",
      "puzzles": [
        5,
        6,
        7,
        8
      ],
      "floorplans": [
        1
      ],
      "memories": [
        "ev2"
      ],
      "keywordCount": 41,
      "steps": [
        {
          "id": "c2_01",
          "type": "CHOICE",
          "loc": "Eir Pharma (Prologue) -> Agasa's House -> Eir Pharma Exterior",
          "action": "Chapter 2 Intro — Agasa's House to Eir Pharma Entrance",
          "detail": "Unlocks Alanna's profile and enters Eir Pharma HQ.",
          "keywordsUnlocked": [
            "k2_01",
            "k2_02",
            "k2_03",
            "k2_04",
            "k2_05",
            "k2_06",
            "k2_07"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Chapter start auto-unlocks <strong>6 Keywords</strong> (Conan, Ran, Kogorou, Haibara, Onimaru, Eir Pharma PR Victim).",
              "inlineKws": [
                "k2_01",
                "k2_02",
                "k2_03",
                "k2_04",
                "k2_05",
                "k2_06"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Eir Pharma (Intro)</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Mouri Ran</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Her Outfit'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Agasa's House</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Prof. Agasa</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Victim's company?'</em> &rarr; Pick <strong>'Eir Pharma'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Eir Pharma",
                        "img": "img/deductions/choice_c2_01_14.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Haibara Ai</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Something Wrong?'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'The Organization'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Outside Eir Pharma</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Prof. Agasa</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Alanna'</strong>",
                      "inlineKws": [
                        "k2_07"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Eir Pharma'</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'Staff died, yet...'</em> &rarr; Pick <strong>'Way too peaceful'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: Way too peaceful",
                            "img": "img/deductions/choice_c2_01_15.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ]
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Haibara Ai</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Jodie'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Eir Entrance</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Mouri Ran</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Fight'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Kogorou'</strong>"
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Alanna</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Other News'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Homeland'</strong>"
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Eir Pharma (Prologue)",
              "bgId": "bg_019",
              "bgName": "Eir Pharma",
              "ch": "ch2"
            },
            {
              "label": "Agasa's House",
              "bgId": "bg_003",
              "bgName": "Agasa's House",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_02",
          "type": "CHOICE",
          "loc": "Reception & Break Room",
          "action": "Reception Desk & Break Room Gossip",
          "detail": "Unlocks Hanazawa, Kaitou Kid, Blue Dahlia, Kid's Notice, and Shimokawa.",
          "keywordsUnlocked": [
            "k2_08",
            "k2_09",
            "k2_10",
            "k2_11",
            "k2_12"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Reception</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Hanazawa Youko</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Blue Dahlia'</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'Gem Kid targets?'</em> &rarr; Pick <strong>'Blue Dahlia'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: Blue Dahlia",
                            "img": "img/deductions/choice_c2_02_16.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ],
                      "inlineKws": [
                        "k2_10"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Kid's Card'</strong>",
                      "inlineKws": [
                        "k2_09",
                        "k2_11"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Shimokawa'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Mizushima'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k2_08"
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Mouri Kogorou</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Onimaru'</strong>"
                    }
                  ]
                },
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'Who is Shimokawa?'</em> &rarr; Pick <strong>'Man in a lab coat'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Man in a lab coat",
                    "img": "img/deductions/choice_c2_02_17.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Break Room</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Shimokawa Hiroki</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Onimaru'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About His Boss'</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'What is he naming?'</em> &rarr; Pick <strong>'Blue Dahlia'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: Blue Dahlia",
                            "img": "img/deductions/choice_c2_02_18.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ]
                    }
                  ],
                  "inlineKws": [
                    "k2_12"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Reception",
              "bgId": "bg_020",
              "bgName": "Reception",
              "ch": "ch2"
            },
            {
              "label": "Break Room",
              "bgId": "bg_022",
              "bgName": "Break Room",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_03",
          "type": "CHOICE",
          "loc": "Outside VIP Room -> Break Room -> Outside VIP Room",
          "action": "Discover Director Kanbara's Murder Outside VIP Room",
          "detail": "Logs Kanbara, Mizushima, Narutaki, Megure, Takagi, '9 AM Black Tea Order', and 'Guards Found Body'.",
          "keywordsUnlocked": [
            "k2_13",
            "k2_14",
            "k2_15",
            "k2_16",
            "k2_17",
            "k2_18",
            "k2_19"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Outside VIP Room</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Mizushima Hoshimi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Blood on Clothes'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Lock'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k2_13",
                    "k2_14",
                    "k2_19"
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Narutaki Tsuyoshi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Beyond This Door'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k2_15"
                  ]
                }
              ]
            },
            {
              "tag": "INFO",
              "text": "Watch the brief cutscenes as <strong>Insp. Megure</strong> (Break Room) &amp; <strong>Det. Takagi</strong> (VIP Suite) arrive.",
              "inlineKws": [
                "k2_16"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Outside VIP Room (Police Arrival)</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Takagi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Room'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k2_17"
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Mizushima Hoshimi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Tea'</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'This situation is:'</em> &rarr; Pick <strong>'Locked-room murder'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: Locked-room murder",
                            "img": "img/deductions/choice_c2_03_19.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ],
                      "inlineKws": [
                        "k2_18"
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Outside VIP Room",
              "bgId": "bg_027",
              "bgName": "Outside VIP Room",
              "ch": "ch2"
            },
            {
              "label": "Break Room",
              "bgId": "bg_022",
              "bgName": "Break Room",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_04",
          "type": "CHOICE",
          "loc": "VIP Suite",
          "action": "Inspect the VIP Suite Crime Scene",
          "detail": "Unlocks Blood Pool, Mizushima Sent Narutaki to Rest, VIP Loft Ladder, and Fruit Knife.",
          "keywordsUnlocked": [
            "k2_20",
            "k2_21",
            "k2_22",
            "k2_23"
          ],
          "actions": [
            {
              "tag": "TALK",
              "text": "<strong>Insp. Megure</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Pot'</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'What's on the pot?'</em> &rarr; Pick <strong>'Blood'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Blood",
                        "img": "img/deductions/choice_c2_04_20.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ]
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Blood'</strong>"
                }
              ],
              "inlineKws": [
                "k2_23"
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Mouri Ran</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About Mizushima'</strong>",
                  "inlineKws": [
                    "k2_21"
                  ]
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Det. Takagi</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About Mizushima'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Pot'</strong>"
                }
              ]
            },
            {
              "tag": "LOOK",
              "text": "Inspect <strong>VIP Suite</strong> (3 spots):",
              "children": [
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>Loft / Body above</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'When killed, he...'</em> &rarr; Pick <strong>'He was asleep'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: He was asleep",
                        "img": "img/deductions/choice_c2_04_21.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>Blood Pool</strong> on the floor.",
                  "inlineKws": [
                    "k2_20"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>wall behind the loft</strong> to enter VIP Kitchenette.",
                  "inlineKws": [
                    "k2_22"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "VIP Suite",
              "bgId": "bg_023",
              "bgName": "VIP Suite",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_05",
          "type": "PUZZLE",
          "loc": "VIP Kitchenette",
          "puzzleId": 6,
          "action": "Search VIP Kitchenette & Grab Puzzle Piece #6",
          "detail": "Checking the knife rack first unlocks the Teapot & Rare Black Tea inspections cleanly.",
          "keywordsUnlocked": [
            "k2_25",
            "k2_24"
          ],
          "actions": [
            {
              "tag": "LOOK",
              "text": "Inspect <strong>VIP Kitchenette</strong> (4 spots):",
              "children": [
                {
                  "tag": "PUZZLE",
                  "text": "Tap the <strong>mini-fridge at the bottom-left</strong> under the counter &rarr; <strong>PUZZLE PIECE #6</strong>!"
                },
                {
                  "tag": "SPOT",
                  "text": "Tap <strong>under the sink</strong> (knife rack — mandatory first!)."
                },
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>sink</strong> (soaking floral Teapot).",
                  "inlineKws": [
                    "k2_25"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>top cupboard</strong> (Rare Black Tea tins).",
                  "inlineKws": [
                    "k2_24"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "VIP Kitchenette",
              "bgId": "bg_025",
              "bgName": "VIP Kitchenette",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_06",
          "type": "CHOICE",
          "loc": "Outside VIP Room -> Security Room -> Outside VIP Room",
          "action": "Insp. Shiratori & Security Room Access Logs",
          "detail": "Unlocks Insp. Shiratori, VIP Suite Card Access Log, and 9:02 AM Police Call Log.",
          "keywordsUnlocked": [
            "k2_26",
            "k2_27",
            "k2_28"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Outside VIP Room</strong> (Insp. Shiratori arrives)",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'What else bugs me?'</em> &rarr; Pick <strong>'Kaitou Kid'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Kaitou Kid",
                    "img": "img/deductions/choice_c2_06_22.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ],
              "inlineKws": [
                "k2_27"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Hallway &rarr; Security Room</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Mizushima Hoshimi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Earlier Talk'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k2_28"
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Narutaki Tsuyoshi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Kanbara'</strong>"
                    }
                  ]
                },
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'So kind to whom?'</em> &rarr; Pick <strong>'Narutaki Tsuyoshi'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Narutaki Tsuyoshi",
                    "img": "img/deductions/choice_c2_06_23.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Return <strong>Outside VIP Room</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Mouri Ran</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Ran'</strong>"
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Mizushima Hoshimi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Her Personality'</strong>"
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Narutaki Tsuyoshi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Finding the Body'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Killer'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Kanbara'</strong>"
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Insp. Shiratori</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Killer'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k2_26"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Outside VIP Room",
              "bgId": "bg_027",
              "bgName": "Outside VIP Room",
              "ch": "ch2"
            },
            {
              "label": "Security Room",
              "bgId": "bg_028",
              "bgName": "Security Room",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_07",
          "type": "HEART",
          "loc": "Outside VIP Room -> Hallway",
          "heartId": "ev2_0",
          "eventId": "ev2",
          "action": "Partner Select #1, Inspector Megure & Heart-Up #1 (Ran)",
          "detail": "CRITICAL: Chapter 2 ONLY has 2 Heart-Up choices (+40 each, need >= 50). Pick MOURI RAN as Partner ('Ran isn't back...') AND choose 'Ran is better' here!",
          "keywordsUnlocked": [
            "k2_29"
          ],
          "actions": [
            {
              "tag": "PARTNER",
              "text": "Partner Select #1 &rarr; Pick <strong>MOURI RAN</strong>! Select <em>'(Come to think... Ran isn't back...)'</em> to head into the Hallway (do NOT pick Haibara or Kogorou here)."
            },
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Inspector Megure</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Oosuga Makoto'</strong>",
                      "inlineKws": [
                        "k2_29"
                      ]
                    },
                    {
                      "tag": "PRESENT",
                      "text": "Prompt <em>'Oosuga Makoto is...'</em> &rarr; Present Person: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_06\"><strong>'Eir Pharma PR Victim'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present PERSON: Eir Pharma PR Victim",
                        "img": "img/deductions/present_c2_07_k2_06.jpg",
                        "note": "Select 'Eir Pharma PR Victim' and tap OK."
                      }
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'How Was He Odd?'</strong>"
                    }
                  ]
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #1 (Ran) &rarr; <em>'How to answer?'</em>: select <strong>'Ran is better'</strong> (<strong>+40 Affection</strong> — mandatory!)."
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: Ran is better",
            "img": "img/deductions/aff_ev2_0.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Outside VIP Room",
              "bgId": "bg_027",
              "bgName": "Outside VIP Room",
              "ch": "ch2"
            },
            {
              "label": "Hallway",
              "bgId": "bg_021",
              "bgName": "Hallway",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_08",
          "type": "CHOICE",
          "loc": "Reception",
          "action": "Question Receptionist Hanazawa Youko",
          "detail": "Unlocks Sleeping Pills, Hanazawa's Angry Note, Light-Bulb Argument, and Mizushima's Taboo Past.",
          "keywordsUnlocked": [
            "k2_30",
            "k2_31",
            "k2_32",
            "k2_33"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Reception</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Hanazawa Youko</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Which guard told?'</em> &rarr; Pick <strong>'Narutaki Tsuyoshi'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Narutaki Tsuyoshi",
                        "img": "img/deductions/choice_c2_08_24.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Sleeping Pills'</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'What did he take?'</em> &rarr; Pick <strong>'Sleeping pills'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: Sleeping pills",
                            "img": "img/deductions/choice_c2_08_25.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ],
                      "inlineKws": [
                        "k2_30"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Kanbara'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About VIP Suite'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Mizushima'</strong>",
                      "inlineKws": [
                        "k2_33"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Killer'</strong>"
                    }
                  ],
                  "inlineKws": [
                    "k2_31",
                    "k2_32"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Reception",
              "bgId": "bg_020",
              "bgName": "Reception",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_09",
          "type": "HEART",
          "loc": "Reception -> Hallway",
          "heartId": "ev2_1",
          "eventId": "ev2",
          "action": "Partner Select #2 & Heart-Up #2 (Ran)",
          "detail": "CRITICAL: Guarantees the bonus Airport Farewell Event CG #2 at the end of Chapter 2!",
          "actions": [
            {
              "tag": "PARTNER",
              "text": "Partner Select #2 (Reception) &rarr; Pick <strong>MOURI RAN</strong>!",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Pick <strong>'Go ahead! I'll go find Ran-neechan!'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Go ahead! I'll go find Ran-neechan!",
                    "img": "img/deductions/choice_c2_09_26.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong>",
              "children": [
                {
                  "tag": "HEART",
                  "text": "Heart-Up #2 (Ran) &rarr; <em>'Thinking of whom?'</em>: select <strong>'Kudou Shinichi'</strong> (<strong>+40 Affection</strong>; total <strong>80 &ge; 50</strong>!)."
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: Kudou Shinichi",
            "img": "img/deductions/aff_ev2_1.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Reception",
              "bgId": "bg_020",
              "bgName": "Reception",
              "ch": "ch2"
            },
            {
              "label": "Hallway",
              "bgId": "bg_021",
              "bgName": "Hallway",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_10",
          "type": "PUZZLE",
          "loc": "Greenhouse",
          "puzzleId": 8,
          "action": "Grab Puzzle Piece #8 in the Rooftop Greenhouse",
          "detail": "Small central target — zoom the circled atlas photo if needed. Can also be collected during the final free-roam sweep.",
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Greenhouse</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Greenhouse</strong>:",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>lone brown planter pot in the center between the twin waterfalls</strong> &rarr; <strong>PUZZLE PIECE #8</strong>!"
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Greenhouse",
              "bgId": "bg_029",
              "bgName": "Greenhouse",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_11",
          "type": "PUZZLE",
          "loc": "Break Room -> Pantry -> Reception -> Security Room",
          "puzzleId": 7,
          "action": "Break Room, Pantry (Puzzle Piece #7), Reception & Security Room",
          "detail": "Unlocks Det. Satou, Hanazawa Left Reception, and Timid Narutaki.",
          "keywordsUnlocked": [
            "k2_34",
            "k2_35",
            "k2_36"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Break Room</strong> (Det. Satou arrives)",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Shimokawa Hiroki</strong>",
                  "children": [
                    {
                      "tag": "PRESENT",
                      "text": "Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_33\"><strong>'Mizushima's Taboo Past'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present QUOTE: Mizushima's Taboo Past",
                        "img": "img/deductions/present_c2_11_k2_33.jpg",
                        "note": "Select 'Mizushima's Taboo Past' and tap OK."
                      }
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About His Alibi'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About VIP Suite'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Killer'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Kanbara'</strong>"
                    }
                  ]
                }
              ],
              "inlineKws": [
                "k2_34"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Pantry</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Pantry</strong> (4 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tall <strong>refrigerator on the right</strong> &rarr; <strong>PUZZLE PIECE #7</strong>!"
                    },
                    {
                      "tag": "SPOT",
                      "text": "<strong>Upper cupboard</strong> (only green tea — no black tea!)."
                    },
                    {
                      "tag": "SPOT",
                      "text": "<strong>Under the sink</strong>."
                    },
                    {
                      "tag": "SPOT",
                      "text": "<strong>Corner trash can</strong> (completely unused all morning!)."
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Reception</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Hanazawa Youko</strong>",
                  "children": [
                    {
                      "tag": "PRESENT",
                      "text": "Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_35\"><strong>'Hanazawa Left Reception'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present QUOTE: Hanazawa Left Reception",
                        "img": "img/deductions/present_c2_11_k2_35.jpg",
                        "note": "Select 'Hanazawa Left Reception' and tap OK."
                      },
                      "inlineKws": [
                        "k2_35"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the CCTV'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Security Room</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Mizushima Hoshimi</strong>",
                  "children": [
                    {
                      "tag": "PRESENT",
                      "text": "Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_25\"><strong>'Teapot'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present CLUE: Teapot",
                        "img": "img/deductions/present_c2_11_k2_25.jpg",
                        "note": "Select 'Teapot' and tap OK."
                      }
                    },
                    {
                      "tag": "PRESENT",
                      "text": "Present Person: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_15\"><strong>'Narutaki Tsuyoshi'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present PERSON: Narutaki Tsuyoshi",
                        "img": "img/deductions/present_c2_11_k2_15.jpg",
                        "note": "Select 'Narutaki Tsuyoshi' and tap OK."
                      },
                      "inlineKws": [
                        "k2_36"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the CCTV'</strong>"
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Break Room",
              "bgId": "bg_022",
              "bgName": "Break Room",
              "ch": "ch2"
            },
            {
              "label": "Pantry",
              "bgId": "bg_026",
              "bgName": "Pantry",
              "ch": "ch2"
            },
            {
              "label": "Reception",
              "bgId": "bg_020",
              "bgName": "Reception",
              "ch": "ch2"
            },
            {
              "label": "Security Room",
              "bgId": "bg_028",
              "bgName": "Security Room",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_12",
          "type": "FLOORPLAN",
          "loc": "VIP Suite (Floorplan Investigation #1)",
          "floorplanId": 1,
          "action": "Forensic Report & Floorplan Investigation #1 (VIP Suite)",
          "detail": "Unlocks VIP Suite Fingerprints and Sink Blood Reaction, and exposes how Narutaki got up the shaky ladder the second time.",
          "keywordsUnlocked": [
            "k2_37",
            "k2_38"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>VIP Suite</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Takagi</strong> (exhaust all 7 topics)",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Blood Donation'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Citric Acid'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Prints'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Knife'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Blood Reaction'</strong>",
                      "inlineKws": [
                        "k2_38"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Ladder Prints'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Odd Detail'</strong>"
                    }
                  ]
                },
                {
                  "tag": "FLOORPLAN",
                  "text": "Floorplan Check #1 (<em>'On second check, Mizushima was at:'</em>) &rarr; Pick the lettered marker directly <strong>UNDER THE LOFT LADDER</strong> on the right side!"
                }
              ],
              "inlineKws": [
                "k2_37"
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "VIP Suite (Floorplan Investigation #1)",
              "bgId": "bg_023",
              "bgName": "VIP Suite",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_13",
          "type": "PUZZLE",
          "loc": "Outside VIP Room -> VIP Suite",
          "puzzleId": 5,
          "action": "Stepladder Test, Puzzle Piece #5 & True First Finder",
          "detail": "Presenting Mizushima Hoshimi as the real first finder advances the deduction and completes all 4/4 Puzzle Pieces in Chapter 2.",
          "keywordsUnlocked": [
            "k2_39"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Outside VIP Room</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Outside VIP Room</strong> (2 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>left-wall lockers</strong> &rarr; <strong>PUZZLE PIECE #5</strong>!"
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>stepladder</strong> next to the lockers.",
                      "inlineKws": [
                        "k2_39"
                      ]
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Insp. Shiratori</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Who does he mean?'</em> &rarr; Pick <strong>'Katsuragi Touma'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Katsuragi Touma",
                        "img": "img/deductions/choice_c2_13_27.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    },
                    {
                      "tag": "PRESENT",
                      "text": "Prompt <em>'Real first finder:'</em> &rarr; Present Person <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_14\"><strong>Mizushima Hoshimi</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span> (do NOT pick Narutaki!).",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present PERSON: Mizushima Hoshimi",
                        "img": "img/deductions/present_c2_13_k2_14.jpg",
                        "note": "Select 'Mizushima Hoshimi' and tap OK."
                      }
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Return briefly to <strong>VIP Suite</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Takagi</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Pantry'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "TOOL",
              "text": "Once all Eir Pharma clues are complete, tap <code>Other</code> &rarr; <strong>Stun-Gun Wristwatch</strong> (<code>Watch</code>) to launch the Chapter 2 Deduction Showdown.",
              "toolId": "tool_wristwatch",
              "toolName": "Stun-Gun Wristwatch",
              "toolPlate": "Watch",
              "toolCardImg": "img/tools/tool_wristwatch_card.png",
              "toolPlateImg": "img/tools/tool_wristwatch_plate.png"
            }
          ],
          "bgLinks": [
            {
              "label": "Outside VIP Room",
              "bgId": "bg_027",
              "bgName": "Outside VIP Room",
              "ch": "ch2"
            },
            {
              "label": "VIP Suite",
              "bgId": "bg_023",
              "bgName": "VIP Suite",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_14",
          "type": "REBUTTAL",
          "loc": "Eir Pharma (Sleeping Kogorou Showdown)",
          "action": "Sleeping Kogorou Showdown — Expose the Eir Pharma Killer",
          "flowchart": {
            "id": "fc2",
            "title": "Chapter 2 — Full Case Flowchart (12 Cards)",
            "img": "img/flowchart/flowchart_ch2.png"
          },
          "substeps": [
            "Present Keyword ('Mistook Narutaki for what?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_19\"><strong>Guards Found Body</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Present Keyword ('What sat outside the VIP Suite?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_39\"><strong>Stepladder</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Choice ('Acrophobia proof?'): <strong>Ladder prints</strong>.",
            "Present Keyword ('Who did Narutaki fight with?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_13\"><strong>Kanbara Osamu</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Person).",
            "Present Keyword ('Narutaki's chance:'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_11\"><strong>Kid's Notice</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Name the Culprit ('Who is the killer?'): Present Person <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_14\"><strong>Mizushima Hoshimi</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span> (do NOT pick Narutaki!).",
            "Rebuttal #1 ('Spot the slip!'): Object to Line #1: <em>\"I didn't know Narutaki-kun had acrophobia until today!\"</em> -> Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_21\"><strong>Mizushima Sent Narutaki to Rest</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Present Keyword ('What'd she keep him from using?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_22\"><strong>VIP Loft Ladder</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Choice ('What proved dead?'): <strong>The blood pool</strong>.",
            "Choice ('When was he slain?'): <strong>When she went up</strong>.",
            "Present Keyword ('Who forged card?'): Present Person <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_14\"><strong>Mizushima Hoshimi</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span> (do NOT pick Narutaki!).",
            "Present Keyword ('What'd she claim to bring inside?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_25\"><strong>Teapot</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Present Keyword ('What had to be in the pot?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_24\"><strong>Rare Black Tea</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Rebuttal #2 ('Spot the slip!'): Object to Line #4: <em>'It's tea! In the pantry, obviously!'</em> -> Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_24\"><strong>Rare Black Tea</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Present Keyword ('What'd she fake with the pot?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_20\"><strong>Blood Pool</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue)."
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Follow all 15 showdown steps below in order for zero Logic Point loss:"
            }
          ],
          "substepVisuals": {
            "0": {
              "type": "PRESENT",
              "title": "Present CLUE: Guards Found Body",
              "img": "img/deductions/present_c2_14_sub0_k2_19.jpg",
              "note": "Select 'Guards Found Body' and tap OK."
            },
            "1": {
              "type": "PRESENT",
              "title": "Present CLUE: Stepladder",
              "img": "img/deductions/present_c2_14_sub1_k2_39.jpg",
              "note": "Select 'Stepladder' and tap OK."
            },
            "2": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Ladder prints",
              "img": "img/deductions/choice_c2_14_sub2.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "3": {
              "type": "PRESENT",
              "title": "Present PERSON: Kanbara Osamu",
              "img": "img/deductions/present_c2_14_sub3_k2_13.jpg",
              "note": "Select 'Kanbara Osamu' and tap OK."
            },
            "4": {
              "type": "PRESENT",
              "title": "Present CLUE: Kid's Notice",
              "img": "img/deductions/present_c2_14_sub4_k2_11.jpg",
              "note": "Select 'Kid's Notice' and tap OK."
            },
            "5": {
              "type": "PRESENT",
              "title": "Present PERSON: Mizushima Hoshimi",
              "img": "img/deductions/present_c2_14_sub5_k2_14.jpg",
              "note": "Select 'Mizushima Hoshimi' and tap OK."
            },
            "6": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough QUOTE: Mizushima Sent Narutaki to Rest",
              "img": "img/deductions/break_c2_14_sub6_k2_21.jpg",
              "note": "Select 'Mizushima Sent Narutaki to Rest' and tap OK."
            },
            "7": {
              "type": "PRESENT",
              "title": "Present CLUE: VIP Loft Ladder",
              "img": "img/deductions/present_c2_14_sub7_k2_22.jpg",
              "note": "Select 'VIP Loft Ladder' and tap OK."
            },
            "8": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: The blood pool",
              "img": "img/deductions/choice_c2_14_sub8.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "9": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: When she went up",
              "img": "img/deductions/choice_c2_14_sub9.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "10": {
              "type": "PRESENT",
              "title": "Present PERSON: Mizushima Hoshimi",
              "img": "img/deductions/present_c2_14_sub10_k2_14.jpg",
              "note": "Select 'Mizushima Hoshimi' and tap OK."
            },
            "11": {
              "type": "PRESENT",
              "title": "Present CLUE: Teapot",
              "img": "img/deductions/present_c2_14_sub11_k2_25.jpg",
              "note": "Select 'Teapot' and tap OK."
            },
            "12": {
              "type": "PRESENT",
              "title": "Present CLUE: Rare Black Tea",
              "img": "img/deductions/present_c2_14_sub12_k2_24.jpg",
              "note": "Select 'Rare Black Tea' and tap OK."
            },
            "13": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough CLUE: Rare Black Tea",
              "img": "img/deductions/break_c2_14_sub13_k2_24.jpg",
              "note": "Select 'Rare Black Tea' and tap OK."
            },
            "14": {
              "type": "PRESENT",
              "title": "Present CLUE: Blood Pool",
              "img": "img/deductions/present_c2_14_sub14_k2_20.jpg",
              "note": "Select 'Blood Pool' and tap OK."
            }
          },
          "bgLinks": [
            {
              "label": "Eir Pharma (Sleeping Kogorou Showdown)",
              "bgId": "bg_019",
              "bgName": "Eir Pharma",
              "ch": "ch2"
            }
          ]
        },
        {
          "id": "c2_15",
          "type": "MEMORY",
          "loc": "Rooftop -> Mouri Agency -> Agasa's House -> Airport",
          "action": "Rooftop Kaitou Kid Confrontation & Event CG #2 Unlock",
          "detail": "All 41/41 Keywords, 4/4 Puzzle Pieces, Floorplan #1, and Event CG #2 complete!",
          "unlockEventId": "ev2",
          "keywordsUnlocked": [
            "k2_40",
            "k2_41"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Rooftop</strong>",
              "children": [
                {
                  "tag": "PRESENT",
                  "text": "Prompt <em>'Kid disguised as:'</em> &rarr; Present Person <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k2_08\"><strong>Hanazawa Youko</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span>!",
                  "visual": {
                    "type": "PRESENT",
                    "title": "Present PERSON: Hanazawa Youko",
                    "img": "img/deductions/present_c2_15_k2_08.jpg",
                    "note": "Select 'Hanazawa Youko' and tap OK."
                  }
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Kaitou Kid</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'What did he seek?'</strong>"
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Onimaru</strong>"
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Insp. Megure</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Onimaru'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Mouri Agency</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Insp. Megure</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Her Name'</strong>"
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Mouri Kogorou</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Ander Kingdom'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Agasa's House</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Hattori Heiji</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Invitation'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Ander Kingdom'</strong>"
                    }
                  ]
                },
                {
                  "tag": "CG",
                  "text": "With Affection &ge; 50, <strong>Event CG #2 (Airport Farewell)</strong> unlocks automatically!"
                }
              ],
              "inlineKws": [
                "k2_40",
                "k2_41"
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Rooftop",
              "bgId": "bg_030",
              "bgName": "Rooftop",
              "ch": "ch2"
            },
            {
              "label": "Mouri Agency",
              "bgId": "bg_000",
              "bgName": "Mouri Agency",
              "ch": "ch2"
            },
            {
              "label": "Agasa's House",
              "bgId": "bg_003",
              "bgName": "Agasa's House",
              "ch": "ch2"
            },
            {
              "label": "Airport",
              "bgId": "bg_031",
              "bgName": "Airport",
              "ch": "ch2"
            }
          ]
        }
      ]
    },
    {
      "id": "ch3",
      "code": "CHAPTER 3",
      "title": "Chapter 3: The Ander Old Castle",
      "subtitle": "Heiji & Kazuha in Ander — 42 Keywords, 4 Puzzle Pieces, 2 Floorplans & 3 Heart-Up Choices (+26 pts each)",
      "protagonist": "Hattori Heiji",
      "puzzles": [
        9,
        10,
        11,
        12
      ],
      "floorplans": [
        2,
        3
      ],
      "memories": [
        "ev3"
      ],
      "keywordCount": 42,
      "steps": [
        {
          "id": "c3_01",
          "type": "PUZZLE",
          "loc": "Ander Town",
          "puzzleId": 9,
          "action": "Arrive in Ander Town & Grab Puzzle Piece #9",
          "detail": "Piece #9 can also be picked up during later Ander Town exploration.",
          "keywordsUnlocked": [
            "k3_01",
            "k3_02",
            "k3_03",
            "k3_04",
            "k3_05",
            "k3_06"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Chapter start auto-unlocks <strong>5 core Profiles</strong> + <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_06\"><strong>Guard Hans</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
              "inlineKws": [
                "k3_01",
                "k3_02",
                "k3_03",
                "k3_04",
                "k3_05",
                "k3_06"
              ]
            },
            {
              "tag": "CHOICE",
              "text": "Prompt <em>'That man's job?'</em> &rarr; Pick <strong>'Mercenary'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Mercenary",
                "img": "img/deductions/choice_c3_01_31.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "LOOK",
              "text": "Inspect <strong>Ander Town</strong>:",
              "children": [
                {
                  "tag": "PUZZLE",
                  "text": "Tap the <strong>red-roofed residential house straight ahead</strong> &rarr; <strong>PUZZLE PIECE #9</strong>!"
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Mouri Kogorou</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Girls'</strong>"
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Guard Hans</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About Bjorn'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'Today's Plan'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'The Invitation'</strong>"
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Mouri Ran</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About Shopping'</strong>"
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Touyama Kazuha</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'About Kogorou'</strong>"
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Ander Town",
              "bgId": "bg_032",
              "bgName": "Ander Town",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_02",
          "type": "PUZZLE",
          "loc": "Obelisk Square -> Old Castle",
          "puzzleId": 10,
          "action": "Obelisk Square (Puzzle Piece #10) & Old Castle Tour",
          "detail": "Unlocks Obelisk, Ander's Old Castles, Old Castle Prison, and Cursed Jewel (Blue Dahlia).",
          "keywordsUnlocked": [
            "k3_08",
            "k3_09",
            "k3_10",
            "k3_11"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Obelisk Square</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Obelisk Square</strong> (2 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>red brick tourist buildings directly behind the Obelisk</strong> &rarr; <strong>PUZZLE PIECE #10</strong>!",
                      "inlineKws": [
                        "k3_08",
                        "k3_11"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>Obelisk</strong> itself."
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Touyama Kazuha</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'The Guidebook'</strong>"
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Guard Hans</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Obelisk'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Tourist Sights'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Old Castle</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Guard Hans</strong> (exhaust all 7 topics)",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Nobles'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Other Royals'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Why Off-Limits?'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Terrorists'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Other Guests'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Who Advised Him?'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About the Hunters'</strong>"
                    }
                  ]
                }
              ],
              "inlineKws": [
                "k3_09",
                "k3_10"
              ]
            },
            {
              "tag": "TOOL",
              "text": "After exploring the <strong>Old Castle / Bjorn's Mansion</strong>, tap <code>Other</code> &rarr; <strong>AGATHA Comm.</strong> (<code>Comm.</code>) to contact Conan.",
              "toolId": "tool_agatha",
              "toolName": "AGATHA Comm.",
              "toolPlate": "Comm.",
              "toolCardImg": "img/tools/tool_agatha_card.png",
              "toolPlateImg": "img/tools/tool_agatha_plate.png"
            }
          ],
          "bgLinks": [
            {
              "label": "Obelisk Square",
              "bgId": "bg_039",
              "bgName": "Obelisk",
              "ch": "ch3"
            },
            {
              "label": "Old Castle",
              "bgId": "bg_036",
              "bgName": "Old Castle",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_03",
          "type": "CHOICE",
          "loc": "Bjorn's Room -> Party Venue -> Bjorn's Room",
          "action": "Bjorn's Room, Party Venue & Storybook Translation",
          "detail": "Translates the storybook clues using the AGATHA communicator.",
          "keywordsUnlocked": [
            "k3_12",
            "k3_07"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Bjorn's Room</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'Ander's King is...'</em> &rarr; Pick <strong>'Henning'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Henning",
                    "img": "img/deductions/choice_c3_03_32.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Party Venue</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Party Venue</strong>:",
                  "children": [
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>international guests</strong> (unlocks Roald &amp; Commander Bjorn).",
                      "inlineKws": [
                        "k3_12",
                        "k3_07"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Back in <strong>Bjorn's Room</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Mouri Kogorou</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Language'</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'Select language:'</em> &rarr; Pick <strong>'French'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: French",
                            "img": "img/deductions/choice_c3_03_33.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "tag": "TOOL",
              "text": "Inside <strong>Bjorn's Room</strong>, tap <code>Other</code> &rarr; <strong>AGATHA Comm.</strong> (<code>Comm.</code>) to share the storybook clue with Conan.",
              "toolId": "tool_agatha",
              "toolName": "AGATHA Comm.",
              "toolPlate": "Comm.",
              "toolCardImg": "img/tools/tool_agatha_card.png",
              "toolPlateImg": "img/tools/tool_agatha_plate.png"
            }
          ],
          "bgLinks": [
            {
              "label": "Bjorn's Room",
              "bgId": "bg_034",
              "bgName": "Bjorn's Room",
              "ch": "ch3"
            },
            {
              "label": "Party Venue",
              "bgId": "bg_035",
              "bgName": "Party Venue",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_04",
          "type": "CHOICE",
          "loc": "Bjorn's Mansion / Town",
          "action": "Handwriting Cipher & First Castle Selection",
          "branchNote": "NO IMPACT ON 100% COMPLETION: Both Mercure Castle and Balkea Castle are checked regardless of order.",
          "actions": [
            {
              "tag": "WRITING",
              "text": "Handwriting Input (<em>'Total cells?'</em>) &rarr; Write <strong>11</strong> (5 left + 6 right).",
              "visual": {
                "type": "WRITING",
                "title": "Writing Quiz — Write: 11",
                "img": "img/deductions/hw_ch3_11.jpg",
                "note": "Write '11' one digit at a time (1 -> 1; 5 left + 6 right), then tap OK."
              }
            },
            {
              "tag": "CHOICE",
              "text": "Prompt <em>'Which castle?'</em> &rarr; Pick <strong>'Mercure Castle'</strong> (either order visits both castles).",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Mercure Castle",
                "img": "img/deductions/choice_c3_04_34.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            }
          ],
          "bgLinks": [
            {
              "label": "Bjorn's Mansion / Town",
              "bgId": "bg_033",
              "bgName": "Bjorn's Mansion",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_05",
          "type": "HEART",
          "loc": "Inside Castle -> Dungeon",
          "heartId": "ev3_0",
          "eventId": "ev3",
          "action": "Partner Select #1 & Heart-Up #1 in Dungeon (Kazuha)",
          "detail": "CRITICAL: Pick Kazuha as Partner so Heart-Up #1 triggers!",
          "keywordsUnlocked": [
            "k3_13"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Meet treasure hunter <strong>Sigyn</strong> inside the castle.",
              "inlineKws": [
                "k3_13"
              ]
            },
            {
              "tag": "PARTNER",
              "text": "Partner Select #1 &rarr; Pick <strong>TOUYAMA KAZUHA</strong>!"
            },
            {
              "tag": "MOVE",
              "text": "<strong>Dungeon</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'Check what?'</em> &rarr; Pick <strong>'Cell Layout'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Cell Layout",
                    "img": "img/deductions/choice_c3_05_35.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #1 (Kazuha) &rarr; <em>'How to answer?'</em>: select <strong>'Tease her'</strong> (<strong>+26 Affection</strong>)!"
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Back <strong>Inside Castle</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'Which castle?'</em> &rarr; Pick <strong>'Old Castle Prison'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Old Castle Prison",
                    "img": "img/deductions/choice_c3_05_36.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            },
            {
              "tag": "TOOL",
              "text": "Back at <strong>Inside Castle</strong>, tap <code>Other</code> &rarr; <strong>AGATHA Comm.</strong> (<code>Comm.</code>) to call Conan and receive the <em>Onimaru</em> picture book data.",
              "toolId": "tool_agatha",
              "toolName": "AGATHA Comm.",
              "toolPlate": "Comm.",
              "toolCardImg": "img/tools/tool_agatha_card.png",
              "toolPlateImg": "img/tools/tool_agatha_plate.png"
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Heiji & Kazuha) — Pick: Tease her",
            "img": "img/deductions/aff_ev3_0.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Inside Castle",
              "bgId": "bg_038",
              "bgName": "Inside Castle",
              "ch": "ch3"
            },
            {
              "label": "Dungeon",
              "bgId": "bg_090",
              "bgName": "Dungeon",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_06",
          "type": "PUZZLE",
          "loc": "Party Venue -> Castle Front (Old Castle)",
          "puzzleId": 11,
          "action": "Castle Front — Puzzle Piece #11 & Obelisk Keyword Mix",
          "detail": "Leads directly into Floorplan Investigation #2!",
          "keywordsUnlocked": [
            "k3_14",
            "k3_15",
            "k3_16"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Meet <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_14\"><strong>Police Chief Vali</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> at Party Venue, then head to Castle Front.",
              "inlineKws": [
                "k3_14"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Castle Front (Old Castle)</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Castle Front</strong> (3 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>arched wooden entrance gate (lower-left)</strong> &rarr; <strong>PUZZLE PIECE #11</strong>!"
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>tower silhouette above</strong>."
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>foundation traces on the ground</strong> (<em>Foundation Trace</em>)."
                    }
                  ]
                },
                {
                  "tag": "MIX",
                  "text": "Keyword Mix: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_08\"><strong>'Obelisk'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> + <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_15\"><strong>'Foundation Trace'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> &rarr; unlocks <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_16\"><strong>Storybook Tower Silhouette</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
                  "visual": {
                    "type": "MIX",
                    "title": "Keyword Mix: Obelisk + Foundation Trace",
                    "img": "img/deductions/mix_ch3_1.jpg",
                    "note": "Combine Obelisk + Foundation Trace to unlock Tower Silhouette."
                  },
                  "inlineKws": [
                    "k3_15",
                    "k3_16"
                  ]
                },
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>''Early' means...'</em> &rarr; Pick <strong>'Sunrise'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Sunrise",
                    "img": "img/deductions/choice_c3_06_37.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                },
                {
                  "tag": "PRESENT",
                  "text": "Prompt <em>'The spire-shaped tower is...'</em> &rarr; Present <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_16\"><strong>'Storybook Tower Silhouette'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (or <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_08\"><strong>'Obelisk'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>).",
                  "visual": {
                    "type": "PRESENT",
                    "title": "Present CLUE: Storybook Tower Silhouette",
                    "img": "img/deductions/present_c3_06_k3_16.jpg",
                    "note": "Select 'Storybook Tower Silhouette' and tap OK."
                  }
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Party Venue",
              "bgId": "bg_035",
              "bgName": "Party Venue",
              "ch": "ch3"
            },
            {
              "label": "Castle Front (Old Castle)",
              "bgId": "bg_041",
              "bgName": "Castle Front",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_07",
          "type": "FLOORPLAN",
          "loc": "Castle Front (Floorplan Investigation #2)",
          "floorplanId": 2,
          "action": "Floorplan Investigation #2 — Obelisk Shadow Entry",
          "detail": "Pinpoints the secret underground entrance to the Old Castle.",
          "actions": [
            {
              "tag": "FLOORPLAN",
              "text": "Floorplan Check #2 (<em>'Where the obelisk shadow points...'</em>) &rarr; Pick the lettered marker at the <strong>South 1st-Floor tower entrance</strong> right above the Obelisk!"
            }
          ],
          "bgLinks": [
            {
              "label": "Castle Front (Floorplan Investigation #2)",
              "bgId": "bg_041",
              "bgName": "Castle Front",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_08",
          "type": "CHOICE",
          "loc": "Inside Castle & Castle Tunnel",
          "action": "Navigate the Secret Castle Tunnel (6 Sequential Choices)",
          "detail": "Leads back to Party Venue where Captain Gunnar is introduced.",
          "actions": [
            {
              "tag": "CHOICE",
              "text": "1. <em>'Which direction?'</em> &rarr; Pick <strong>'Left'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Left",
                "img": "img/deductions/choice_c3_08_38.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "CHOICE",
              "text": "2. <em>'Search where?'</em> &rarr; Pick <strong>'2nd Floor'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: 2nd Floor",
                "img": "img/deductions/choice_c3_08_39.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "CHOICE",
              "text": "3. <em>'It means...?'</em> &rarr; Pick <strong>'Left hand on wall'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Left hand on wall",
                "img": "img/deductions/choice_c3_08_40.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "CHOICE",
              "text": "4. <em>'What holds a hint?'</em> &rarr; Pick <strong>'Picture Book'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Picture Book",
                "img": "img/deductions/choice_c3_08_41.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "CHOICE",
              "text": "5. <em>'Button pattern...'</em> (<em>Form 'Manji' on the button grid</em>) &rarr; Pick the <strong>1st symbol (Manji pattern)</strong> &mdash; avoid the cross (<code>十</code>) and square (<code>口</code>)."
            },
            {
              "tag": "CHOICE",
              "text": "6. <em>'Escape which way?'</em> &rarr; Pick <strong>EITHER</strong> <strong>'Back to the Castle'</strong> or <strong>'Slip to Mansion'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Back to the Castle",
                "img": "img/deductions/choice_c3_08_42.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            }
          ],
          "bgLinks": [
            {
              "label": "Inside Castle",
              "bgId": "bg_038",
              "bgName": "Inside Castle",
              "ch": "ch3"
            },
            {
              "label": "Castle Tunnel",
              "bgId": "bg_043",
              "bgName": "Castle Tunnel",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_09",
          "type": "HEART",
          "loc": "Party Venue -> Inside Castle",
          "heartId": "ev3_1",
          "eventId": "ev3",
          "action": "Party Venue Intercom, Captain Gunnar & Heart-Up #2 (Kazuha)",
          "detail": "Pick 'Stay put!' for +26 Affection with Kazuha, then talk to Kazuha ('Kudou Shinichi') back at Party Venue.",
          "keywordsUnlocked": [
            "k3_17"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Party Venue</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Ran / Kazuha</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Heiji'</strong>"
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Guard</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'PA Announcement'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Calling'</strong> (unlocks Captain Gunnar)",
                      "inlineKws": [
                        "k3_17"
                      ]
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Mouri Kogorou</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'The Strange Voice'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Inside Castle</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Touyama Kazuha</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'The Hanging Man'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'About Kogorou'</strong>"
                    }
                  ]
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #2 (Kazuha) &rarr; <em>'How to answer?'</em>: select <strong>'Stay put!'</strong> (<strong>+26 Affection</strong>; total <strong>52 &ge; 50</strong>!)."
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Back at <strong>Party Venue</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Touyama Kazuha</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Kudou Shinichi'</strong>"
                    }
                  ]
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Heiji & Kazuha) — Pick: Stay put!",
            "img": "img/deductions/aff_ev3_1.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Party Venue",
              "bgId": "bg_035",
              "bgName": "Party Venue",
              "ch": "ch3"
            },
            {
              "label": "Inside Castle",
              "bgId": "bg_038",
              "bgName": "Inside Castle",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_10",
          "type": "LOOK",
          "loc": "Inside Castle -> Prison Guard Rm. -> Body Inspection",
          "action": "Prison Guard Room & 7-Spot Body Inspection",
          "detail": "Unlocks 12 Keywords in one sweep! Make sure you inspect all 7 spots on Bjorn's body.",
          "keywordsUnlocked": [
            "k3_18",
            "k3_29",
            "k3_30",
            "k3_31",
            "k3_32",
            "k3_19",
            "k3_20",
            "k3_21",
            "k3_23",
            "k3_22",
            "k3_24"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "<strong>Inside Castle:</strong> receive the <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_18\"><strong>Police Cooperation Order</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
              "inlineKws": [
                "k3_18"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Prison Guard Rm.</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'What felt odd?'</em> &rarr; Pick <strong>'We looked here'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: We looked here",
                    "img": "img/deductions/choice_c3_10_43.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  },
                  "inlineKws": [
                    "k3_30"
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Guard</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'How He Arrived'</strong>"
                    }
                  ]
                },
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Prison Guard Rm.</strong> (2 spots):",
                  "children": [
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>Intercom receiver off the hook</strong> (<em>Intercom Call &amp; Scream</em>).",
                      "inlineKws": [
                        "k3_31"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>Wall Sconce</strong> (<em>Wall Sconce</em>).",
                      "inlineKws": [
                        "k3_32"
                      ]
                    }
                  ]
                },
                {
                  "tag": "PRESENT",
                  "text": "Prompt <em>'What to show Vali to investigate?'</em> &rarr; Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_18\"><strong>'Police Cooperation Order'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
                  "visual": {
                    "type": "PRESENT",
                    "title": "Present CLUE: Police Cooperation Order",
                    "img": "img/deductions/present_c3_10_k3_18.jpg",
                    "note": "Select 'Police Cooperation Order' and tap OK."
                  }
                }
              ]
            },
            {
              "tag": "LOOK",
              "text": "<strong>Body Inspection</strong> (tap ALL 7 spots!):",
              "children": [
                {
                  "tag": "SPOT",
                  "text": "1. <strong>Jacket lining</strong> (inner back smudge)",
                  "inlineKws": [
                    "k3_19"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "2. <strong>Trouser belt</strong> (thin scrape marks)",
                  "inlineKws": [
                    "k3_20"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "3 &amp; 4. <strong>Head / Neck &amp; Rope</strong> (Yoshikawa scratch lines)",
                  "inlineKws": [
                    "k3_21"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "5. <strong>Brand-new Shoes</strong>",
                  "inlineKws": [
                    "k3_22"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "6. <strong>Bjorn's Cane</strong> (chipped metal tip)",
                  "inlineKws": [
                    "k3_23",
                    "k3_24"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "7. <strong>Hands / Nails</strong> (skin &amp; blood under nails)",
                  "inlineKws": [
                    "k3_29"
                  ]
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Police Chief Vali</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'His Deduction'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'How He Escaped'</strong>"
                },
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'Why not suicide?'</em> &rarr; Pick <strong>'Yoshikawa lines'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Yoshikawa lines",
                    "img": "img/deductions/choice_c3_10_44.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Inside Castle",
              "bgId": "bg_038",
              "bgName": "Inside Castle",
              "ch": "ch3"
            },
            {
              "label": "Prison Guard Rm.",
              "bgId": "bg_085",
              "bgName": "Prison Guard Rm.",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_11",
          "type": "PUZZLE",
          "loc": "Guard Rm. Stairs -> Castle Front",
          "puzzleId": 12,
          "action": "Guard Room Stairs (Puzzle Piece #12) & Castle Front Gutter",
          "detail": "Completes all 4/4 Puzzle Pieces in Chapter 3!",
          "keywordsUnlocked": [
            "k3_26",
            "k3_25",
            "k3_27",
            "k3_28"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Guard Rm. Stairs</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Guard Rm. Stairs</strong> (4 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>brown wooden door on the right</strong> &rarr; <strong>PUZZLE PIECE #12</strong>!"
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>15 cm metal rod / wedge</strong> on the stairs (<em>Metal Rod</em>).",
                      "inlineKws": [
                        "k3_26"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>stone wall corner</strong> (<em>Metal Shard</em>).",
                      "inlineKws": [
                        "k3_25"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>wall sconce scratch</strong>."
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Castle Front</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Castle Front</strong>:",
                  "children": [
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>drag marks &amp; drain gutter</strong> (recovers <em>Black Sheet</em> &amp; <em>Thread &amp; Wood</em>).",
                      "inlineKws": [
                        "k3_27",
                        "k3_28"
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Guard Rm. Stairs",
              "bgId": "bg_086",
              "bgName": "Guard Rm. Stairs",
              "ch": "ch3"
            },
            {
              "label": "Castle Front",
              "bgId": "bg_041",
              "bgName": "Castle Front",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_12",
          "type": "HEART",
          "loc": "Party Venue",
          "heartId": "ev3_2",
          "eventId": "ev3",
          "action": "Partner Select #2, Heart-Up #3 & Party Venue Witness Sweep",
          "detail": "Pick 'You helped' for +26 Affection with Kazuha (maxed at 78 pts!), then move to Obelisk / Castle to start Heiji's Showdown.",
          "keywordsUnlocked": [
            "k3_33",
            "k3_34",
            "k3_35",
            "k3_36",
            "k3_37",
            "k3_38",
            "k3_39",
            "k3_40",
            "k3_41"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Profiles for <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_33\"><strong>Emma Ludenne</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> &amp; <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_34\"><strong>Henrik</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> unlock at Party Venue.",
              "inlineKws": [
                "k3_33",
                "k3_34"
              ]
            },
            {
              "tag": "PARTNER",
              "text": "Partner Select #2 &rarr; Pick <strong>TOUYAMA KAZUHA</strong>!"
            },
            {
              "tag": "HEART",
              "text": "Heart-Up #3 (Kazuha) &rarr; <em>'How to answer?'</em>: select <strong>'You helped'</strong> (<strong>+26 Affection</strong>; total <strong>78/78</strong>)."
            },
            {
              "tag": "TALK",
              "text": "<strong>Guard</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'Who Came and Went'</strong>"
                }
              ],
              "inlineKws": [
                "k3_35",
                "k3_36",
                "k3_37"
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Emma Ludenne</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'Emma's Testimony'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'About the Letter'</strong>"
                }
              ],
              "inlineKws": [
                "k3_38"
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Henrik</strong>",
              "children": [
                {
                  "tag": "SELECT",
                  "text": "<strong>'The Jailbreak'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'Smuggled Gift'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'How Delivered'</strong>"
                },
                {
                  "tag": "SELECT",
                  "text": "<strong>'His Movements'</strong>"
                }
              ],
              "inlineKws": [
                "k3_40"
              ]
            },
            {
              "tag": "CHOICE",
              "text": "Prompt <em>'What is odd?'</em> &rarr; Pick <strong>'No victim's prints'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: No victim's prints",
                "img": "img/deductions/choice_c3_12_45.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "MIX",
              "text": "Keyword Mix: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_24\"><strong>'Chipped Cane Tip'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> + <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_25\"><strong>'Metal Shard'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> &rarr; unlocks <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_41\"><strong>Cane Tip Shard Match</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
              "visual": {
                "type": "MIX",
                "title": "Keyword Mix: Chipped Cane Tip + Metal Shard",
                "img": "img/deductions/mix_ch3_2.jpg",
                "note": "Combine Chipped Cane Tip + Metal Shard to unlock Cane Tip Shard Match."
              },
              "inlineKws": [
                "k3_39",
                "k3_41"
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Heiji & Kazuha) — Pick: You helped",
            "img": "img/deductions/aff_ev3_2.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Party Venue",
              "bgId": "bg_035",
              "bgName": "Party Venue",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_13",
          "type": "FLOORPLAN",
          "loc": "Watchtower Showdown (Floorplan Investigation #3)",
          "floorplanId": 3,
          "action": "Floorplan Investigation #3 — Watchtower 3-Anchor Thread Trick",
          "detail": "Shows how opening the iron gate pulled the string and dropped Bjorn's body outside the window.",
          "actions": [
            {
              "tag": "FLOORPLAN",
              "text": "Midway through Heiji's Showdown, pick the 3 lettered anchor points <strong>IN EXACT ORDER</strong>:",
              "children": [
                {
                  "tag": "SPOT",
                  "text": "1st Anchor: <strong>Window Sill</strong> (top-center)"
                },
                {
                  "tag": "SPOT",
                  "text": "2nd Anchor: <strong>Wall Sconce Lamp</strong> (upper-right)"
                },
                {
                  "tag": "SPOT",
                  "text": "3rd Anchor: <strong>Spiral Stairs / Iron Bars Gate</strong> (right)"
                }
              ]
            },
            {
              "tag": "TOOL",
              "text": "Once all Ander Old Castle clues are collected, <code>Other</code> transforms into <code>Solved!</code> &mdash; tap <strong>I've Solved It!</strong> to begin Heiji's Deduction Showdown!",
              "toolId": "tool_solved",
              "toolName": "I've Solved It!",
              "toolPlate": "Solved!",
              "toolCardImg": "img/tools/tool_solved_card.png",
              "toolPlateImg": "img/tools/tool_solved_plate.png"
            }
          ],
          "bgLinks": [
            {
              "label": "Watchtower Showdown (Floorplan Investigation #3)",
              "bgId": "bg_041",
              "bgName": "Castle Front",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_14",
          "type": "REBUTTAL",
          "loc": "Obelisk / Party Venue (Heiji's Deduction Showdown)",
          "action": "Heiji's Deduction Showdown — Solve the Watchtower Hanging",
          "flowchart": {
            "id": "fc3",
            "title": "Chapter 3 — Full Case Flowchart (14 Cards)",
            "img": "img/flowchart/flowchart_ch3.png"
          },
          "keywordsUnlocked": [
            "k3_42"
          ],
          "substeps": [
            "Mysterious Hunter profile unlocks at showdown intro.",
            "Name the Culprit ('Who is the killer?'): Present Person <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_17\"><strong>Captain Gunnar</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span>.",
            "Present Keyword ('Which quote from Henrik points here?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_40\"><strong>Henrik's Jailbreak Timing</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote) OR <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_39\"><strong>Cell Key & Tunnel Map</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Present Keyword ('What was unnatural about Gunnar?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_30\"><strong>Kogorou Looked at Watchtower</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Choice ('True voice was...'): <strong>A recording</strong>.",
            "Present Rig Items ('Items used for that rig...'): Present <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_26\"><strong>Metal Rod (15 cm)</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>, <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_20\"><strong>Belt Marks</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>, <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_32\"><strong>Wall Sconce</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>, and <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_22\"><strong>Bjorn's Brand-New Cane</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Complete <strong>Floorplan #3</strong> (1. Window -> 2. Wall Sconce -> 3. Stairs / Iron Bars).",
            "Present Keyword ('What took that thread away?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_28\"><strong>Thread & Wood</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Present Keyword ('What draped over the body?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_27\"><strong>Black Sheet</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Handwriting Input ('What did Ran see?'): write <strong>CROW</strong> one letter at a time (<em>Case-insensitive in Patch v73+: CROW / Crow / crow accepted</em>).",
            "Rebuttal ('Spot the lie!'): Object to Line #6: <em>'Besides, I never climbed that tower'</em> -> Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_29\"><strong>Bandaged Hand</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Choice ('What's odd?'): <strong>No fingerprints</strong>.",
            "Present Keyword ('What clue shows how Bjorn died?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_21\"><strong>Yoshikawa Lines (Neck)</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Choice (<em>'Wiped what off?'</em>): <strong>Blood</strong>.",
            "Choice (<em>'Check what?'</em>): <strong>Shape of wound</strong>.",
            "Final Proof ('What is the final decisive proof?'): Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k3_19\"><strong>Jacket Lining Smudge</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>!"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Complete all <strong>16</strong> steps of Heiji's Showdown below with zero mistakes:",
              "inlineKws": [
                "k3_42"
              ]
            }
          ],
          "substepVisuals": {
            "0": {
              "type": "PRESENT",
              "title": "Present PERSON: Mysterious Hunter",
              "img": "img/deductions/present_c3_14_sub0_k3_42.jpg",
              "note": "Select 'Mysterious Hunter' and tap OK."
            },
            "1": {
              "type": "PRESENT",
              "title": "Present PERSON: Captain Gunnar",
              "img": "img/deductions/present_c3_14_sub1_k3_17.jpg",
              "note": "Select 'Captain Gunnar' and tap OK."
            },
            "2": {
              "type": "PRESENT",
              "title": "Present QUOTE: Henrik's Jailbreak Timing",
              "img": "img/deductions/present_c3_14_sub2_k3_40.jpg",
              "note": "Select 'Henrik's Jailbreak Timing' and tap OK."
            },
            "3": {
              "type": "PRESENT",
              "title": "Present QUOTE: Kogorou Looked at Watchtower",
              "img": "img/deductions/present_c3_14_sub3_k3_30.jpg",
              "note": "Select 'Kogorou Looked at Watchtower' and tap OK."
            },
            "4": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: A recording",
              "img": "img/deductions/choice_c3_14_sub4.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "5": {
              "type": "PRESENT",
              "title": "Present CLUE: Metal Rod (15 cm)",
              "img": "img/deductions/present_c3_14_sub5_k3_26.jpg",
              "note": "Select 'Metal Rod (15 cm)' and tap OK."
            },
            "6": {
              "type": "PRESENT",
              "title": "Present CLUE: Wall Sconce",
              "img": "img/deductions/present_c3_14_sub6_k3_32.jpg",
              "note": "Select 'Wall Sconce' and tap OK."
            },
            "7": {
              "type": "PRESENT",
              "title": "Present CLUE: Thread & Wood",
              "img": "img/deductions/present_c3_14_sub7_k3_28.jpg",
              "note": "Select 'Thread & Wood' and tap OK."
            },
            "8": {
              "type": "PRESENT",
              "title": "Present CLUE: Black Sheet",
              "img": "img/deductions/present_c3_14_sub8_k3_27.jpg",
              "note": "Select 'Black Sheet' and tap OK."
            },
            "9": {
              "type": "WRITING",
              "title": "Writing Quiz — Write: CROW",
              "img": "img/deductions/hw_ch3_crow.jpg",
              "note": "Write 'CROW' one letter at a time (C -> R -> O -> W), then tap OK. Case-insensitive in Patch v73+ (CROW / Crow / crow accepted)."
            },
            "10": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough CLUE: Bandaged Hand",
              "img": "img/deductions/break_c3_14_sub10_k3_29.jpg",
              "note": "Select 'Bandaged Hand' and tap OK."
            },
            "11": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: No fingerprints",
              "img": "img/deductions/choice_c3_14_sub11.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "12": {
              "type": "PRESENT",
              "title": "Present CLUE: Yoshikawa Lines (Neck)",
              "img": "img/deductions/present_c3_14_sub12_k3_21.jpg",
              "note": "Select 'Yoshikawa Lines (Neck)' and tap OK."
            },
            "13": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Blood",
              "img": "img/deductions/choice_c3_14_sub13a.jpg",
              "note": "Select 'Blood' (1:1 English v73)."
            },
            "14": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Shape of wound",
              "img": "img/deductions/choice_c3_14_sub13b.jpg",
              "note": "Select 'Shape of wound' (1:1 English v73)."
            },
            "15": {
              "type": "PRESENT",
              "title": "Present CLUE: Jacket Lining Smudge",
              "img": "img/deductions/present_c3_14_sub14_k3_19.jpg",
              "note": "Select 'Jacket Lining Smudge' and tap OK."
            }
          },
          "bgLinks": [
            {
              "label": "Obelisk / Party Venue (Heiji's Deduction Showdown)",
              "bgId": "bg_035",
              "bgName": "Party Venue",
              "ch": "ch3"
            }
          ]
        },
        {
          "id": "c3_15",
          "type": "MEMORY",
          "loc": "Party Venue",
          "action": "Unlock Event CG #3 & Finish Chapter 3",
          "detail": "Completes Chapter 3 with 42/42 Keywords, 4/4 Puzzle Pieces (12/24 total), Event CG #3, and 2/2 Floorplans!",
          "unlockEventId": "ev3",
          "actions": [
            {
              "tag": "CG",
              "text": "With Affection &ge; 50, watch the Banquet bonus scene to unlock <strong>Event CG #3 (Heiji &amp; Kazuha)</strong>!"
            },
            {
              "tag": "STORY",
              "text": "Continue through the Chapter 3 finale scenes to the Chapter Clear save screen (unlocks 2 bonus Movie Jigsaw Puzzles)."
            },
            {
              "tag": "INFO",
              "text": "<strong>Mini-Game Note (Verified):</strong> Chapters 2&ndash;5 contain <strong>zero</strong> action mini-games. Only the 2 Story Turbo Skateboard Chases (Ch. 1 &rarr; <strong>Solar Skateboard</strong> &amp; Final Ch. &rarr; <strong>Skateboard Master</strong>) unlock missable Keywords."
            }
          ],
          "bgLinks": [
            {
              "label": "Party Venue",
              "bgId": "bg_035",
              "bgName": "Party Venue",
              "ch": "ch3"
            }
          ]
        }
      ]
    },
    {
      "id": "ch4",
      "code": "CHAPTER 4",
      "title": "Chapter 4: The Shinkansen Mystery",
      "subtitle": "Freya's Twin Swap & Bullet Train Murder — 42 Keywords, 4 Puzzle Pieces (2 Missable!) & 2 Heart-Up Choices (+40 pts each)",
      "protagonist": "Edogawa Conan",
      "puzzles": [
        13,
        14,
        15,
        16
      ],
      "floorplans": [],
      "memories": [
        "ev4"
      ],
      "keywordCount": 42,
      "steps": [
        {
          "id": "c4_01",
          "type": "HEART",
          "loc": "School Route -> Cafe -> School Route",
          "heartId": "ev4_0",
          "eventId": "ev4",
          "action": "School Route, Heart-Up #1 (Ran) & Cafe Briefing",
          "detail": "CRITICAL: Chapter 4 ONLY has 2 Heart-Up choices (+40 each, need >= 50) — you MUST pick 'About Ran' here!",
          "keywordsUnlocked": [
            "k4_01",
            "k4_02",
            "k4_03",
            "k4_04",
            "k4_05",
            "k4_06",
            "k4_07",
            "k4_08",
            "k4_09",
            "k4_10",
            "k4_11",
            "k4_12"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Chapter start auto-unlocks <strong>8 core Profiles</strong> + <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_09\"><strong>Freya's Distinctive Ring</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
              "inlineKws": [
                "k4_01",
                "k4_02",
                "k4_03",
                "k4_04",
                "k4_05",
                "k4_06",
                "k4_07",
                "k4_08",
                "k4_09",
                "k4_12"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>School Route</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Detective Boys / Haibara</strong>",
                  "inlineKws": [
                    "k4_10",
                    "k4_11"
                  ]
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #1 (Ran) &rarr; <em>\"What's on my mind?\"</em>: select <strong>'About Ran'</strong> (<strong>+40 Affection</strong> — mandatory!)."
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Cafe</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Akamine &amp; Shimura</strong> (exhaust all 5 topics)."
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Back on <strong>School Route</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Akamine &amp; Shimura</strong> (exhaust both topics)."
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: About Ran",
            "img": "img/deductions/aff_ev4_0.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "School Route",
              "bgId": "bg_044",
              "bgName": "School Route",
              "ch": "ch4"
            },
            {
              "label": "Cafe",
              "bgId": "bg_045",
              "bgName": "Cafe",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_02",
          "type": "PUZZLE",
          "loc": "Tokyo Platform",
          "puzzleId": 13,
          "action": "MISSABLE Puzzle Piece #13 at Tokyo Platform",
          "detail": "You CANNOT return to Tokyo Platform after boarding — grab Piece #13 right now!",
          "keywordsUnlocked": [
            "k4_13"
          ],
          "actions": [
            {
              "tag": "LOOK",
              "text": "Inspect <strong>Tokyo Platform</strong> (<strong>BEFORE BOARDING!</strong>):",
              "children": [
                {
                  "tag": "PUZZLE",
                  "text": "Tap the <strong>distant skyscraper at the upper-right above the Shinkansen</strong> &rarr; <strong>MISSABLE PUZZLE PIECE #13</strong>!"
                }
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Sonoko &amp; Detective Boys</strong> (exhaust all topics to board the train).",
              "inlineKws": [
                "k4_13"
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Tokyo Platform",
              "bgId": "bg_050",
              "bgName": "Tokyo Platform",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_03",
          "type": "TALK",
          "loc": "Train Cabin (Cars 1–4)",
          "action": "Bullet Train Cabin Talks (Cars 1–4)",
          "detail": "Unlocks Startled by Kobayashi, Drunk Harassed Freya, Foreign Man Went to Car 1, and Conductor Yanase.",
          "keywordsUnlocked": [
            "k4_14",
            "k4_15",
            "k4_16",
            "k4_17"
          ],
          "actions": [
            {
              "tag": "TALK",
              "text": "<strong>Sonoko &amp; Detective Boys</strong> (exhaust all topics regarding the drunk passenger &amp; startled foreign woman).",
              "inlineKws": [
                "k4_14",
                "k4_15"
              ]
            },
            {
              "tag": "TALK",
              "text": "<strong>Det. Akamine &amp; Conductor Yanase</strong> (exhaust all topics about the foreign man heading to Car 1 and calming Yanase).",
              "inlineKws": [
                "k4_16",
                "k4_17"
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Train Cabin (Cars 1–4)",
              "bgId": "bg_046",
              "bgName": "Train Cabin",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_04",
          "type": "PUZZLE",
          "loc": "Train Deck -> Western Toilet",
          "puzzleId": 14,
          "action": "Train Deck Murder Discovery & Puzzle Piece #14",
          "detail": "Unlocks Car 4 Corridor Argument & Shin-Yokohama Stop.",
          "keywordsUnlocked": [
            "k4_18",
            "k4_19"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Train Deck</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Train Deck</strong> (2 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>sliding cabin door at the far end of the corridor</strong> &rarr; <strong>PUZZLE PIECE #14</strong>!",
                      "inlineKws": [
                        "k4_18",
                        "k4_19"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "After talking below, tap the <strong>Western Toilet door</strong> to discover the body."
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Onlookers &amp; Det. Akamine</strong> (exhaust both topics)."
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Train Deck",
              "bgId": "bg_047",
              "bgName": "Train Deck",
              "ch": "ch4"
            },
            {
              "label": "Western Toilet",
              "bgId": "bg_048",
              "bgName": "Western Toilet",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_05",
          "type": "PUZZLE",
          "loc": "Western Toilet",
          "puzzleId": 15,
          "action": "MISSABLE Puzzle Piece #15 Inside Western Toilet",
          "detail": "VERY TINY TARGET — zoom the circled atlas photo! You cannot re-enter for this piece later.",
          "actions": [
            {
              "tag": "LOOK",
              "text": "Inspect <strong>Western Toilet</strong> (<strong>BEFORE FINISHING!</strong>):",
              "children": [
                {
                  "tag": "PUZZLE",
                  "text": "Tap the <strong>tiny recessed toilet paper roll holder on the left wall</strong> &rarr; <strong>MISSABLE PUZZLE PIECE #15</strong>!"
                },
                {
                  "tag": "SPOT",
                  "text": "Inspect the main crime scene area to advance."
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Western Toilet",
              "bgId": "bg_048",
              "bgName": "Western Toilet",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_06",
          "type": "CHOICE",
          "loc": "Train Cabin & Train Deck",
          "action": "Partner Select #1, 'Lie' Dying Message & Ring Swap Deduction",
          "detail": "Unlocks Blood Message 'Lie', Car 1 Suspicious Item Report, and Crime Scene Cell Photo.",
          "keywordsUnlocked": [
            "k4_20",
            "k4_21",
            "k4_22"
          ],
          "actions": [
            {
              "tag": "PARTNER",
              "text": "Partner Select #1 &rarr; Pick <strong>Haibara</strong>, <strong>Sonoko</strong>, or <strong>Detective Boys</strong>."
            },
            {
              "tag": "CHOICE",
              "text": "Prompt <em>'Judging by facts...'</em> &rarr; Pick <strong>'It looks like suicide'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: It looks like suicide",
                "img": "img/deductions/choice_c4_06_49.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "MOVE",
              "text": "<strong>Train Deck</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Akamine</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "<em>\"'Lie' in Japanese?\"</em> &rarr; Pick <strong>'Uso (A lie)'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Uso (A lie)",
                        "img": "img/deductions/choice_c4_06_50.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      },
                      "inlineKws": [
                        "k4_20"
                      ]
                    },
                    {
                      "tag": "CHOICE",
                      "text": "<em>'Who should we ask?'</em> &rarr; Pick <strong>'Conductor Yanase'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Conductor Yanase",
                        "img": "img/deductions/choice_c4_06_51.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ],
                  "inlineKws": [
                    "k4_22"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Train Cabin</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Conductor Yanase</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Suspicious Item'</strong>",
                      "inlineKws": [
                        "k4_21"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Back on <strong>Train Deck</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "<em>'This body is...'</em> &rarr; Pick <strong>'Not Freya'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Not Freya",
                    "img": "img/deductions/choice_c4_06_52.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                },
                {
                  "tag": "CHOICE",
                  "text": "<em>'Who wore the ring?'</em> &rarr; Pick <strong>'Foreign Woman'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Foreign Woman",
                    "img": "img/deductions/choice_c4_06_53.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Train Cabin",
              "bgId": "bg_046",
              "bgName": "Train Cabin",
              "ch": "ch4"
            },
            {
              "label": "Train Deck",
              "bgId": "bg_047",
              "bgName": "Train Deck",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_07",
          "type": "HEART",
          "loc": "Train Deck (Car 1)",
          "heartId": "ev4_1",
          "eventId": "ev4",
          "action": "AGATHA Call With Heiji — Heart-Up #2 (Ran)",
          "detail": "CRITICAL: Guarantees Event CG #4 later in Chapter 4!",
          "actions": [
            {
              "tag": "HEART",
              "text": "On the Car 1 Deck AGATHA call &rarr; <em>'Answer to Heiji?'</em>: select <strong>'Of course I am...'</strong> (<strong>+40 Affection</strong>; total <strong>80 &ge; 50</strong>!)."
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: Of course I am...",
            "img": "img/deductions/aff_ev4_1.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Train Deck (Car 1)",
              "bgId": "bg_047",
              "bgName": "Train Deck",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_08",
          "type": "CHOICE",
          "loc": "Japanese Toilet & Train Cabin",
          "action": "Partner Select #2, Japanese Toilet & Suspect Alibis",
          "detail": "Unlocks Hid in Japanese Toilet, Miura, Kobayashi, Ochiai, Miura's Car 4 Alibi, Kurose's False Car 4 Tale, and Suspicious Train Suicide.",
          "keywordsUnlocked": [
            "k4_23",
            "k4_24",
            "k4_25",
            "k4_26",
            "k4_27",
            "k4_28",
            "k4_29"
          ],
          "actions": [
            {
              "tag": "PARTNER",
              "text": "Partner Select #2 &rarr; Pick your partner."
            },
            {
              "tag": "MOVE",
              "text": "<strong>Train Deck / Japanese Toilet</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Shimura</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "<em>'What stood out?'</em> &rarr; Pick <strong>'Hiding in the squat toilet'</strong> (or <strong>'They hid in the squat stall'</strong>).",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Hiding in the squat toilet",
                        "img": "img/deductions/choice_c4_08_54.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      },
                      "inlineKws": [
                        "k4_23"
                      ]
                    },
                    {
                      "tag": "CHOICE",
                      "text": "<em>'Which passengers?'</em> &rarr; Pick <strong>'Returned to seats'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Returned to seats",
                        "img": "img/deductions/choice_c4_08_55.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ]
                }
              ],
              "inlineKws": [
                "k4_29"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Train Cabin</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "<em>'What to do first?'</em> &rarr; Pick <strong>'Check their alibis'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Check their alibis",
                    "img": "img/deductions/choice_c4_08_56.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                },
                {
                  "tag": "TALK",
                  "text": "Exhaust all alibi topics with <strong>Miura</strong>, <strong>Kurose</strong>, <strong>Kobayashi</strong> &amp; <strong>Ochiai</strong>.",
                  "inlineKws": [
                    "k4_24",
                    "k4_25",
                    "k4_26",
                    "k4_27",
                    "k4_28"
                  ]
                },
                {
                  "tag": "CHOICE",
                  "text": "<em>'To find proof?'</em> &rarr; Pick <strong>'Check their items'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Check their items",
                    "img": "img/deductions/choice_c4_08_57.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Japanese Toilet",
              "bgId": "bg_049",
              "bgName": "Japanese Toilet",
              "ch": "ch4"
            },
            {
              "label": "Train Cabin",
              "bgId": "bg_046",
              "bgName": "Train Cabin",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_09",
          "type": "CHOICE",
          "loc": "Train Cabin (Belongings Questioning)",
          "action": "Partner Select #3 (MUST Pick Haibara Ai!) & Belongings Talks",
          "detail": "100% Tip: Choosing Haibara Ai at Partner Select #3 unlocks the missable Keyword #38 ('Colored Contact Lenses') which Sonoko & the Detective Boys miss!",
          "keywordsUnlocked": [
            "k4_30",
            "k4_31",
            "k4_32",
            "k4_33",
            "k4_34",
            "k4_35",
            "k4_36",
            "k4_37",
            "k4_38"
          ],
          "actions": [
            {
              "tag": "PARTNER",
              "text": "Partner Select #3 &rarr; <strong>MUST PICK HAIBARA AI!</strong> (Required for 42/42 Keywords — only Haibara spots Kobayashi's <em>Colored Contact Lenses</em>!)",
              "inlineKws": [
                "k4_38"
              ]
            },
            {
              "tag": "TALK",
              "text": "Exhaust ALL belongings &amp; travel-reason topics with <strong>Miura</strong>, <strong>Kurose</strong>, <strong>Kobayashi</strong>, <strong>Ochiai</strong> &amp; <strong>Det. Akamine</strong>.",
              "inlineKws": [
                "k4_30",
                "k4_31",
                "k4_32",
                "k4_34",
                "k4_35",
                "k4_36",
                "k4_37"
              ]
            },
            {
              "tag": "CHOICE",
              "text": "<em>'What bugs me?'</em> &rarr; Pick <strong>\"The body's handgun\"</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: The body's handgun",
                "img": "img/deductions/choice_c4_09_58.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              },
              "inlineKws": [
                "k4_33"
              ]
            },
            {
              "tag": "CHOICE",
              "text": "<em>'What to check?'</em> &rarr; Pick <strong>'Gunpowder results'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Gunpowder results",
                "img": "img/deductions/choice_c4_09_59.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            }
          ],
          "bgLinks": [
            {
              "label": "Train Cabin (Belongings Questioning)",
              "bgId": "bg_046",
              "bgName": "Train Cabin",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_10",
          "type": "PUZZLE",
          "loc": "Suspects' Belongings (Train Cabin)",
          "puzzleId": 16,
          "action": "Inspect All 6 Belongings (Puzzle Piece #16) & '4C' Keyboard Cipher",
          "detail": "Completes all 4/4 Puzzle Pieces in Chapter 4 and unlocks 'PC Keyboard 4 & C'!",
          "keywordsUnlocked": [
            "k4_39"
          ],
          "actions": [
            {
              "tag": "TALK",
              "text": "<strong>Detective Boys / Haibara</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "<em>\"What's bugging me?\"</em> &rarr; Pick <strong>'Dying message'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Dying message",
                    "img": "img/deductions/choice_c4_10_60.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                },
                {
                  "tag": "CHOICE",
                  "text": "<em>'Anything else?'</em> &rarr; Pick <strong>\"Suspects' items\"</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Suspects' items",
                    "img": "img/deductions/choice_c4_10_61.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ],
              "inlineKws": [
                "k4_39"
              ]
            },
            {
              "tag": "LOOK",
              "text": "Inspect <strong>Suspects' Belongings</strong> (tap ALL 6 items!):",
              "children": [
                {
                  "tag": "SPOT",
                  "text": "Tap <strong>Model Gun</strong>, <strong>Multi-Tool</strong>, <strong>IC Recorder &amp; Speaker</strong>, <strong>Jackknife</strong> &amp; <strong>Ochiai's Bag</strong>."
                },
                {
                  "tag": "PUZZLE",
                  "text": "Tap <strong>Kobayashi's Laptop</strong> (lower-right panel) &rarr; <strong>PUZZLE PIECE #16</strong>!"
                }
              ]
            },
            {
              "tag": "WRITING",
              "text": "Handwriting Input #1 (Number on <strong>'u'</strong> key) &rarr; Write <strong>4</strong>.",
              "visual": {
                "type": "WRITING",
                "title": "Writing Quiz #1 — Write: 4",
                "img": "img/deductions/hw_ch4_4.jpg",
                "note": "Write '4' clearly on the pad (Number Mode), then tap OK."
              }
            },
            {
              "tag": "WRITING",
              "text": "Handwriting Input #2 (Letter on <strong>'so'</strong> key) &rarr; Write <strong>C</strong> (<em>case-insensitive in Patch v73+: C / c accepted</em>).",
              "visual": {
                "type": "WRITING",
                "title": "Writing Quiz #2 — Write: C",
                "img": "img/deductions/hw_ch4_c.jpg",
                "note": "Write 'C' on the pad, then tap OK. Case-insensitive in Patch v73+ (C / c accepted)."
              }
            },
            {
              "tag": "CHOICE",
              "text": "Prompt <em>'Ask Akamine what?'</em> &rarr; Pick <strong>\"Suspects' seats\"</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Suspects' seats",
                "img": "img/deductions/choice_c4_10_62.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            }
          ],
          "bgLinks": [
            {
              "label": "Suspects' Belongings (Train Cabin)",
              "bgId": "bg_046",
              "bgName": "Train Cabin",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_11",
          "type": "MEMORY",
          "loc": "Train Deck -> Western Toilet -> Train Cabin",
          "action": "Unlock Event CG #4 & Final Forensic Confirmation",
          "detail": "Unlocks Roald's Twin Sister Info, Spotless Shirt, and Jacket-Only GSR Test (all 42/42 Keywords complete!).",
          "unlockEventId": "ev4",
          "keywordsUnlocked": [
            "k4_40",
            "k4_41",
            "k4_42"
          ],
          "actions": [
            {
              "tag": "CG",
              "text": "Heiji calls with Elder Roald's Twin Sister info; with Affection &ge; 50, Ran's long-distance call unlocks <strong>Event CG #4 (Conan &amp; Ran)</strong>!",
              "inlineKws": [
                "k4_40"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Train Cabin</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Det. Akamine</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Investigation'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'What did you learn?'</strong>"
                    },
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Ask him what?'</em> &rarr; Pick <strong>'How test was done'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: How test was done",
                        "img": "img/deductions/choice_c4_11_63.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      },
                      "inlineKws": [
                        "k4_42"
                      ]
                    }
                  ],
                  "inlineKws": [
                    "k4_41"
                  ]
                }
              ]
            },
            {
              "tag": "TOOL",
              "text": "After completing all Shinkansen investigations, tap <code>Other</code> &rarr; <strong>Stun-Gun Wristwatch</strong> (<code>Watch</code>) to start the Sleeping Kogorou Showdown.",
              "toolId": "tool_wristwatch",
              "toolName": "Stun-Gun Wristwatch",
              "toolPlate": "Watch",
              "toolCardImg": "img/tools/tool_wristwatch_card.png",
              "toolPlateImg": "img/tools/tool_wristwatch_plate.png"
            }
          ],
          "bgLinks": [
            {
              "label": "Train Deck",
              "bgId": "bg_047",
              "bgName": "Train Deck",
              "ch": "ch4"
            },
            {
              "label": "Western Toilet",
              "bgId": "bg_048",
              "bgName": "Western Toilet",
              "ch": "ch4"
            },
            {
              "label": "Train Cabin",
              "bgId": "bg_046",
              "bgName": "Train Cabin",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_12",
          "type": "REBUTTAL",
          "loc": "Train Cabin (Deduction Showdown)",
          "action": "Shinkansen Deduction Showdown — Expose Seat 4C's Killer",
          "flowchart": {
            "id": "fc4",
            "title": "Chapter 4 — Full Case Flowchart (14 Cards)",
            "img": "img/flowchart/flowchart_ch4.png"
          },
          "substeps": [
            "Choice ('What is the key?'): <strong>Victim's true ID</strong>.",
            "Present Keyword ('Proof not Freya?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_12\"><strong>Freya & Look-Alike Woman</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote) -> <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_09\"><strong>Freya's Distinctive Ring</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Choice (<em>'Who is the victim?'</em>): <strong>Swapped woman</strong>.",
            "Choice (<em>'Proof of swap?'</em>): <strong>Freya's Ring</strong>.",
            "Present Keyword ('What details on Freya?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_40\"><strong>Roald's Twin Sister Info</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Choice (<em>'What was the plan?'</em>): <strong>Twin's fake suicide</strong>.",
            "Choice (<em>'Why did she die?'</em>): <strong>Akamine looked away</strong>.",
            "Name the Culprit ('Who is the killer?'): Present Person <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_24\"><strong>Miura Naohiko</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span>.",
            "Rebuttal #1 ('Spot the lie!'): Object to Line #5 (<em>\"I was on Car 4's deck back then...\"</em>) -> Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_23\"><strong>Hid in Japanese Toilet</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Handwriting Input ('Message left?'): write <strong>Lie</strong> one letter at a time (<em>case-insensitive in Patch v73+: Lie / LIE / lie accepted</em>).",
            "Present Keyword (\"Second meaning of 'Lie' is...?\"): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_39\"><strong>PC Keyboard '4' & 'C'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue) -> Choice (\"What is '4C'?\"): <strong>Killer's seat</strong>.",
            "Present Keywords (\"Akamine's clue on zero residue?\" & \"Proof backing Akamine's clue?\"): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_36\"><strong>Akamine's Strange Feeling</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote) & <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_41\"><strong>Spotless Shirt</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Choice (\"Miura's item?\"): <strong>Swiss army knife</strong>.",
            "Rebuttal #2 ('Spot the lie!'): Object to Line #4 (<em>'He saw me on 4! Kurose-san did!'</em>) -> Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k4_27\"><strong>Kurose's False Car 4 Tale</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Final Choice #1 (<em>'Residue is where?'</em>): <strong>His pants</strong>.",
            "Final Choice #2 (<em>'What is he hiding?'</em>): <strong>A silencer</strong>!"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Complete all <strong>16</strong> Shinkansen Showdown answers below with zero mistakes:"
            }
          ],
          "substepVisuals": {
            "0": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Victim's true ID",
              "img": "img/deductions/choice_c4_12_sub0.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "1": {
              "type": "PRESENT",
              "title": "Present QUOTE: Freya & Look-Alike Woman",
              "img": "img/deductions/present_c4_12_sub1_k4_12.jpg",
              "note": "Select 'Freya & Look-Alike Woman' and tap OK."
            },
            "2": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Swapped woman",
              "img": "img/deductions/choice_c4_12_sub2a.jpg",
              "note": "Select 'Swapped woman' (1:1 English v73)."
            },
            "3": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Freya's Ring",
              "img": "img/deductions/choice_c4_12_sub2b.jpg",
              "note": "Select \"Freya's Ring\" (1:1 English v73)."
            },
            "4": {
              "type": "PRESENT",
              "title": "Present QUOTE: Roald's Twin Sister Info",
              "img": "img/deductions/present_c4_12_sub3_k4_40.jpg",
              "note": "Select 'Roald's Twin Sister Info' and tap OK."
            },
            "5": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Twin's fake suicide",
              "img": "img/deductions/choice_c4_12_sub4a.jpg",
              "note": "Select \"Twin's fake suicide\" (1:1 English v73)."
            },
            "6": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Akamine looked away",
              "img": "img/deductions/choice_c4_12_sub4b.jpg",
              "note": "Select 'Akamine looked away' (1:1 English v73)."
            },
            "7": {
              "type": "PRESENT",
              "title": "Present PERSON: Miura Naohiko",
              "img": "img/deductions/present_c4_12_sub5_k4_24.jpg",
              "note": "Select 'Miura Naohiko' and tap OK."
            },
            "8": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough QUOTE: Hid in Japanese Toilet",
              "img": "img/deductions/break_c4_12_sub6_k4_23.jpg",
              "note": "Select 'Hid in Japanese Toilet' and tap OK."
            },
            "9": {
              "type": "WRITING",
              "title": "Writing Quiz — Write: Lie",
              "img": "img/deductions/hw_ch4_lie.jpg",
              "note": "Write 'Lie' one letter at a time (L -> i -> e), then tap OK. Case-insensitive in Patch v73+ (Lie / LIE / lie accepted)."
            },
            "10": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Killer's seat",
              "img": "img/deductions/choice_c4_12_sub8.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "11": {
              "type": "PRESENT",
              "title": "Present QUOTE: Akamine's Strange Feeling",
              "img": "img/deductions/present_c4_12_sub9_k4_36.jpg",
              "note": "Select 'Akamine's Strange Feeling' and tap OK."
            },
            "12": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Swiss army knife",
              "img": "img/deductions/choice_c4_12_sub10.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "13": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough QUOTE: Kurose's False Car 4 Tale",
              "img": "img/deductions/break_c4_12_sub11_k4_27.jpg",
              "note": "Select 'Kurose's False Car 4 Tale' and tap OK."
            },
            "14": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: His pants",
              "img": "img/deductions/choice_c4_12_sub12a.jpg",
              "note": "Select 'His pants' (1:1 English v73)."
            },
            "15": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: A silencer",
              "img": "img/deductions/choice_c4_12_sub12b.jpg",
              "note": "Select 'A silencer' (1:1 English v73)."
            }
          },
          "bgLinks": [
            {
              "label": "Train Cabin (Deduction Showdown)",
              "bgId": "bg_046",
              "bgName": "Train Cabin",
              "ch": "ch4"
            }
          ]
        },
        {
          "id": "c4_13",
          "type": "STORY",
          "loc": "Shin-Yokohama Platform",
          "action": "Shin-Yokohama Finale & Chapter 4 Clear",
          "detail": "Completes Chapter 4 with 42/42 Keywords, 4/4 Puzzle Pieces (16/24 total), and Event CG #4!",
          "actions": [
            {
              "tag": "STORY",
              "text": "Clear Conan's Shinkansen climax action &amp; watch the Shin-Yokohama Platform wrap-up cutscene, then save at the Chapter 4 Clear screen."
            },
            {
              "tag": "INFO",
              "text": "<strong>Mini-Game Note (Verified):</strong> Chapters 2&ndash;5 contain <strong>zero</strong> action mini-games. Only the 2 Story Turbo Skateboard Chases (Ch. 1 &rarr; <strong>Solar Skateboard</strong> &amp; Final Ch. &rarr; <strong>Skateboard Master</strong>) unlock missable Keywords."
            }
          ],
          "bgLinks": [
            {
              "label": "Shin-Yokohama Platform",
              "bgId": "bg_051",
              "bgName": "Shin-Yoko Stn.",
              "ch": "ch4"
            }
          ]
        }
      ]
    },
    {
      "id": "ch5",
      "code": "CHAPTER 5",
      "title": "Chapter 5: The Royal Palace Motive",
      "subtitle": "Police Chief Vali's Murder — 43 Keywords, 4 Puzzle Pieces, 1 Floorplan & 3 Heart-Up Choices (+26 pts each)",
      "protagonist": "Hattori Heiji",
      "puzzles": [
        17,
        18,
        19,
        20
      ],
      "floorplans": [
        4
      ],
      "memories": [
        "ev5"
      ],
      "keywordCount": 43,
      "steps": [
        {
          "id": "c5_01",
          "type": "HEART",
          "loc": "Palace Entrance -> Hallway",
          "heartId": "ev5_0",
          "eventId": "ev5",
          "action": "Ander Palace Arrival & Heart-Up #1 (Kazuha)",
          "detail": "Do NOT pick 'Bad taste'.",
          "keywordsUnlocked": [
            "k5_01",
            "k5_02",
            "k5_03",
            "k5_04",
            "k5_05",
            "k5_06",
            "k5_07"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Chapter start auto-unlocks <strong>5 core Profiles</strong> + <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_06\"><strong>Police Chief Vali</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
              "inlineKws": [
                "k5_01",
                "k5_02",
                "k5_03",
                "k5_04",
                "k5_05",
                "k5_06"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong> &rarr; meet <strong>General Jurgen</strong>",
              "children": [
                {
                  "tag": "HEART",
                  "text": "Heart-Up #1 (Kazuha) &rarr; <em>'How do you reply?'</em>: select <strong>'...Huh?'</strong> (<strong>+26 Affection</strong>)!"
                }
              ],
              "inlineKws": [
                "k5_07"
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Heiji & Kazuha) — Pick: ...Huh?",
            "img": "img/deductions/aff_ev5_0.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Palace Entrance",
              "bgId": "bg_052",
              "bgName": "Palace Entrance",
              "ch": "ch5"
            },
            {
              "label": "Hallway",
              "bgId": "bg_053",
              "bgName": "Hallway",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_02",
          "type": "PUZZLE",
          "loc": "Palace Salon -> Prince's Office",
          "puzzleId": 19,
          "action": "Palace Salon (Puzzle Piece #19) & Prince Preben's Office",
          "detail": "Piece #19 can also be picked up during later Salon visits.",
          "keywordsUnlocked": [
            "k5_08",
            "k5_09",
            "k5_10",
            "k5_11"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Palace Salon</strong> (meet Lord Jaeger, Ander Noblewomen &amp; Butler Ole)",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Palace Salon</strong>:",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>fireplace grate at the center-back wall</strong> &rarr; <strong>PUZZLE PIECE #19</strong>!"
                    }
                  ]
                }
              ],
              "inlineKws": [
                "k5_08",
                "k5_09",
                "k5_10"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Prince's Office</strong> &rarr; meet <strong>Prince Preben</strong>.",
              "inlineKws": [
                "k5_11"
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Palace Salon",
              "bgId": "bg_055",
              "bgName": "Salon",
              "ch": "ch5"
            },
            {
              "label": "Prince's Office",
              "bgId": "bg_065",
              "bgName": "Prince's Office",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_03",
          "type": "HEART",
          "loc": "Guest Bedroom -> Salon",
          "heartId": "ev5_1",
          "eventId": "ev5",
          "action": "Guest Bedroom Heart-Up #2, Partner Selects & Alanna's Secret",
          "detail": "Unlocks Alanna/Sigyn's true identity and the Onimaru Village Folktale.",
          "keywordsUnlocked": [
            "k5_12",
            "k5_13",
            "k5_14"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Guest Bedroom</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>\"Who is 'little girl'?\"</em> &rarr; Pick <strong>'The Princess'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: The Princess",
                    "img": "img/deductions/choice_c5_03_69.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #2 (Kazuha) &rarr; <em>'How do you reply?'</em>: select <strong>'Ignore her'</strong> (<strong>+26 Affection</strong>; total <strong>52 &ge; 50</strong>!)."
                },
                {
                  "tag": "PARTNER",
                  "text": "Partner Select #1 &rarr; Pick <strong>TOUYAMA KAZUHA</strong>!"
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Palace Salon</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Alanna</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Old Castle'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'This Country'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Folktale'</strong>",
                      "inlineKws": [
                        "k5_14"
                      ]
                    },
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Who is Alanna really?'</em> &rarr; Pick <strong>'Police officer'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Police officer",
                        "img": "img/deductions/choice_c5_03_70.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ],
                  "inlineKws": [
                    "k5_12",
                    "k5_13"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "Return to <strong>Guest Bedroom</strong>",
              "children": [
                {
                  "tag": "PARTNER",
                  "text": "Partner Select #2 &rarr; Pick <strong>TOUYAMA KAZUHA</strong> &rarr; head to Dining Hall."
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Heiji & Kazuha) — Pick: Ignore her",
            "img": "img/deductions/aff_ev5_1.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Guest Bedroom",
              "bgId": "bg_059",
              "bgName": "Guest Bedroom",
              "ch": "ch5"
            },
            {
              "label": "Salon",
              "bgId": "bg_055",
              "bgName": "Salon",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_04",
          "type": "PUZZLE",
          "loc": "Under King's Window",
          "puzzleId": 17,
          "action": "Inspect Vali's Body Under King's Window & Grab Puzzle Piece #17",
          "detail": "Unlocks Hidden Body in Bushes, Stab Weapon, and Broken Bones & Wet Back.",
          "keywordsUnlocked": [
            "k5_15",
            "k5_16",
            "k5_17"
          ],
          "actions": [
            {
              "tag": "LOOK",
              "text": "Inspect <strong>Under King's Window</strong> (3 spots):",
              "children": [
                {
                  "tag": "PUZZLE",
                  "text": "Tap the <strong>grassy ground around Vali's body</strong> &rarr; <strong>PUZZLE PIECE #17</strong>!",
                  "inlineKws": [
                    "k5_15"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "Tap the <strong>knife plunged in his back</strong> (<em>Stab Weapon</em>).",
                  "inlineKws": [
                    "k5_16"
                  ]
                },
                {
                  "tag": "SPOT",
                  "text": "Tap his <strong>body / broken bones</strong> (<em>Broken Bones &amp; Wet Back</em>).",
                  "inlineKws": [
                    "k5_17"
                  ]
                }
              ]
            },
            {
              "tag": "CHOICE",
              "text": "1. <em>'What does the scene show?'</em> &rarr; Pick <strong>'Killed somewhere else'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: Killed somewhere else",
                "img": "img/deductions/choice_c5_04_71.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            },
            {
              "tag": "CHOICE",
              "text": "2. <em>'Where did the body come?'</em> &rarr; Pick <strong>'From above'</strong>.",
              "visual": {
                "type": "CHOICE",
                "title": "3-Choice Quiz — Pick: From above",
                "img": "img/deductions/choice_c5_04_72.jpg",
                "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
              }
            }
          ],
          "bgLinks": [
            {
              "label": "Under King's Window",
              "bgId": "bg_062",
              "bgName": "Under King Window",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_05",
          "type": "PUZZLE",
          "loc": "Vali's Office",
          "puzzleId": 18,
          "action": "Inspect Vali's Office & Grab Puzzle Piece #18",
          "detail": "Inspecting all 4 hotspots unlocks every office clue cleanly.",
          "keywordsUnlocked": [
            "k5_24",
            "k5_25",
            "k5_26"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Vali's Office</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Vali's Office</strong> (4 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap <strong>Vali's mahogany desk on the left</strong> &rarr; <strong>PUZZLE PIECE #18</strong>!"
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>ornate carpet</strong> (<em>Lavish Office Carpet</em>).",
                      "inlineKws": [
                        "k5_24"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>dark blood / water stain</strong> on the carpet (<em>Bloody Wet Carpet</em>).",
                      "inlineKws": [
                        "k5_25"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>large refrigerator</strong> (<em>Large Refrigerator</em>).",
                      "inlineKws": [
                        "k5_26"
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Vali's Office",
              "bgId": "bg_064",
              "bgName": "Vali's Office",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_06",
          "type": "CHOICE",
          "loc": "Outside King Room -> Dining Hall -> Courtyard -> Palace Entrance",
          "action": "Palace Witness Sweep (4 Locations — Visit Dining Hall Before Courtyard!)",
          "detail": "Visit Dining Hall BEFORE Courtyard so you already have 'Ole's Bandaged Hand' ready to show the maid!",
          "keywordsUnlocked": [
            "k5_19",
            "k5_20",
            "k5_21",
            "k5_18"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Outside King Room</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Guard</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Room Access'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Butler'</strong>"
                    },
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Who locked the door?'</em> &rarr; Pick <strong>'Chief Vali'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Chief Vali",
                        "img": "img/deductions/choice_c5_06_73.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ],
                  "inlineKws": [
                    "k5_18"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Dining Hall</strong> (visit BEFORE Courtyard!)",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Butler Ole</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Caring for King'</strong>",
                      "inlineKws": [
                        "k5_19",
                        "k5_20"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Noticed Anything'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Hand Injury'</strong> (unlocks <em>Ole's Bandaged Hand</em>)"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Courtyard</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Maid</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'First Discoverer'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Butler'</strong>"
                    },
                    {
                      "tag": "PRESENT",
                      "text": "Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_21\"><strong>'Ole's Bandaged Hand'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present CLUE: Ole's Bandaged Hand",
                        "img": "img/deductions/present_c5_06_k5_21.jpg",
                        "note": "Select 'Ole's Bandaged Hand' and tap OK."
                      },
                      "inlineKws": [
                        "k5_21"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Butler'</strong> (again to get updated testimony)"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Palace Entrance</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Guard</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'What can we deduce?'</em> &rarr; Pick <strong>'Someone inside palace'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Someone inside palace",
                        "img": "img/deductions/choice_c5_06_74.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Outside King Room",
              "bgId": "bg_066",
              "bgName": "Outside King Room",
              "ch": "ch5"
            },
            {
              "label": "Dining Hall",
              "bgId": "bg_057",
              "bgName": "Dining Hall",
              "ch": "ch5"
            },
            {
              "label": "Courtyard",
              "bgId": "bg_063",
              "bgName": "Courtyard",
              "ch": "ch5"
            },
            {
              "label": "Palace Entrance",
              "bgId": "bg_052",
              "bgName": "Palace Entrance",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_07",
          "type": "PUZZLE",
          "loc": "Guest Bedroom -> Prince's Office -> Hallway",
          "puzzleId": 20,
          "heartId": "ev5_2",
          "eventId": "ev5",
          "action": "Guest Bedroom (Piece #20 & Heart-Up #3), Preben & Forensics",
          "detail": "Completes all 4/4 Puzzle Pieces in Chapter 5 and maxes out Kazuha's Affection!",
          "keywordsUnlocked": [
            "k5_22",
            "k5_23",
            "k5_27",
            "k5_29",
            "k5_30",
            "k5_31",
            "k5_28"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Guest Bedroom</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Guest Bedroom</strong>:",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>wooden nightstand between the twin beds</strong> &rarr; <strong>PUZZLE PIECE #20</strong>!",
                      "inlineKws": [
                        "k5_22",
                        "k5_29"
                      ]
                    }
                  ]
                },
                {
                  "tag": "TALK",
                  "text": "<strong>Touyama Kazuha</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Blue Dahlia'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'The Book'</strong>"
                    }
                  ]
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #3 (Kazuha) &rarr; <em>'How do you reply?'</em>: select <strong>'Sorry, forgive me'</strong> (<strong>+26 Affection</strong>; total <strong>78/78</strong>)."
                },
                {
                  "tag": "TOOL",
                  "text": "Still in the <strong>Guest Bedroom</strong>, tap <code>Other</code> &rarr; <strong>AGATHA Comm.</strong> (<code>Comm.</code>) to share the Royal Palace discoveries with Conan.",
                  "toolId": "tool_agatha",
                  "toolName": "AGATHA Comm.",
                  "toolPlate": "Comm.",
                  "toolCardImg": "img/tools/tool_agatha_card.png",
                  "toolPlateImg": "img/tools/tool_agatha_plate.png"
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Prince's Office</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Prince Preben</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "Both <strong>'About Vali'</strong> topics",
                      "inlineKws": [
                        "k5_23"
                      ]
                    },
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'What contradicts it?'</em> &rarr; Pick <strong>'Secret talks with King'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Secret talks with King",
                        "img": "img/deductions/choice_c5_07_75.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong> (receive Forensics Report) &rarr; <strong>Guest Bedroom</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "<em>'What did Ole carry?'</em> &rarr; Pick <strong>'A carpet'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: A carpet",
                    "img": "img/deductions/choice_c5_07_76.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  },
                  "inlineKws": [
                    "k5_31"
                  ]
                },
                {
                  "tag": "CHOICE",
                  "text": "<em>'Where was Vali killed?'</em> &rarr; Pick <strong>\"King's bedroom\"</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: King's bedroom",
                    "img": "img/deductions/choice_c5_07_77.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  },
                  "inlineKws": [
                    "k5_30"
                  ]
                }
              ],
              "inlineKws": [
                "k5_27"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong> &rarr; meet <strong>Goose</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Goose</strong> (exhaust both topics).",
                  "inlineKws": [
                    "k5_28"
                  ]
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Heiji & Kazuha) — Pick: Sorry, forgive me",
            "img": "img/deductions/aff_ev5_2.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Guest Bedroom",
              "bgId": "bg_059",
              "bgName": "Guest Bedroom",
              "ch": "ch5"
            },
            {
              "label": "Prince's Office",
              "bgId": "bg_065",
              "bgName": "Prince's Office",
              "ch": "ch5"
            },
            {
              "label": "Hallway",
              "bgId": "bg_053",
              "bgName": "Hallway",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_08",
          "type": "FLOORPLAN",
          "loc": "King's Bedroom (Floorplan Investigation #4)",
          "floorplanId": 4,
          "action": "King's Bedroom & Floorplan Investigation #4 (Vanity Stool)",
          "detail": "Unlocks King Henning and all 5 King's Bedroom Clues!",
          "keywordsUnlocked": [
            "k5_36",
            "k5_37",
            "k5_38",
            "k5_39",
            "k5_40",
            "k5_41"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Outside King Room</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Guard</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Dulles Bag'</strong>"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>King's Bedroom</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>King Henning</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Vali's Death'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Noticed Anything'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Missing Carpet'</strong>",
                      "children": [
                        {
                          "tag": "PRESENT",
                          "text": "Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_24\"><strong>'Lavish Office Carpet'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                          "visual": {
                            "type": "PRESENT",
                            "title": "Present CLUE: Lavish Office Carpet",
                            "img": "img/deductions/present_c5_08_k5_24.jpg",
                            "note": "Select 'Lavish Office Carpet' and tap OK."
                          }
                        }
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Flower Vase'</strong>",
                      "inlineKws": [
                        "k5_40"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Dulles Bag'</strong>"
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Target Pistol'</strong>",
                      "inlineKws": [
                        "k5_38"
                      ]
                    }
                  ],
                  "inlineKws": [
                    "k5_36"
                  ]
                },
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>King's Bedroom</strong> (4 spots):",
                  "children": [
                    {
                      "tag": "FLOORPLAN",
                      "text": "Tap the <strong>Vanity Stool</strong> &rarr; Floorplan Check #4 (<em>'Where did the stool originally belong?'</em>): pick the lettered marker directly <strong>IN FRONT OF THE DRESSER</strong> (top-left corner)!",
                      "inlineKws": [
                        "k5_39"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>Flower Vase</strong> &amp; <strong>Scattered Petals</strong>",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'Why are they far apart?'</em> &rarr; Pick <strong>'The vase was moved'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: The vase was moved",
                            "img": "img/deductions/choice_c5_08_78.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ],
                      "inlineKws": [
                        "k5_41"
                      ]
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap <strong>Vali's Bag</strong> &amp; the <strong>Wall Pistol</strong>.",
                      "inlineKws": [
                        "k5_37"
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "King's Bedroom (Floorplan Investigation #4)",
              "bgId": "bg_061",
              "bgName": "King's Bedroom",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_09",
          "type": "KEYWORD",
          "loc": "Hallway -> Courtyard -> Salon -> Under King Window -> Vali's Office",
          "action": "Bedsheet Clue, Guri Village Testimony & Ice Block Mix",
          "detail": "Gathers every remaining Clue & Quote before the evening Guest Bedroom scene!",
          "keywordsUnlocked": [
            "k5_32",
            "k5_33",
            "k5_34",
            "k5_35",
            "k5_42"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Hallway</strong> &rarr; catch Kogorou sneaking with the <strong>Bloodstained Bedsheet</strong>.",
              "inlineKws": [
                "k5_32"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Courtyard</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Goose</strong> (exhaust all 6 topics!)",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'Which word hints it?'</em> &rarr; Pick <strong>'Vali'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Vali",
                        "img": "img/deductions/choice_c5_09_79.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    },
                    {
                      "tag": "PRESENT",
                      "text": "Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_14\"><strong>'Onimaru Village Folktale'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present QUOTE: Onimaru Village Folktale",
                        "img": "img/deductions/present_c5_09_k5_14.jpg",
                        "note": "Select 'Onimaru Village Folktale' and tap OK."
                      }
                    },
                    {
                      "tag": "CHOICE",
                      "text": "<em>\"What is Vali's past?\"</em> &rarr; Pick <strong>'From vanished village'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: From vanished village",
                        "img": "img/deductions/choice_c5_09_80.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    },
                    {
                      "tag": "CHOICE",
                      "text": "<em>'What incident happened?'</em> &rarr; Pick <strong>'Mass disappearance'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Mass disappearance",
                        "img": "img/deductions/choice_c5_09_81.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    }
                  ],
                  "inlineKws": [
                    "k5_33"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Palace Salon</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Noblewomen &amp; Lord Jaeger</strong> (exhaust all 4 topics).",
                  "inlineKws": [
                    "k5_34"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Under King Window</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Alanna</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Vali's Guri Village Tie'</strong>",
                      "inlineKws": [
                        "k5_35"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Vali's Office</strong>",
              "children": [
                {
                  "tag": "MIX",
                  "text": "Keyword Mix: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_26\"><strong>'Large Refrigerator'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> + <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_31\"><strong>'Water-Soaked Office Carpet'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> &rarr; unlocks <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_42\"><strong>Block of Ice</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>!",
                  "visual": {
                    "type": "MIX",
                    "title": "Keyword Mix: Large Refrigerator + Water-Soaked Office Carpet",
                    "img": "img/deductions/mix_ch5.jpg",
                    "note": "Combine Large Refrigerator + Water-Soaked Office Carpet to unlock Block of Ice."
                  },
                  "inlineKws": [
                    "k5_42"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Hallway",
              "bgId": "bg_053",
              "bgName": "Hallway",
              "ch": "ch5"
            },
            {
              "label": "Courtyard",
              "bgId": "bg_063",
              "bgName": "Courtyard",
              "ch": "ch5"
            },
            {
              "label": "Salon",
              "bgId": "bg_055",
              "bgName": "Salon",
              "ch": "ch5"
            },
            {
              "label": "Under King Window",
              "bgId": "bg_062",
              "bgName": "Under King Window",
              "ch": "ch5"
            },
            {
              "label": "Vali's Office",
              "bgId": "bg_064",
              "bgName": "Vali's Office",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_10",
          "type": "MEMORY",
          "loc": "Guest Bedroom",
          "action": "Unlock Event CG #5 in Guest Bedroom",
          "detail": "Both Heiji & Kazuha Event CGs (#3 & #5) are now unlocked! Head to King's Bedroom for Heiji's Showdown.",
          "unlockEventId": "ev5",
          "actions": [
            {
              "tag": "CG",
              "text": "With Affection &ge; 50, watch the evening Guest Bedroom banter to unlock <strong>Event CG #5 (Heiji &amp; Kazuha)</strong>!"
            },
            {
              "tag": "TALK",
              "text": "<strong>Conan (AGATHA)</strong> &amp; <strong>Kogorou</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'Whose sheet was it?'</em> &rarr; Pick <strong>\"The butler's sheet\"</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: The butler's sheet",
                    "img": "img/deductions/choice_c5_10_82.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  }
                }
              ]
            },
            {
              "tag": "TOOL",
              "text": "In the <strong>Guest Bedroom</strong>, tap <code>Other</code> &rarr; <strong>AGATHA Comm.</strong> (<code>Comm.</code>) to finalize the cross-border evidence sync.",
              "toolId": "tool_agatha",
              "toolName": "AGATHA Comm.",
              "toolPlate": "Comm.",
              "toolCardImg": "img/tools/tool_agatha_card.png",
              "toolPlateImg": "img/tools/tool_agatha_plate.png"
            },
            {
              "tag": "TOOL",
              "text": "Once every clue is complete, <code>Other</code> transforms into <code>Solved!</code> &mdash; tap <strong>I've Solved It!</strong> to start Heiji's Palace Showdown!",
              "toolId": "tool_solved",
              "toolName": "I've Solved It!",
              "toolPlate": "Solved!",
              "toolCardImg": "img/tools/tool_solved_card.png",
              "toolPlateImg": "img/tools/tool_solved_plate.png"
            }
          ],
          "bgLinks": [
            {
              "label": "Guest Bedroom",
              "bgId": "bg_059",
              "bgName": "Guest Bedroom",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_11",
          "type": "REBUTTAL",
          "loc": "King's Bedroom (Heiji's Palace Showdown)",
          "action": "Heiji's Palace Showdown — Expose the Ice Block Trick",
          "flowchart": {
            "id": "fc5",
            "title": "Chapter 5 — Full Case Flowchart (12 Cards)",
            "img": "img/flowchart/flowchart_ch5.png"
          },
          "keywordsUnlocked": [
            "k5_43"
          ],
          "substeps": [
            "Choice ('Where is the crime scene?'): <strong>King Henning's room</strong>.",
            "Present Keyword ('What proves he fell only AFTER being stabbed?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_27\"><strong>Ander Forensics Report</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue) OR <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_29\"><strong>Post-Mortem Fall Injuries</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Choice ('Who is the accomplice?'): <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_10\"><strong>Butler Ole</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span>.",
            "Present Keyword ('What undeniable proof shows Ole carried the carpet?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_32\"><strong>Bloodstained Bedsheet</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Rebuttal #1 ('Spot the lie!'): Object to Line #2 (<em>'Last night, I slipped while cutting fruit for a midnight snack...'</em>) -> Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_21\"><strong>Ole's Bandaged Hand</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Rebuttal #2 ('Spot the lie!'): Object to Line #5 (<em>\"Vali-sama, staring down at His Majesty's sleeping face...\"</em>) -> Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_30\"><strong>Killed Hours Before Dawn</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Rebuttal #3 ('Spot the lie!'): Object to Line #4 (<em>'Right after, I dropped the body and carpet out the window...'</em>) -> Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_27\"><strong>Ander Forensics Report</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Choice ('What crucial question?'): <strong>Was body face up?</strong>",
            "Present Keyword ('What easy way could the King have killed the victim?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_38\"><strong>Display Target Pistol</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Name the True Culprit ('Who is the true culprit?!'): Present Person <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k5_06\"><strong>Police Chief Vali</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span>!",
            "Final Choice ('What happened to it?'): <strong>It melted away</strong>! (Unlocks Keyword #43 'Heiji's Forced Title'; then exhaust final Talk topics with Alanna & King Henning)."
          ],
          "actions": [
            {
              "tag": "PARTNER",
              "text": "Partner Select #3 &rarr; Pick <strong>Kazuha</strong> (or any partner — Affection is already maxed)."
            },
            {
              "tag": "INFO",
              "text": "Follow all 11 Palace Showdown steps below with zero mistakes:",
              "inlineKws": [
                "k5_43"
              ]
            }
          ],
          "substepVisuals": {
            "0": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: King Henning's room",
              "img": "img/deductions/choice_c5_11_sub0.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "1": {
              "type": "PRESENT",
              "title": "Present CLUE: Ander Forensics Report",
              "img": "img/deductions/present_c5_11_sub1_k5_27.jpg",
              "note": "Select 'Ander Forensics Report' and tap OK."
            },
            "2": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Butler Ole",
              "img": "img/deductions/choice_c5_11_sub2.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "3": {
              "type": "PRESENT",
              "title": "Present CLUE: Bloodstained Bedsheet",
              "img": "img/deductions/present_c5_11_sub3_k5_32.jpg",
              "note": "Select 'Bloodstained Bedsheet' and tap OK."
            },
            "4": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough CLUE: Ole's Bandaged Hand",
              "img": "img/deductions/break_c5_11_sub4_k5_21.jpg",
              "note": "Select 'Ole's Bandaged Hand' and tap OK."
            },
            "5": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough QUOTE: Killed Hours Before Dawn",
              "img": "img/deductions/break_c5_11_sub5_k5_30.jpg",
              "note": "Select 'Killed Hours Before Dawn' and tap OK."
            },
            "6": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough CLUE: Ander Forensics Report",
              "img": "img/deductions/break_c5_11_sub6_k5_27.jpg",
              "note": "Select 'Ander Forensics Report' and tap OK."
            },
            "7": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Was body face up?",
              "img": "img/deductions/choice_c5_11_sub7.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "8": {
              "type": "PRESENT",
              "title": "Present CLUE: Display Target Pistol",
              "img": "img/deductions/present_c5_11_sub8_k5_38.jpg",
              "note": "Select 'Display Target Pistol' and tap OK."
            },
            "9": {
              "type": "PRESENT",
              "title": "Present PERSON: Police Chief Vali",
              "img": "img/deductions/present_c5_11_sub9_k5_06.jpg",
              "note": "Select 'Police Chief Vali' and tap OK."
            },
            "10": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: It melted away",
              "img": "img/deductions/choice_c5_11_sub10.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            }
          },
          "bgLinks": [
            {
              "label": "King's Bedroom (Heiji's Palace Showdown)",
              "bgId": "bg_061",
              "bgName": "King's Bedroom",
              "ch": "ch5"
            }
          ]
        },
        {
          "id": "c5_12",
          "type": "STORY",
          "loc": "Palace Entrance",
          "action": "Ander Palace Finale & Chapter 5 Clear",
          "detail": "Completes Chapter 5 with 43/43 Keywords, 4/4 Puzzle Pieces (20/24 total), Floorplan #4, and Event CG #5!",
          "actions": [
            {
              "tag": "STORY",
              "text": "Watch the Ander Palace departure cutscene and save at the Chapter 5 Clear screen."
            },
            {
              "tag": "INFO",
              "text": "<strong>Mini-Game Note (Verified):</strong> Chapters 2&ndash;5 contain <strong>zero</strong> action mini-games. Only the 2 Story Turbo Skateboard Chases (Ch. 1 &rarr; <strong>Solar Skateboard</strong> &amp; Final Ch. &rarr; <strong>Skateboard Master</strong>) unlock missable Keywords."
            }
          ],
          "bgLinks": [
            {
              "label": "Palace Entrance",
              "bgId": "bg_052",
              "bgName": "Palace Entrance",
              "ch": "ch5"
            }
          ]
        }
      ]
    },
    {
      "id": "ch6",
      "code": "FINAL CHAPTER",
      "title": "Final Chapter: Rondo of the Blue Jewel",
      "subtitle": "The True Onimaru & Touto Sky Tower Finale — 26 Keywords, 4 Puzzle Pieces (3 Missable!) & 2 Heart-Up Choices (+40 pts each)",
      "protagonist": "Edogawa Conan",
      "puzzles": [
        21,
        22,
        23,
        24
      ],
      "floorplans": [],
      "memories": [
        "ev6"
      ],
      "keywordCount": 26,
      "steps": [
        {
          "id": "c6_01",
          "type": "HEART",
          "loc": "Airport -> School Route",
          "heartId": "ev6_0",
          "eventId": "ev6",
          "action": "Airport Reunion, Heart-Up #1 (Ran) & Blue Dahlia Truth",
          "detail": "CRITICAL: Final Chapter ONLY has 2 Heart-Up choices (+40 each, need >= 50) — picking 'Apologize' is mandatory for the Bonus Epilogue Scene & Event CG #6!",
          "branchNote": "EPILOGUE BRANCH (1 of 2): Pick 'Apologize' (+40) to stay on track for the Bonus/Secret Epilogue Scene (Event CG #6). Picking 'Tell her not to worry' locks you to the Normal Epilogue only.",
          "keywordsUnlocked": [
            "k6_01",
            "k6_02",
            "k6_03",
            "k6_04",
            "k6_05",
            "k6_06",
            "k6_07",
            "k6_08",
            "k6_09",
            "k6_10",
            "k6_11",
            "k6_12",
            "k6_13",
            "k6_14",
            "k6_15"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Chapter start auto-unlocks <strong>13 carried-over Keywords</strong>.",
              "inlineKws": [
                "k6_01",
                "k6_02",
                "k6_03",
                "k6_04",
                "k6_05",
                "k6_06",
                "k6_07",
                "k6_08",
                "k6_09",
                "k6_10",
                "k6_11",
                "k6_12",
                "k6_13"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Airport</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Hattori Heiji</strong>",
                  "children": [
                    {
                      "tag": "SELECT",
                      "text": "<strong>'What happened in Ander'</strong> (unlocks Eiru Hideaki)",
                      "inlineKws": [
                        "k6_14"
                      ]
                    },
                    {
                      "tag": "SELECT",
                      "text": "<strong>'Freya's true identity'</strong> (unlocks Princess Freya)"
                    }
                  ]
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #1 (Ran) &rarr; <em>'What do you say to Ran?'</em>: select <strong>'Apologize'</strong> (<strong>+40 Affection</strong> — mandatory for Bonus Epilogue CG #6!)."
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>School Route</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Haibara Ai</strong>",
                  "children": [
                    {
                      "tag": "CHOICE",
                      "text": "Prompt <em>'What is Blue Dahlia?'</em> &rarr; Pick <strong>'Explosive ingredient'</strong>.",
                      "visual": {
                        "type": "CHOICE",
                        "title": "3-Choice Quiz — Pick: Explosive ingredient",
                        "img": "img/deductions/choice_c6_01_87.jpg",
                        "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                      }
                    },
                    {
                      "tag": "PRESENT",
                      "text": "Prompt <em>'Who are we searching for?'</em> &rarr; Present Person: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_15\"><strong>'Princess Freya'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
                      "visual": {
                        "type": "PRESENT",
                        "title": "Present PERSON: Princess Freya",
                        "img": "img/deductions/present_c6_01_k6_15.jpg",
                        "note": "Select 'Princess Freya' and tap OK."
                      },
                      "inlineKws": [
                        "k6_15"
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: Apologize",
            "img": "img/deductions/aff_ev6_0.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Airport",
              "bgId": "bg_031",
              "bgName": "Airport",
              "ch": "ch6"
            },
            {
              "label": "School Route",
              "bgId": "bg_044",
              "bgName": "School Route",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_02",
          "type": "PUZZLE",
          "loc": "Mouri Agency -> Eir Pharma Exterior",
          "puzzleId": 23,
          "action": "Partner Select #1 (Ran) & MISSABLE Puzzle Piece #23",
          "detail": "CRITICAL: Pick Ran at Partner Select #1 so you can trigger Heart-Up #2 at Tokyo Platform, and grab Piece #23 before leaving Eir Pharma!",
          "keywordsUnlocked": [
            "k6_16"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Mouri Agency</strong>",
              "children": [
                {
                  "tag": "PARTNER",
                  "text": "Partner Select #1 &rarr; <strong>MUST PICK MOURI RAN!</strong> (Required for Heart-Up #2 at Tokyo Platform.)"
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Eir Pharma Exterior</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Eir Pharma Exterior</strong> (<strong>BEFORE LEAVING!</strong>):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>bushes &amp; main entrance right below the Eir Pharma tower</strong> &rarr; <strong>MISSABLE PUZZLE PIECE #23</strong>! (Also unlocks <em>Freya Remained Silent</em>.)",
                      "inlineKws": [
                        "k6_16"
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Mouri Agency",
              "bgId": "bg_000",
              "bgName": "Mouri Agency",
              "ch": "ch6"
            },
            {
              "label": "Eir Pharma Exterior",
              "bgId": "bg_019",
              "bgName": "Eir Pharma",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_03",
          "type": "HEART",
          "loc": "Tokyo Platform",
          "heartId": "ev6_1",
          "eventId": "ev6",
          "action": "Tokyo Platform — Final Heart-Up #2 (Ran)",
          "detail": "CRITICAL: Completes ALL 15/15 Heart-Up choices across the entire game and guarantees the Bonus Epilogue Scene (Event CG #6)!",
          "branchNote": "EPILOGUE BRANCH (2 of 2): Picking BOTH 'Apologize' + 'Gladly tell her' unlocks the Normal Epilogue + Bonus/Secret Epilogue Scene (Event CG #6)!",
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Tokyo Platform</strong> (with Ran as Partner)",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Tap <strong>Look</strong> on the platform."
                },
                {
                  "tag": "HEART",
                  "text": "Heart-Up #2 (Ran) &rarr; <em>'How do you answer Ran?'</em>: select <strong>'Gladly tell her'</strong> (<strong>+40 Affection</strong>; total <strong>80 &ge; 50</strong>!)."
                }
              ]
            }
          ],
          "heartVisual": {
            "type": "HEART",
            "title": "Affection Choice (Conan & Ran) — Pick: Gladly tell her",
            "img": "img/deductions/aff_ev6_1.jpg",
            "note": "NOTE: Choice order may vary in-game — always match the answer text!"
          },
          "bgLinks": [
            {
              "label": "Tokyo Platform",
              "bgId": "bg_050",
              "bgName": "Tokyo Platform",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_04",
          "type": "PUZZLE",
          "loc": "Touto Sky Tower -> Deck Entrance -> Avenue",
          "puzzleId": 24,
          "action": "Touto Sky Tower Deck Entrance (Piece #24) & Avenue",
          "detail": "Leads directly into the Mouri Agency deduction connecting Ander & Japan.",
          "keywordsUnlocked": [
            "k6_17"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Touto Sky Tower &rarr; Deck Entrance</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Deck Entrance</strong>:",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>circular elevator bank straight ahead</strong> &rarr; <strong>PUZZLE PIECE #24</strong>!"
                    }
                  ]
                },
                {
                  "tag": "TOOL",
                  "text": "At <strong>Touto Sky Tower / Deck Entrance</strong>, when <code>Other</code> transforms into <code>Glasses</code> (<em>'Tracking Glasses'</em>), tap <strong>Tracking Glasses</strong> to pinpoint the signal.",
                  "toolId": "tool_glasses",
                  "toolName": "Tracking Glasses",
                  "toolPlate": "Glasses",
                  "toolCardImg": "img/tools/tool_glasses_card.png",
                  "toolPlateImg": "img/tools/tool_glasses_plate.png"
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Avenue</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Freya's Guard</strong> (unlocks <em>Freya Searching for Friend</em>), then return to <strong>Mouri Agency</strong>.",
                  "inlineKws": [
                    "k6_17"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Touto Sky Tower",
              "bgId": "bg_069",
              "bgName": "Touto Sky Tower",
              "ch": "ch6"
            },
            {
              "label": "Deck Entrance",
              "bgId": "bg_070",
              "bgName": "Deck Entrance",
              "ch": "ch6"
            },
            {
              "label": "Avenue",
              "bgId": "bg_078",
              "bgName": "Avenue",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_05",
          "type": "REBUTTAL",
          "loc": "Mouri Agency (Connecting Both Nations)",
          "action": "Mouri Agency Interrogation & Rebuttal With Princess Freya",
          "keywordsUnlocked": [
            "k6_18",
            "k6_19",
            "k6_20",
            "k6_21",
            "k6_22"
          ],
          "substeps": [
            "Present Keyword ('What sparked everything that led Freya to come to Japan?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_10\"><strong>Mass Vanishing (Guri Village)</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Present Keyword ('What caused Guri Village to vanish?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_09\"><strong>Cursed Jewel (Blue Dahlia)</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Choice (<em>'What did the King do?'</em>): <strong>Forced all into silence</strong>.",
            "Choice (<em>'Connection to Guri?'</em>): <strong>Born in Guri Village</strong>.",
            "Present Keyword ('What lead to exposing the Guri Village blast was in Japan?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_14\"><strong>Eiru Hideaki</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Person).",
            "Rebuttal ('Spot the lie!'): Object to Line #2 (<em>'I will punish every last person behind the Guri Village tragedy!'</em>) -> Present Quote: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_16\"><strong>Freya Remained Silent</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button>.",
            "Choice (<em>'Why did she stay silent?'</em>): <strong>To protect Onimaru</strong>.",
            "Choice (<em>'Relation to Onimaru?'</em>): <strong>An old acquaintance</strong>.",
            "Present Keyword ('What proves Freya and the other Onimaru are old friends?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_17\"><strong>Freya Searching for Friend</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Present Keyword (\"Who is the other Onimaru and Freya's old friend?\"): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_11\"><strong>Kobayashi Shouichi</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Person).",
            "Present Keyword ('What proves Freya and Kobayashi knew each other?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_12\"><strong>Startled by Kobayashi</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Afterward, exhaust ALL 4 Talk topics with Princess Freya (<em>'About Dag'</em>, <em>'Dag's target'</em>, <em>'Freya's actions'</em>, <em>'Where is Dag now?'</em>) to unlock Dag, Leon, MP Yagisawa, Dag Targeted Eir Pharma, and Handmade Onimaru Book!"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "Complete all <strong>12</strong> steps below to connect Ander Kingdom &amp; Onimaru:",
              "inlineKws": [
                "k6_18",
                "k6_19",
                "k6_20",
                "k6_21",
                "k6_22"
              ]
            }
          ],
          "substepVisuals": {
            "0": {
              "type": "PRESENT",
              "title": "Present QUOTE: Mass Vanishing (Guri Village)",
              "img": "img/deductions/present_c6_05_sub0_k6_10.jpg",
              "note": "Select 'Mass Vanishing (Guri Village)' and tap OK."
            },
            "1": {
              "type": "PRESENT",
              "title": "Present QUOTE: Cursed Jewel (Blue Dahlia)",
              "img": "img/deductions/present_c6_05_sub1_k6_09.jpg",
              "note": "Select 'Cursed Jewel (Blue Dahlia)' and tap OK."
            },
            "2": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Forced all into silence",
              "img": "img/deductions/choice_c6_05_sub2a.jpg",
              "note": "Select 'Forced all into silence' (1:1 English v73)."
            },
            "3": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Born in Guri Village",
              "img": "img/deductions/choice_c6_05_sub2b.jpg",
              "note": "Select 'Born in Guri Village' (1:1 English v73)."
            },
            "4": {
              "type": "PRESENT",
              "title": "Present PERSON: Eiru Hideaki",
              "img": "img/deductions/present_c6_05_sub3_k6_14.jpg",
              "note": "Select 'Eiru Hideaki' and tap OK."
            },
            "5": {
              "type": "BREAKTHROUGH",
              "title": "Breakthrough QUOTE: Freya Remained Silent",
              "img": "img/deductions/break_c6_05_sub4_k6_16.jpg",
              "note": "Select 'Freya Remained Silent' and tap OK."
            },
            "6": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: To protect Onimaru",
              "img": "img/deductions/choice_c6_05_sub5a.jpg",
              "note": "Select 'To protect Onimaru' (1:1 English v73)."
            },
            "7": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: An old acquaintance",
              "img": "img/deductions/choice_c6_05_sub5b.jpg",
              "note": "Select 'An old acquaintance' (1:1 English v73)."
            },
            "8": {
              "type": "PRESENT",
              "title": "Present QUOTE: Freya Searching for Friend",
              "img": "img/deductions/present_c6_05_sub6_k6_17.jpg",
              "note": "Select 'Freya Searching for Friend' and tap OK."
            },
            "9": {
              "type": "PRESENT",
              "title": "Present PERSON: Kobayashi Shouichi",
              "img": "img/deductions/present_c6_05_sub7_k6_11.jpg",
              "note": "Select 'Kobayashi Shouichi' and tap OK."
            },
            "10": {
              "type": "PRESENT",
              "title": "Present QUOTE: Startled by Kobayashi",
              "img": "img/deductions/present_c6_05_sub8_k6_12.jpg",
              "note": "Select 'Startled by Kobayashi' and tap OK."
            },
            "11": {
              "type": "PRESENT",
              "title": "Present QUOTE: Dag Targeted Eir Pharma",
              "img": "img/deductions/present_c6_05_sub9_k6_20.jpg",
              "note": "Select 'Dag Targeted Eir Pharma' and tap OK."
            }
          },
          "bgLinks": [
            {
              "label": "Mouri Agency (Connecting Both Nations)",
              "bgId": "bg_000",
              "bgName": "Mouri Agency",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_06",
          "type": "KEYWORD",
          "loc": "Mouri Agency -> Eir Pharma -> School Route",
          "action": "Partner Select #2 & Handwriting Analysis ('H.E.')",
          "detail": "Note: Optional visit to Deck Entrance to Talk about Ander Kingdom before heading up the tower.",
          "keywordsUnlocked": [
            "k6_23",
            "k6_24"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Mouri Agency</strong>",
              "children": [
                {
                  "tag": "PARTNER",
                  "text": "Partner Select #2 &rarr; Pick any partner."
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Eir Pharma</strong>",
              "children": [
                {
                  "tag": "PRESENT",
                  "text": "Prompt <em>\"What item shares the same initials as CEO Eiru's signature?\"</em> &rarr; Present Clue: <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_22\"><strong>'Handmade Onimaru Book'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (unlocks <em>Signed Eir Brochure</em>).",
                  "visual": {
                    "type": "PRESENT",
                    "title": "Present CLUE: Handmade Onimaru Book",
                    "img": "img/deductions/present_c6_06_k6_22.jpg",
                    "note": "Select 'Handmade Onimaru Book' and tap OK."
                  }
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>School Route</strong>",
              "children": [
                {
                  "tag": "PRESENT",
                  "text": "Present <strong>BOTH</strong> <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_23\"><strong>'Signed Eir Brochure'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> and <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_22\"><strong>'Handmade Onimaru Book'</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> for handwriting analysis.",
                  "visual": {
                    "type": "PRESENT",
                    "title": "Present CLUE: Signed Eir Brochure",
                    "img": "img/deductions/present_c6_06_k6_23.jpg",
                    "note": "Select 'Signed Eir Brochure' and tap OK."
                  },
                  "inlineKws": [
                    "k6_23"
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Avenue / School Route</strong>",
              "children": [
                {
                  "tag": "TALK",
                  "text": "<strong>Prof. Agasa / Haibara</strong> &rarr; receive <strong>H.E. Handwriting Match</strong>.",
                  "inlineKws": [
                    "k6_24"
                  ]
                }
              ]
            }
          ],
          "bgLinks": [
            {
              "label": "Mouri Agency",
              "bgId": "bg_000",
              "bgName": "Mouri Agency",
              "ch": "ch6"
            },
            {
              "label": "Eir Pharma",
              "bgId": "bg_019",
              "bgName": "Eir Pharma",
              "ch": "ch6"
            },
            {
              "label": "School Route",
              "bgId": "bg_044",
              "bgName": "School Route",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_07",
          "type": "PUZZLE",
          "loc": "Observation Deck -> Special Deck",
          "puzzleId": 21,
          "action": "MISSABLE Puzzle Piece #21 at Observation Deck & Special Deck",
          "detail": "Unlocks Eiru Hideki's profile. Only 1 Puzzle Piece left in the entire game!",
          "keywordsUnlocked": [
            "k6_25"
          ],
          "actions": [
            {
              "tag": "MOVE",
              "text": "<strong>Observation Deck</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Observation Deck</strong> (<strong>BEFORE ENTERING SPECIAL DECK!</strong>):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>upper-left panoramic glass window</strong> overlooking Tokyo's skyline &rarr; <strong>MISSABLE PUZZLE PIECE #21</strong>!"
                    }
                  ]
                }
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Special Deck</strong>",
              "children": [
                {
                  "tag": "CHOICE",
                  "text": "Prompt <em>'CEO Eiru is...?'</em> &rarr; Pick <strong>'Being blackmailed'</strong>.",
                  "visual": {
                    "type": "CHOICE",
                    "title": "3-Choice Quiz — Pick: Being blackmailed",
                    "img": "img/deductions/choice_c6_07_90.jpg",
                    "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                  },
                  "inlineKws": [
                    "k6_25"
                  ]
                }
              ]
            },
            {
              "tag": "TOOL",
              "text": "When trapped on the deck, tap <code>Other</code> &rarr; <strong>AGATHA Comm.</strong> (<code>Comm.</code>) to contact the outside.",
              "toolId": "tool_agatha",
              "toolName": "AGATHA Comm.",
              "toolPlate": "Comm.",
              "toolCardImg": "img/tools/tool_agatha_card.png",
              "toolPlateImg": "img/tools/tool_agatha_plate.png"
            },
            {
              "tag": "TOOL",
              "text": "When the elevator is disabled, tap <code>Other</code> &rarr; <strong>Elastic Suspenders</strong> (<code>Suspend.</code>) to reach the Special Deck.",
              "toolId": "tool_suspenders",
              "toolName": "Elastic Suspenders",
              "toolPlate": "Suspend.",
              "toolCardImg": "img/tools/tool_suspenders_card.png",
              "toolPlateImg": "img/tools/tool_suspenders_plate.png"
            }
          ],
          "bgLinks": [
            {
              "label": "Observation Deck",
              "bgId": "bg_072",
              "bgName": "Observation Deck",
              "ch": "ch6"
            },
            {
              "label": "Special Deck",
              "bgId": "bg_075",
              "bgName": "Special Deck",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_08",
          "type": "REBUTTAL",
          "loc": "Touto Sky Tower (Final Climax Showdown)",
          "action": "Touto Sky Tower Climax Showdown — Dag & CEO Eiru",
          "flowchart": {
            "id": "fc6",
            "title": "Final Chapter — Full Case Flowchart (9 Cards)",
            "img": "img/flowchart/flowchart_ch6.png"
          },
          "substeps": [
            "Present Keyword ('What testimony do we have about Dag?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_20\"><strong>Dag Targeted Eir Pharma</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Quote).",
            "Choice (\"Dag's true motive?\"): <strong>A personal grudge</strong>.",
            "Present Keyword ('Who does Dag truly hate?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_14\"><strong>Eiru Hideaki</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Person).",
            "Choice ('Relation to CEO Eiru?'): <span class='spoiler-mask'><strong>Father and son</strong></span>.",
            "Present Keyword ('What proves they are father and son?'): <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_24\"><strong>H.E. Handwriting Match</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> (Clue).",
            "Handwriting Input ('What are those initials?'): write <strong>HE</strong> one letter at a time (<em>case-insensitive in Patch v73+: HE / He / he accepted</em>).",
            "Final Person Presentation ('What is his reason for hating Eiru?'): <span class='spoiler-mask'><button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_19\"><strong>Leon (Dag's Brother)</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button></span>!"
          ],
          "actions": [
            {
              "tag": "TOOL",
              "text": "In the <strong>Elevator Hall / Avenue</strong> before confronting Dag, tap <code>Other</code> &rarr; <strong>AGATHA Comm.</strong> (<code>Comm.</code>) to call Prof. Agasa and tell him to track your Detective Badge signal.",
              "toolId": "tool_agatha",
              "toolName": "AGATHA Comm.",
              "toolPlate": "Comm.",
              "toolCardImg": "img/tools/tool_agatha_card.png",
              "toolPlateImg": "img/tools/tool_agatha_plate.png"
            },
            {
              "tag": "INFO",
              "text": "Complete all 7 final deduction steps below with zero mistakes:"
            }
          ],
          "substepVisuals": {
            "0": {
              "type": "PRESENT",
              "title": "Present QUOTE: Dag Targeted Eir Pharma",
              "img": "img/deductions/present_c6_08_sub0_k6_20.jpg",
              "note": "Select 'Dag Targeted Eir Pharma' and tap OK."
            },
            "1": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: A personal grudge",
              "img": "img/deductions/choice_c6_08_sub1.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "2": {
              "type": "PRESENT",
              "title": "Present PERSON: Eiru Hideaki",
              "img": "img/deductions/present_c6_08_sub2_k6_14.jpg",
              "note": "Select 'Eiru Hideaki' and tap OK."
            },
            "3": {
              "type": "CHOICE",
              "title": "Showdown Choice — Pick: Father and son",
              "img": "img/deductions/choice_c6_08_sub3.jpg",
              "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
            },
            "4": {
              "type": "PRESENT",
              "title": "Present CLUE: H.E. Handwriting Match",
              "img": "img/deductions/present_c6_08_sub4_k6_24.jpg",
              "note": "Select 'H.E. Handwriting Match' and tap OK."
            },
            "5": {
              "type": "WRITING",
              "title": "Writing Quiz — Write: HE",
              "img": "img/deductions/hw_ch6_he.jpg",
              "note": "Write 'HE' one letter at a time (H -> E), then tap OK. Case-insensitive in Patch v73+ (HE / He / he accepted)."
            },
            "6": {
              "type": "PRESENT",
              "title": "Present PERSON: Leon (Dag's Brother)",
              "img": "img/deductions/present_c6_08_sub6_k6_19.jpg",
              "note": "Select 'Leon (Dag's Brother)' and tap OK."
            }
          },
          "bgLinks": [
            {
              "label": "Touto Sky Tower (Final Climax Showdown)",
              "bgId": "bg_069",
              "bgName": "Touto Sky Tower",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_09",
          "type": "PUZZLE",
          "loc": "Event Space",
          "puzzleId": 22,
          "action": "FINAL MISSABLE Puzzle Piece #22 (24/24) at Event Space",
          "detail": "Clearing Turbo Skateboard Chase #2 + grabbing Piece #22 completes ALL 24/24 PUZZLE PIECES & ALL 26/26 FINAL CHAPTER KEYWORDS (232/232 TOTAL)!",
          "keywordsUnlocked": [
            "k6_26"
          ],
          "actions": [
            {
              "tag": "INFO",
              "text": "<strong>SAVE BEFORE CHASE #2:</strong> Right after the Final Climax Showdown, when Dag flees and the command menu appears with <strong><code>Board</code> (<strong>Turbo-Engine Skateboard</strong>)</strong>, <strong>open the Menu and SAVE your game first</strong> before tapping <code>Board</code> (<strong>Turbo-Engine Skateboard</strong>)!"
            },
            {
              "tag": "TOOL",
              "text": "Right after saving, tap <code>Other</code> &rarr; <strong>Turbo-Engine Skateboard</strong> (<code>Board</code>) to launch Turbo Skateboard Chase #2!",
              "toolId": "tool_skateboard",
              "toolName": "Turbo-Engine Skateboard",
              "toolPlate": "Board",
              "toolCardImg": "img/tools/tool_skateboard_card.png",
              "toolPlateImg": "img/tools/tool_skateboard_plate.png"
            },
            {
              "tag": "MINIGAME",
              "text": "Tap <strong><code>Board</code> (<strong>Turbo-Engine Skateboard</strong>)</strong> and <strong>CLEAR Turbo Skateboard Chase #2</strong>! If you fall behind mid-chase, press <strong>START &rarr; Restart Stage</strong> before the timer hits 0, or reload your Save (failing skips Keyword #26 <button type=\"button\" class=\"kw-card-trigger\" data-kw-id=\"k6_26\"><strong>Skateboard Master</strong><i class=\"bi bi-card-image kw-trig-ico\" aria-hidden=\"true\"></i></button> permanently!).",
              "inlineKws": [
                "k6_26"
              ]
            },
            {
              "tag": "MOVE",
              "text": "<strong>Event Space</strong>",
              "children": [
                {
                  "tag": "LOOK",
                  "text": "Inspect <strong>Event Space</strong> (2 spots):",
                  "children": [
                    {
                      "tag": "PUZZLE",
                      "text": "Tap the <strong>upper-left stage area behind the leftmost Onimaru cosplayer</strong> &rarr; <strong>FINAL MISSABLE PUZZLE PIECE #22 (24/24)</strong>!"
                    },
                    {
                      "tag": "SPOT",
                      "text": "Tap the <strong>crowd</strong> to spot Dag",
                      "children": [
                        {
                          "tag": "CHOICE",
                          "text": "Prompt <em>'How to grab attention?'</em> &rarr; Pick <strong>'Have Yaiba show up'</strong>.",
                          "visual": {
                            "type": "CHOICE",
                            "title": "3-Choice Quiz — Pick: Have Yaiba show up",
                            "img": "img/deductions/choice_c6_09_93.jpg",
                            "note": "NOTE: Choice positions may vary in-game — always match the answer text!"
                          }
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "minigameImg": "img/minigames/mg_skateboard.jpg",
          "minigameCaption": "Turbo Skateboard Chase #2 (Final Ch.) — Clear to unlock missable Keyword #26: Skateboard Master!",
          "bgLinks": [
            {
              "label": "Event Space",
              "bgId": "bg_080",
              "bgName": "Event Space",
              "ch": "ch6"
            }
          ]
        },
        {
          "id": "c6_10",
          "type": "STORY",
          "loc": "Touto Sky Tower Finale",
          "action": "Touto Sky Tower Climax & Story Finale",
          "detail": "Completes the Final Chapter! Both Story Mini-Games (Ch. 1 → Solar Skateboard & Final Ch. → Skateboard Master) are now cleared. Super-Kick Soccer & Free-Play Skateboard are available anytime in Extras → Mini-Games.",
          "actions": [
            {
              "tag": "STORY",
              "text": "Play through the Touto Sky Tower climax &amp; rescue finale to complete the main story!"
            },
            {
              "tag": "INFO",
              "text": "<strong>Mini-Game Note (Verified):</strong> There are <strong>NO action mini-games after Turbo Skateboard Chase #2</strong>. Both Turbo Skateboard Chases (Ch. 1 &rarr; <strong>Solar Skateboard</strong>, Final Ch. &rarr; <strong>Skateboard Master</strong>) are the ONLY mini-games in Story Mode — both award missable Keywords!"
            },
            {
              "tag": "INFO",
              "text": "With BOTH Final Chapter Heart-Up choices (80 &ge; 50), the Bonus Epilogue &amp; Event CG #6 trigger automatically right after the Normal Epilogue."
            }
          ],
          "bgLinks": [
            {
              "label": "Touto Sky Tower Finale",
              "bgId": "bg_069",
              "bgName": "Touto Sky Tower",
              "ch": "ch6"
            }
          ]
        }
      ]
    },
    {
      "id": "ch7",
      "code": "EPILOGUE",
      "title": "Epilogue & Post-Game 100%",
      "subtitle": "Normal Epilogue, Bonus Ran Scene (Event CG #6), 15 Movie Posters & 50-Question Conan Exam",
      "protagonist": "Conan & Ran",
      "puzzles": [],
      "floorplans": [],
      "memories": [
        "ev6"
      ],
      "keywordCount": 0,
      "steps": [
        {
          "id": "c7_01",
          "type": "MEMORY",
          "loc": "Epilogue",
          "action": "Watch Normal Epilogue + Bonus Epilogue Scene (Event CG #6)",
          "detail": "With Final Chapter Affection at 50+ pts, the Bonus Epilogue Scene & Event CG #6 play automatically right after the Normal Epilogue. Following this guide unlocks 232/232 Keywords, 24/24 Puzzle Pieces, 6/6 Event CGs, 4/4 Floorplans, 6/6 Flowcharts, and 13/13 Character Portraits in ONE playthrough!",
          "unlockEventId": "ev6",
          "branchNote": "NORMAL EPILOGUE vs. BONUS/SECRET EPILOGUE: Every player always sees the Normal Epilogue. Triggering the extra Bonus Epilogue Scene & Event CG #6 only requires getting BOTH Final Chapter Heart-Up choices right ('Apologize' + 'Gladly tell her' = 80 pts).",
          "actions": [
            {
              "tag": "STORY",
              "text": "Watch the Normal Epilogue (Queen Freya's coronation &amp; Mouri Agency wrap-up)."
            },
            {
              "tag": "CG",
              "text": "With Final Chapter Affection &ge; 50, the extra <strong>Bonus Epilogue Scene &amp; Event CG #6 (Ran &amp; Conan stroll)</strong> plays automatically!"
            }
          ],
          "bgLinks": [
            {
              "label": "Epilogue",
              "bgId": "bg_002",
              "bgName": "Mouri Agency",
              "ch": "ch7"
            }
          ]
        },
        {
          "id": "c7_02",
          "type": "MINIGAME",
          "loc": "Extras -> Jigsaw Puzzle",
          "action": "Complete All 15 Movie Poster Jigsaw Puzzles",
          "detail": "Track every completed poster in the Conan Exam & Bonus tab.",
          "actions": [
            {
              "tag": "MINIGAME",
              "text": "Open <strong>Extras &rarr; Puzzle</strong> and assemble all 15 Detective Conan Movie Posters using your 24/24 Puzzle Pieces."
            }
          ],
          "minigameImg": "img/minigames/mg_puzzle.jpg",
          "minigameCaption": "Extras → Puzzle: Complete all 15 Detective Conan Movie Posters (Super Full HD gallery in Conan Exam & Bonus tab).",
          "bgLinks": [
            {
              "label": "Extras",
              "bgId": "bg_002",
              "bgName": "Mouri Agency",
              "ch": "ch7"
            }
          ]
        },
        {
          "id": "c7_03",
          "type": "MINIGAME",
          "loc": "Extras -> Conan Exam",
          "action": "Ace the 50-Question Conan Exam & Free Play Mini-Games",
          "detail": "Case closed — congratulations, Master Detective!",
          "actions": [
            {
              "tag": "MINIGAME",
              "text": "Open <strong>Extras &rarr; Conan Exam</strong> and clear all 5 Sets (50 Questions) with the searchable Answer Key tab for true 100% completion!"
            }
          ],
          "minigameImg": "img/minigames/mg_soccer.jpg",
          "minigameCaption": "Extras → Mini-Games (Super-Kick Soccer & Free-Play Skateboard) + 50-Question Conan Exam.",
          "bgLinks": [
            {
              "label": "Extras",
              "bgId": "bg_002",
              "bgName": "Mouri Agency",
              "ch": "ch7"
            }
          ]
        }
      ]
    }
  ],
  "keywords": {
    "ch1": [
      {
        "id": "k1_01",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Edogawa Conan",
        "desc": "First grader at Teitan Elementary, truly teen detective Kudou Shinichi. Shrunk by Black Organization poison, he still solves many cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c1_01",
        "img": "img/cards/card_000.png"
      },
      {
        "id": "k1_02",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Mouri Ran",
        "desc": "A Teitan High schoolgirl, Kudou Shinichi's childhood friend and classmate. Skilled enough in karate to win Tokyo titles. Detective Mouri Kogorou's daughter.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c1_01",
        "img": "img/cards/card_001.png"
      },
      {
        "id": "k1_03",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Mouri Kogorou",
        "desc": "Ran's father and private detective running Mouri Detective Agency. Called 'Sleeping Kogorou', yet Conan solves cases while he sleeps, totally unaware.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c1_01",
        "img": "img/cards/card_002.png"
      },
      {
        "id": "k1_04",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Prof. Agasa Hiroshi",
        "desc": "The Kudou family's neighbor and self-proclaimed genius inventor. A reliable ally who knows Conan's secret, building gadgets to help solve tough cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c1_01",
        "img": "img/cards/card_003.png"
      },
      {
        "id": "k1_05",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Detective Boys",
        "desc": "Teitan Elementary first graders Kojima Genta, Yoshida Ayumi, and Tsuburaya Mitsuhiko formed the Detective Boys with Conan; Haibara Ai joined later.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c1_01",
        "img": "img/cards/card_004.png"
      },
      {
        "id": "k1_06",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Haibara Ai",
        "desc": "Former Black Organization member 'Sherry', Miyano Shiho, shrunk by the drug while escaping. Attends Teitan Elementary with Conan in the Detective Boys.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c1_01",
        "img": "img/cards/card_008.png"
      },
      {
        "id": "k1_07",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Katsuragi Touma",
        "desc": "Lead actor of the tokusatsu hero show 'Onimaru'. Popular for his refreshing good looks.",
        "updates": [
          "Lead actor of 'Onimaru', popular for his refreshing looks. Hired Kogorou as guard, fearing an attacker. Too into his role, speaking even more arrogantly.",
          "Lead actor of 'Onimaru', popular for his looks. Staking his career on the show, he did risky suit stunts and proposed the fall scene himself.",
          "Lead actor of 'Onimaru', popular for his looks. Witnessed arguing with Shibata during filming; from their tone, he may have held a weakness over him."
        ],
        "auto": false,
        "loc": "Mouri Agency",
        "stepId": "c1_05",
        "img": "img/cards/card_022.png"
      },
      {
        "id": "k1_08",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Kaedeno Momiji",
        "desc": "Actress playing the heroine of 'Onimaru'.",
        "updates": [
          "Actress playing the heroine of 'Onimaru'. Belongs to Katsuragi's troupe, though not on good terms. Well liked and trusted by the crew.",
          "Heroine of 'Onimaru' and Katsuragi's former lover. Supported him when he had no income, yet he abruptly ended things upon becoming a star."
        ],
        "auto": false,
        "loc": "Set Overview",
        "stepId": "c1_09",
        "img": "img/cards/card_025.png"
      },
      {
        "id": "k1_09",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Kawada Yumi",
        "desc": "A woman working as Assistant Director on 'Onimaru'.",
        "updates": [
          "Woman working as Assistant Director on 'Onimaru'. Not good at socializing, yet becomes lively like a different person when talking of Katsuragi.",
          "Assistant Director on 'Onimaru'. Previously a famed online devotee of Katsuragi, writing complaints on her blog when ignored by him.",
          "Woman working as Assistant Director on 'Onimaru'. Stalked Katsuragi for ignoring her, and dangerously tampered with the action scene mat."
        ],
        "auto": false,
        "loc": "Set Overview",
        "stepId": "c1_09",
        "img": "img/cards/card_024.png"
      },
      {
        "id": "k1_10",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Group Photo",
        "desc": "A commemorative photo taken together with Onimaru before filming.",
        "updates": [
          "A commemorative photo taken with Onimaru before filming. Unusually for Katsuragi, he even struck a pose with full fan service.",
          "His signature pose looks sloppy for Katsuragi, and some part is visible at his waist. The Onimaru suit does not originally have any such attachment."
        ],
        "auto": false,
        "loc": "Set Overview",
        "stepId": "c1_09",
        "img": "img/cards/card_100.png"
      },
      {
        "id": "k1_11",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Fall Stunt Plan",
        "desc": "Katsuragi proposed this stunt, and Producer Shibata approved it. Staff feared an accident from the risky plan, yet Shibata's meddling kept them from backstage.",
        "updates": [],
        "auto": false,
        "loc": "Backstage",
        "stepId": "c1_10",
        "img": "img/cards/card_213.png"
      },
      {
        "id": "k1_12",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Broken Suit",
        "desc": "The chest of the Onimaru suit cracked and caved inward. Broken shards appear to have pierced directly into Katsuragi's chest.",
        "updates": [],
        "auto": false,
        "loc": "Backstage",
        "stepId": "c1_10",
        "img": "img/cards/card_101.png"
      },
      {
        "id": "k1_13",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Cut in the Mat",
        "desc": "Someone appears to have pre-cut the mat so it would tear on impact. It is sliced cleanly, as if cut with a blade.",
        "updates": [
          "Cut with a sharp blade and taped over to hide it, leaving it unable to absorb a fall's impact. The culprit is thought to be among the filming staff."
        ],
        "auto": false,
        "loc": "Backstage",
        "stepId": "c1_10",
        "img": "img/cards/card_102.png"
      },
      {
        "id": "k1_14",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Shibata Daisuke",
        "desc": "Producer and head of 'Onimaru'. Rushed to set on hearing of Katsuragi's sudden death. Holds authority over scripts and stunt plans.",
        "updates": [
          "Producer of 'Onimaru'. Knew Katsuragi before the show as a good partner. Knew cast relations were poor, yet chose them for budget.",
          "Producer of 'Onimaru'. Worried about filming, he gave detailed orders and adjusted the mat. Did he fail to notice the slash in it?"
        ],
        "auto": false,
        "loc": "Set Overview",
        "stepId": "c1_11",
        "img": "img/cards/card_026.png"
      },
      {
        "id": "k1_15",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Detective Akamine",
        "desc": "A veteran detective assigned to investigate the case. Always listens with a warm smile, giving others a sense of reassurance.",
        "updates": [],
        "auto": false,
        "loc": "Set Overview",
        "stepId": "c1_11",
        "img": "img/cards/card_028.png"
      },
      {
        "id": "k1_16",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Detective Shimura",
        "desc": "A detective assigned to investigate the case. Still a rookie, and somewhat unreliable.",
        "updates": [
          "Rookie detective on the case, somewhat unreliable. A huge hero enthusiast who possesses wide knowledge of various hero shows."
        ],
        "auto": false,
        "loc": "Backstage",
        "stepId": "c1_12",
        "img": "img/cards/card_027.png"
      },
      {
        "id": "k1_17",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Komiya Masaru",
        "desc": "Senior actor from Katsuragi's troupe and 'Onimaru' stuntman. Claims a sore shoulder kept him off today's shoot, yet does not look hurt.",
        "updates": [
          "Senior actor from Katsuragi's troupe and 'Onimaru' stuntman. Secretly envied junior Katsuragi's stardom. Something may lie behind his injury excuse.",
          "'Onimaru' stuntman from Katsuragi's troupe. Out of envy, he dangerously rigged the suit to injure Katsuragi, yet grew afraid and restored it."
        ],
        "auto": false,
        "loc": "Staff Lounge",
        "stepId": "c1_13",
        "img": "img/cards/card_023.png"
      },
      {
        "id": "k1_18",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Katsuragi's Early Arrival",
        "desc": "Usually arriving at the last minute, Katsuragi came in the morning in his suit today. Only the guard and staff arriving earlier saw him in person.",
        "updates": [
          "Katsuragi was the second 'Onimaru' staff member to arrive at the studio today. The security guard confirmed seeing him in person."
        ],
        "auto": false,
        "loc": "Staff Lounge",
        "stepId": "c1_13",
        "img": "img/cards/card_214.png"
      },
      {
        "id": "k1_19",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Shibata Arrived First",
        "desc": "Producer Shibata was the first 'Onimaru' staff member to reach the studio today. Since he was not on set, where he went and what he did are unknown.",
        "updates": [],
        "auto": false,
        "loc": "Guard Booth",
        "stepId": "c1_14",
        "img": "img/cards/card_215.png"
      },
      {
        "id": "k1_20",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Kaedeno's Makeup",
        "desc": "Rope-burn makeup was applied to Kaedeno's hands. Because of cheap foundation, its color transfers onto anything she touches.",
        "updates": [],
        "auto": false,
        "loc": "Upper Set",
        "stepId": "c1_15",
        "img": "img/cards/card_103.png"
      },
      {
        "id": "k1_21",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Foreign Woman",
        "desc": "Woman of the foreign couple loitering around the studio. Neither press nor a tourist. What purpose brought her to this place?",
        "updates": [],
        "auto": false,
        "loc": "Near Green Room",
        "stepId": "c1_15",
        "img": "img/cards/card_029.png"
      },
      {
        "id": "k1_22",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "PERSON",
        "title": "Foreign Man",
        "desc": "Man of the foreign couple loitering around the studio. Neither press nor a tourist. What purpose brought him to this place?",
        "updates": [],
        "auto": false,
        "loc": "Near Green Room",
        "stepId": "c1_15",
        "img": "img/cards/card_030.png"
      },
      {
        "id": "k1_23",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Alone on Set",
        "desc": "According to Kaedeno, only she and Katsuragi were at the crime scene. There appears to be nowhere anyone else could hide.",
        "updates": [],
        "auto": false,
        "loc": "Upper Set",
        "stepId": "c1_16",
        "img": "img/cards/card_104.png"
      },
      {
        "id": "k1_24",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Beam Scratch",
        "desc": "Unnatural scrapes on a backstage steel beam, as if rubbed fast by a rope or wire. Yet nothing able to leave such marks was found nearby.",
        "updates": [
          "Marks made when a shock-absorbing rope scraped the steel beam, found by Conan. Left when someone used the rope to land safely."
        ],
        "auto": false,
        "loc": "Backstage",
        "stepId": "c1_17",
        "img": "img/cards/card_105.png"
      },
      {
        "id": "k1_25",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Custom-Fitted Suits",
        "desc": "Hero show suits are made to fit each actor's build. Because Komiya and Katsuragi differ in physique, swapping and wearing each other's suits is impossible.",
        "updates": [],
        "auto": false,
        "loc": "Prefab Warehouse",
        "stepId": "c1_17",
        "img": "img/cards/card_216.png"
      },
      {
        "id": "k1_26",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Close-Up Suit",
        "desc": "One of Onimaru's close-up suits. Paint around the waist has peeled off as if rubbed against something, and has not been repaired.",
        "updates": [],
        "auto": false,
        "loc": "Prefab Warehouse",
        "stepId": "c1_17",
        "img": "img/cards/card_106.png"
      },
      {
        "id": "k1_27",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Safety Rope",
        "desc": "A rope with high shock-absorbing power. Wearing it allows someone falling from high up to soften the impact and land safely.",
        "updates": [],
        "auto": false,
        "loc": "Green Room",
        "stepId": "c1_18",
        "img": "img/cards/card_107.png"
      },
      {
        "id": "k1_28",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Suit Fingerprints",
        "desc": "Prints lifted from the Onimaru suit's chest, rigged to break easily. They match stuntman Komiya Masaru, yet appear unnaturally clean.",
        "updates": [],
        "auto": false,
        "loc": "Hallway",
        "stepId": "c1_18",
        "img": "img/cards/card_108.png"
      },
      {
        "id": "k1_29",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Suit Tamper Truth (Komiya)",
        "desc": "Komiya faked an injury to make Katsuragi do the stunt. He tampered with Katsuragi's suit, grew afraid, repaired it, and moved it out of storage.",
        "updates": [],
        "auto": false,
        "loc": "Staff Lounge",
        "stepId": "c1_18",
        "img": "img/cards/card_217.png"
      },
      {
        "id": "k1_30",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Komiya Saw Kawada",
        "desc": "Komiya was heading to the prop warehouse to repair his sabotage on the suit. At that time, he witnessed Assistant Director Kawada coming out of it.",
        "updates": [],
        "auto": false,
        "loc": "Staff Lounge",
        "stepId": "c1_18",
        "img": "img/cards/card_218.png"
      },
      {
        "id": "k1_31",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Mat Tamper Truth (Kawada)",
        "desc": "Kawada tampered with the mat, making perforated dotted cuts. They were not large enough to hide with tape, and she did not actually use tape.",
        "updates": [],
        "auto": false,
        "loc": "Hallway",
        "stepId": "c1_21",
        "img": "img/cards/card_219.png"
      },
      {
        "id": "k1_32",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Kawada's Sloppy Plan",
        "desc": "Busy with Assistant Director work, Kawada never moved the mat. She cut it so it would tear, a sloppy plan merely hoping an accident might happen.",
        "updates": [],
        "auto": false,
        "loc": "Hallway",
        "stepId": "c1_21",
        "img": "img/cards/card_220.png"
      },
      {
        "id": "k1_33",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Shibata Knew Guests",
        "desc": "Shibata claims he stayed off set after meeting before Conan arrived, yet immediately recognized Conan's group as Katsuragi's guests despite never meeting them.",
        "updates": [],
        "auto": false,
        "loc": "Set Overview",
        "stepId": "c1_21",
        "img": "img/cards/card_222.png"
      },
      {
        "id": "k1_34",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Shibata's Private Meeting",
        "desc": "Shibata testified Katsuragi called him in to discuss the stunt plan alone. Given when other staff arrived, they spent quite a long time together.",
        "updates": [],
        "auto": false,
        "loc": "Set Overview",
        "stepId": "c1_21",
        "img": "img/cards/card_221.png"
      },
      {
        "id": "k1_35",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "QUOTE",
        "title": "Katsuragi's Blackmail",
        "desc": "Katsuragi appears to have held a weakness over Shibata and threatened him. Shibata had built up deep dissatisfaction toward Katsuragi.",
        "updates": [],
        "auto": false,
        "loc": "Staff Lounge",
        "stepId": "c1_21",
        "img": "img/cards/card_223.png"
      },
      {
        "id": "k1_36",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Two Foreigners",
        "desc": "Two foreigners entered the studio and observed the 'Onimaru' shoot. They do not appear to be show staff, so what was their purpose here?",
        "updates": [],
        "auto": false,
        "loc": "Backstage",
        "stepId": "c1_21",
        "img": "img/cards/card_110.png"
      },
      {
        "id": "k1_37",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Harness",
        "desc": "A device connecting clothes to a lifeline rope, built to hide under the suit off-camera. Paint matching the Onimaru suit's color was attached to it.",
        "updates": [],
        "auto": false,
        "loc": "Prefab Warehouse",
        "stepId": "c1_22",
        "img": "img/cards/card_111.png"
      },
      {
        "id": "k1_38",
        "chapter": 1,
        "chapterId": "ch1",
        "cat": "CLUE",
        "title": "Solar Skateboard",
        "desc": "A skateboard invented by Professor Agasa with an ultra-high-performance solar panel and battery. Charged by day, it runs 30 minutes at night.",
        "updates": [],
        "auto": false,
        "loc": "Avenue",
        "stepId": "c1_24",
        "img": "img/cards/card_112.png"
      }
    ],
    "ch2": [
      {
        "id": "k2_01",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Edogawa Conan",
        "desc": "First grader at Teitan Elementary, truly teen detective Kudou Shinichi. Shrunk by Black Organization poison, he still solves many cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c2_01",
        "img": "img/cards/card_000.png"
      },
      {
        "id": "k2_02",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Mouri Ran",
        "desc": "A Teitan High schoolgirl, Kudou Shinichi's childhood friend and classmate. Skilled enough in karate to win Tokyo titles. Detective Mouri Kogorou's daughter.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c2_01",
        "img": "img/cards/card_001.png"
      },
      {
        "id": "k2_03",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Mouri Kogorou",
        "desc": "Ran's father and private detective running Mouri Detective Agency. Called 'Sleeping Kogorou', yet Conan solves cases while he sleeps, totally unaware.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c2_01",
        "img": "img/cards/card_002.png"
      },
      {
        "id": "k2_04",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Haibara Ai",
        "desc": "Former Black Organization member 'Sherry', Miyano Shiho, shrunk by the drug while escaping. Attends Teitan Elementary with Conan in the Detective Boys.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c2_01",
        "img": "img/cards/card_008.png"
      },
      {
        "id": "k2_05",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Android Onimaru",
        "desc": "Protagonist of the tokusatsu hero show 'Android Onimaru'. The show depicts a hero agonizing between justice and evil.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c2_01",
        "img": "img/cards/card_021.png"
      },
      {
        "id": "k2_06",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Eir Pharma PR Victim",
        "desc": "Victim murdered by Onimaru. Foreign relations executive at the rapidly growing pharmaceutical company 'Eir Pharma'.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c2_01",
        "img": "img/cards/card_065.png"
      },
      {
        "id": "k2_07",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Alanna",
        "desc": "Visiting Eir Pharma researcher and Professor Agasa's acquaintance. He calls her a bright, alluring beauty at a glance, studying a 'Blue-something' jewel...",
        "updates": [
          "Visiting Eir Pharma researcher and Professor Agasa's acquaintance. He calls her a bright, alluring beauty at a glance, studying the 'Blue Dahlia' jewel...",
          "Visiting Eir Pharma researcher known to Professor Agasa. Checks showed she met Conan's group in disguise to hide her identity; why she did so is unknown.",
          "Infiltrated Eir Pharma in Japan as a researcher and posed as treasure hunter Sigyn at the old castle, yet truly an Ander Police undercover officer."
        ],
        "auto": false,
        "loc": "Agasa’s House",
        "stepId": "c2_01",
        "img": "img/cards/card_036.png"
      },
      {
        "id": "k2_08",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Hanazawa Youko",
        "desc": "Eir Pharma receptionist. Despite her role, her attitude changes sharply by person. Witnessed arguing with guard Mizushima this morning. Seems a huge Kogorou fan.",
        "updates": [],
        "auto": false,
        "loc": "Reception",
        "stepId": "c2_02",
        "img": "img/cards/card_031.png"
      },
      {
        "id": "k2_09",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Kaitou Kid",
        "desc": "Master phantom thief who sends calling cards and brilliantly steals targets, mainly jewels. Called 'Heisei Lupin' and 'Moonlight Magician' by the media.",
        "updates": [],
        "auto": false,
        "loc": "Reception",
        "stepId": "c2_02",
        "img": "img/cards/card_018.png"
      },
      {
        "id": "k2_10",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Blue Dahlia",
        "desc": "A notorious blue jewel Kaitou Kid targets. Also in 'Android Onimaru' as a jewel granting world rule to its owner. Alanna studies it as well.",
        "updates": [],
        "auto": false,
        "loc": "Reception",
        "stepId": "c2_02",
        "img": "img/cards/card_115.png"
      },
      {
        "id": "k2_11",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Kid's Notice",
        "desc": "A calling card from Kaitou Kid sent to Director Kanbara. While rumored in the company, only Kanbara saw the original, so details are unknown.",
        "updates": [],
        "auto": false,
        "loc": "Reception",
        "stepId": "c2_02",
        "img": "img/cards/card_116.png"
      },
      {
        "id": "k2_12",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Shimokawa Hiroki",
        "desc": "Eir Pharma researcher. Fond of gossip and chatting in the Break Room, yet highly capable. Direct subordinate of Director Kanbara Osamu.",
        "updates": [],
        "auto": false,
        "loc": "Break Room",
        "stepId": "c2_02",
        "img": "img/cards/card_035.png"
      },
      {
        "id": "k2_13",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Kanbara Osamu",
        "desc": "Director of Eir Pharma's research institute. Stabbed to death in the VIP Suite and discovered by security guards.",
        "updates": [
          "Eir Pharma lab director, stabbed in the VIP Suite. Staff say he was earnest and nagging, whereas Shimokawa testified he was a lenient man."
        ],
        "auto": false,
        "loc": "Outside VIP Room",
        "stepId": "c2_03",
        "img": "img/cards/card_032.png"
      },
      {
        "id": "k2_14",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Mizushima Hoshimi",
        "desc": "Eir Pharma security guard. Witnessed arguing with receptionist Hanazawa this morning. Found Kanbara's body with Narutaki in the VIP Suite. Quick-tempered.",
        "updates": [
          "Eir Pharma guard who argued with Hanazawa this morning and found Kanbara's body with Narutaki in the VIP Suite. Quick-tempered, yet kind to coworkers.",
          "Eir Pharma guard who found Kanbara's body with Narutaki. Former researcher demoted over poor results, bitterly resenting Kanbara. Quick-tempered, yet kind to coworkers."
        ],
        "auto": false,
        "loc": "Outside VIP Room",
        "stepId": "c2_03",
        "img": "img/cards/card_033.png"
      },
      {
        "id": "k2_15",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Narutaki Tsuyoshi",
        "desc": "Eir Pharma security guard who found Kanbara's body with Mizushima. Stern-faced and quiet, making it hard to tell what he is thinking.",
        "updates": [
          "Eir Pharma guard who found Kanbara with Mizushima. Stern-faced and quiet, hard to read. Once had a huge argument with Kanbara over a fluorescent light.",
          "Eir Pharma guard who found Kanbara with Mizushima. Stern and quiet, yet surprisingly kind. Once argued fiercely with Kanbara over a fluorescent light.",
          "Eir Pharma guard who found Kanbara with Mizushima. Argued fiercely with Kanbara over a fluorescent light because he is bad with unstable high places."
        ],
        "auto": false,
        "loc": "Outside VIP Room",
        "stepId": "c2_03",
        "img": "img/cards/card_034.png"
      },
      {
        "id": "k2_16",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Inspector Megure",
        "desc": "Inspector of Tokyo MPD Division 1, Violent Crime Unit 3. Mouri Kogorou's former boss when he was a detective, known for his brown coat and hat.",
        "updates": [],
        "auto": false,
        "loc": "Break Room",
        "stepId": "c2_03",
        "img": "img/cards/card_014.png"
      },
      {
        "id": "k2_17",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Detective Takagi",
        "desc": "Sergeant in MPD Division 1, Violent Crime Unit 3. Loved Detective Satou; grew close after solving the bombing that killed Detective Matsuda, now mutually in love.",
        "updates": [],
        "auto": false,
        "loc": "VIP Suite",
        "stepId": "c2_03",
        "img": "img/cards/card_015.png"
      },
      {
        "id": "k2_18",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "9 AM Black Tea Order",
        "desc": "According to Mizushima, Kanbara told her to bring black tea at 9:00 AM.",
        "updates": [
          "Mizushima says Kanbara told her to bring black tea at 9:00 AM. However, Hanazawa says Kanbara told her, 'Do not wake me until 12:00.'"
        ],
        "auto": false,
        "loc": "Outside VIP Room",
        "stepId": "c2_03",
        "img": "img/cards/card_228.png"
      },
      {
        "id": "k2_19",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Guards Found Body",
        "desc": "Security guards Narutaki and Mizushima found Kanbara's body. According to their account, Narutaki found the body first, yet...",
        "updates": [
          "Guards Narutaki and Mizushima found Kanbara's body. Narutaki was said to find it first, yet because he could not have, Mizushima proved the first discoverer."
        ],
        "auto": false,
        "loc": "Outside VIP Room",
        "stepId": "c2_03",
        "img": "img/cards/card_117.png"
      },
      {
        "id": "k2_20",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Blood Pool",
        "desc": "A blood pool on the floor under the VIP Suite loft. Both guards testified it was already large when they found him, placing death about an hour earlier.",
        "updates": [
          "A blood pool under the VIP Suite loft. Its size on discovery suggested death an hour earlier, yet what if it came from blood brought in from elsewhere...?"
        ],
        "auto": false,
        "loc": "VIP Suite",
        "stepId": "c2_04",
        "img": "img/cards/card_118.png"
      },
      {
        "id": "k2_21",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "Mizushima Sent Narutaki to Rest",
        "desc": "During the scene inspection, Mizushima worried Narutaki was exhausted from finding the body and let him rest. Seeing that, Ran felt Mizushima was kind.",
        "updates": [],
        "auto": false,
        "loc": "VIP Suite",
        "stepId": "c2_04",
        "img": "img/cards/card_229.png"
      },
      {
        "id": "k2_22",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "VIP Loft Ladder",
        "desc": "A ladder for climbing up to the VIP Suite loft. It is quite tall, and slightly unstable because a top screw has come off.",
        "updates": [],
        "auto": false,
        "loc": "VIP Suite",
        "stepId": "c2_04",
        "img": "img/cards/card_119.png"
      },
      {
        "id": "k2_23",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Fruit Knife",
        "desc": "The knife found stabbed in Kanbara's back, likely the murder weapon. An ordinary fruit knife found anywhere.",
        "updates": [
          "The knife found stabbed in Kanbara's back, likely the murder weapon. An ordinary fruit knife that had long been used in the VIP Suite."
        ],
        "auto": false,
        "loc": "VIP Suite",
        "stepId": "c2_04",
        "img": "img/cards/card_120.png"
      },
      {
        "id": "k2_24",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Rare Black Tea",
        "desc": "Kanbara's favorite black tea, a quite rare imported brand. Perhaps because it takes time to obtain, a large reserve stock is kept in the VIP Suite.",
        "updates": [
          "Kanbara's favorite rare imported black tea, stocked heavily in the VIP Suite since it takes time to obtain. None was kept in the pantry."
        ],
        "auto": false,
        "loc": "VIP Kitchenette",
        "stepId": "c2_05",
        "img": "img/cards/card_122.png"
      },
      {
        "id": "k2_25",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Teapot",
        "desc": "Kanbara's long-cherished teapot with pale floral art painted on a white base. Bought locally when Kanbara traveled abroad long ago.",
        "updates": [
          "Kanbara's cherished teapot with pale floral art on white. According to Hanazawa, around 3:00 PM yesterday Kanbara was looking for it, saying it was missing..."
        ],
        "auto": false,
        "loc": "VIP Kitchenette",
        "stepId": "c2_05",
        "img": "img/cards/card_121.png"
      },
      {
        "id": "k2_26",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Inspector Shiratori",
        "desc": "Career Inspector in MPD Division 1, Unit 3. Aimed to be a lawyer as a boy, yet became a detective after helping a girl who witnessed shoplifting.",
        "updates": [],
        "auto": false,
        "loc": "Outside VIP Room",
        "stepId": "c2_06",
        "img": "img/cards/card_017.png"
      },
      {
        "id": "k2_27",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "VIP Suite Card Access Log",
        "desc": "Log of ID card entries into the VIP Suite. A camera is mounted at the entrance, making faking entry impossible. No records contradict testimony.",
        "updates": [],
        "auto": false,
        "loc": "Security Room",
        "stepId": "c2_06",
        "img": "img/cards/card_230.png"
      },
      {
        "id": "k2_28",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "9:02 AM Police Call Log",
        "desc": "The time Narutaki called the police. Both his cell phone history and police records confirm it was 9:02 AM.",
        "updates": [],
        "auto": false,
        "loc": "Outside VIP Room",
        "stepId": "c2_06",
        "img": "img/cards/card_231.png"
      },
      {
        "id": "k2_29",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Oosuga Makoto",
        "desc": "Victim murdered by Onimaru; Eir Pharma foreign relations head. Paid handsomely despite barely working, yet only longtime staff ever met or heard of him.",
        "updates": [],
        "auto": false,
        "loc": "Hallway",
        "stepId": "c2_07",
        "img": "img/cards/card_066.png"
      },
      {
        "id": "k2_30",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "Kanbara's Sleeping Pills",
        "desc": "When killed, Kanbara was asleep after taking sleeping pills, which explains why there are no signs of a struggle. The culprit likely knew he used them...",
        "updates": [],
        "auto": false,
        "loc": "Reception",
        "stepId": "c2_08",
        "img": "img/cards/card_232.png"
      },
      {
        "id": "k2_31",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Hanazawa's Angry Note",
        "desc": "A memo Hanazawa left in anger after Kanbara's order: 'Do not wake me until 12!' Testimony says it was written around 4:30 PM yesterday.",
        "updates": [],
        "auto": false,
        "loc": "Reception",
        "stepId": "c2_08",
        "img": "img/cards/card_126.png"
      },
      {
        "id": "k2_32",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "Light-Bulb Argument",
        "desc": "According to Hanazawa, Narutaki and Kanbara argued over replacing a fluorescent light. Both vented fierce anger, yet why they grew so heated is unknown.",
        "updates": [],
        "auto": false,
        "loc": "Reception",
        "stepId": "c2_08",
        "img": "img/cards/card_233.png"
      },
      {
        "id": "k2_33",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "Mizushima's Taboo Past",
        "desc": "According to Hanazawa, something happened in Mizushima's past. Speaking of it is treated as a company taboo, and no one asked will tell...",
        "updates": [
          "Mizushima was once a researcher, yet Kanbara made her a guard over poor results. Though a company taboo, gossipy Shimokawa told the story."
        ],
        "auto": false,
        "loc": "Reception",
        "stepId": "c2_08",
        "img": "img/cards/card_234.png"
      },
      {
        "id": "k2_34",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Detective Satou",
        "desc": "Assistant Inspector, Unit 3, and Division 1's Madonna. Grew close to colleague Detective Takagi after solving Detective Matsuda's bombing case, now mutually in love.",
        "updates": [],
        "auto": false,
        "loc": "Break Room",
        "stepId": "c2_11",
        "img": "img/cards/card_016.png"
      },
      {
        "id": "k2_35",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "Hanazawa Left Reception",
        "desc": "When Shimokawa came to the office wing, Hanazawa was absent from reception. Why did she leave her post at a time the crime might have happened...?",
        "updates": [
          "When Shimokawa came to the office wing, Hanazawa was in the restroom. Finding it hard to say, she did not tell why she had left her post.",
          "Security camera logs checked by Mizushima showed Hanazawa left reception at 8:04 and returned at 8:08, while Shimokawa reached the office wing at 8:05."
        ],
        "auto": false,
        "loc": "Break Room",
        "stepId": "c2_11",
        "img": "img/cards/card_235.png"
      },
      {
        "id": "k2_36",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "QUOTE",
        "title": "Timid Narutaki",
        "desc": "According to Shimokawa, Narutaki is very cowardly and completely incapable of committing murder...",
        "updates": [],
        "auto": false,
        "loc": "Break Room",
        "stepId": "c2_11",
        "img": "img/cards/card_236.png"
      },
      {
        "id": "k2_37",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "VIP Suite Fingerprints",
        "desc": "Only prints of Kanbara and guards Mizushima and Narutaki were in the VIP Suite, with none suspicious. Only Kanbara and Mizushima's were on the knife.",
        "updates": [],
        "auto": false,
        "loc": "VIP Suite",
        "stepId": "c2_12",
        "img": "img/cards/card_123.png"
      },
      {
        "id": "k2_38",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Sink Blood Reaction",
        "desc": "No suspicious blood traces appeared; washed blood was found only in the sink where Mizushima soaked the pot, which is no surprise since blood was on it.",
        "updates": [],
        "auto": false,
        "loc": "VIP Suite",
        "stepId": "c2_12",
        "img": "img/cards/card_124.png"
      },
      {
        "id": "k2_39",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "CLUE",
        "title": "Stepladder",
        "desc": "An ordinary stepladder placed outside the VIP Suite. Slightly unbalanced from long use, yet there is no problem using it normally.",
        "updates": [],
        "auto": false,
        "loc": "Outside VIP Room",
        "stepId": "c2_13",
        "img": "img/cards/card_125.png"
      },
      {
        "id": "k2_40",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Hattori Heiji",
        "desc": "Pure Kansai native, second-year Kaihou High student. Rivals Kudou Shinichi as 'Hattori of the West, Kudou of the East'. Touyama Kazuha's first love.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c2_15",
        "img": "img/cards/card_010.png"
      },
      {
        "id": "k2_41",
        "chapter": 2,
        "chapterId": "ch2",
        "cat": "PERSON",
        "title": "Touyama Kazuha",
        "desc": "Hattori Heiji's childhood friend and first love, in second year at Kaihou High. Known for her big-ribbon ponytail and second-dan aikido skill.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c2_15",
        "img": "img/cards/card_011.png"
      }
    ],
    "ch3": [
      {
        "id": "k3_01",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Edogawa Conan",
        "desc": "First grader at Teitan Elementary, truly teen detective Kudou Shinichi. Shrunk by Black Organization poison, he still solves many cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c3_01",
        "img": "img/cards/card_000.png"
      },
      {
        "id": "k3_02",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Mouri Ran",
        "desc": "A Teitan High schoolgirl, Kudou Shinichi's childhood friend and classmate. Skilled enough in karate to win Tokyo titles. Detective Mouri Kogorou's daughter.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c3_01",
        "img": "img/cards/card_001.png"
      },
      {
        "id": "k3_03",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Mouri Kogorou",
        "desc": "Ran's father and private detective running Mouri Detective Agency. Called 'Sleeping Kogorou', yet Conan solves cases while he sleeps, totally unaware.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c3_01",
        "img": "img/cards/card_002.png"
      },
      {
        "id": "k3_04",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Hattori Heiji",
        "desc": "Pure Kansai native, second-year Kaihou High student. Rivals Kudou Shinichi as 'Hattori of the West, Kudou of the East'. Touyama Kazuha's first love.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c3_01",
        "img": "img/cards/card_010.png"
      },
      {
        "id": "k3_05",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Touyama Kazuha",
        "desc": "Hattori Heiji's childhood friend and first love, in second year at Kaihou High. Known for her big-ribbon ponytail and second-dan aikido skill.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c3_01",
        "img": "img/cards/card_011.png"
      },
      {
        "id": "k3_06",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Guard Hans",
        "desc": "A royal guard of Ander Kingdom. Assigned to serve as guide for Kogorou, Heiji, and their companions because he can speak Japanese.",
        "updates": [],
        "auto": false,
        "loc": "Ander Town",
        "stepId": "c3_01",
        "img": "img/cards/card_046.png"
      },
      {
        "id": "k3_07",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Commander Bjorn",
        "desc": "The noble who invited Kogorou, Heiji, and their companions to Ander Kingdom, serving as Commander of the Ander Royal Guard.",
        "updates": [
          "Ander noble and Guard Commander who gathered hunters worldwide to find the 'Blue Dahlia'. Found dead inside the Old Castle prison watchtower.",
          "Ander noble and Guard Commander who sought the 'Blue Dahlia'. Lavish spender who liked striking hands with his cane. Found dead in the watchtower.",
          "Ander Guard Commander who sought the 'Blue Dahlia' and was found dead in the watchtower. Commanded the mass abduction of Guri Village's residents."
        ],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_03",
        "img": "img/cards/card_040.png"
      },
      {
        "id": "k3_08",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Obelisk",
        "desc": "An obelisk standing in the plaza, originally an ancient Egyptian temple monument brought to Europe as war loot. Now one of Ander's prized sights.",
        "updates": [],
        "auto": false,
        "loc": "Obelisk",
        "stepId": "c3_02",
        "img": "img/cards/card_130.png"
      },
      {
        "id": "k3_09",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Ander's Old Castles",
        "desc": "Ander Kingdom has many old castles, and quite a few allow tourists to go inside and tour them.",
        "updates": [],
        "auto": false,
        "loc": "Old Castle",
        "stepId": "c3_02",
        "img": "img/cards/card_243.png"
      },
      {
        "id": "k3_10",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Old Castle Prison",
        "desc": "The old castle beside Bjorn's mansion. Converted into a prison about 100 years ago, it reportedly holds political prisoners and vicious terrorists.",
        "updates": [
          "Prison castle beside Bjorn's mansion, converted about 100 years ago. A secret vault off the underground passage from the second floor was empty.",
          "The old castle with the secret vault beside Bjorn's mansion, turned prison about 100 years ago. Claims it holds political prisoners and terrorists seem false."
        ],
        "auto": false,
        "loc": "Old Castle",
        "stepId": "c3_02",
        "img": "img/cards/card_244.png"
      },
      {
        "id": "k3_11",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Cursed Jewel (Blue Dahlia)",
        "desc": "Appears to be the jewel Onimaru stole from Eir Pharma. Legend says its owners meet misfortune one after another, calling it a cursed Big Jewel.",
        "updates": [
          "The jewel Onimaru stole from Eir Pharma. Ander's guardian treasure, said to curse anyone taking it abroad. Kept undisclosed in Ander, whereabouts unknown.",
          "Ander's secret treasure stolen by Onimaru. It serves as raw material for thermobaric bombs. Eir Pharma's CEO took it to Japan before being expelled."
        ],
        "auto": false,
        "loc": "Old Castle",
        "stepId": "c3_02",
        "img": "img/cards/card_245.png"
      },
      {
        "id": "k3_12",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Old Butler Roald",
        "desc": "An elderly man who appears to be Bjorn's butler or subordinate.",
        "updates": [
          "An elderly man who seems to be Bjorn's butler or aide. Reacted to the name 'Freya' and wanted to see her news video, so he may hold a secret."
        ],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_03",
        "img": "img/cards/card_047.png"
      },
      {
        "id": "k3_13",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Sigyn",
        "desc": "Treasure hunter invited by Bjorn who excavates buried treasure at ruins. Offered to help Heiji's group seek Blue Dahlia, yet may have a hidden motive.",
        "updates": [
          "She went by the name Sigyn at the old castle, though her true identity was Alanna."
        ],
        "auto": false,
        "loc": "Inside Castle",
        "stepId": "c3_05",
        "img": "img/cards/card_044.png"
      },
      {
        "id": "k3_14",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Police Chief Vali",
        "desc": "A rather curt police officer who appeared when Kazuha and Ran approached the Old Castle prison. Police Chief of Ander Kingdom.",
        "updates": [
          "Police Chief of Ander Kingdom. Quite curt, yet never acts unreasonably. Despite holding the rank of Chief, he actively heads out into the field.",
          "Police Chief of Ander Kingdom, found murdered by someone in the courtyard. He shared a close bond with Alanna beyond superior and subordinate."
        ],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_06",
        "img": "img/cards/card_039.png"
      },
      {
        "id": "k3_15",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Foundation Trace",
        "desc": "Traces on the ground near the old castle entrance where some structure once stood. The foundation part appears to remain.",
        "updates": [],
        "auto": false,
        "loc": "Castle Front",
        "stepId": "c3_06",
        "img": "img/cards/card_131.png"
      },
      {
        "id": "k3_16",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Storybook Tower Silhouette",
        "desc": "One of the towers in the castle silhouette from the picture book is thought to have been the silhouette of the obelisk.",
        "updates": [],
        "auto": false,
        "loc": "Castle Front",
        "stepId": "c3_06",
        "img": "img/cards/card_132.png"
      },
      {
        "id": "k3_17",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Captain Gunnar",
        "desc": "Captain of the Royal Guard. Appears to be Hans's superior.",
        "updates": [
          "Captain of the Royal Guard and Hans's superior. Saw Bjorn hanging from the guard room window and rushed there with Kogorou from the party hall.",
          "Guard Captain under Bjorn and Hans's superior. First saw Bjorn hanging and rushed there with Kogorou. Able to move freely between mansion and prison.",
          "Captain of the Royal Guard under Bjorn and Hans's superior. The culprit who murdered Bjorn using a time-shifting trick, yet his motive is unknown."
        ],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_09",
        "img": "img/cards/card_041.png"
      },
      {
        "id": "k3_18",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Police Cooperation Order",
        "desc": "A document instructing Ander Kingdom police to cooperate with Heiji's investigation. Brought by a large man who seemed a mysterious treasure hunter.",
        "updates": [],
        "auto": false,
        "loc": "Inside Castle",
        "stepId": "c3_10",
        "img": "img/cards/card_133.png"
      },
      {
        "id": "k3_19",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Jacket Lining Smudge",
        "desc": "The inner lining of the jacket worn by Bjorn's body had a faint stain right around the small of his back.",
        "updates": [],
        "auto": false,
        "loc": "Chapter Start",
        "stepId": "c3_10",
        "img": "img/cards/card_138.png"
      },
      {
        "id": "k3_20",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Belt Marks",
        "desc": "The trouser belt worn by Bjorn's body bore marks as if scraped by something thin, right around the small of his back.",
        "updates": [],
        "auto": false,
        "loc": "Chapter Start",
        "stepId": "c3_10",
        "img": "img/cards/card_137.png"
      },
      {
        "id": "k3_21",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Yoshikawa Lines (Neck)",
        "desc": "Congested head, ligature marks, and Yoshikawa lines on the neck from clawing in agony while strangled strongly indicate Bjorn was strangled.",
        "updates": [],
        "auto": false,
        "loc": "Chapter Start",
        "stepId": "c3_10",
        "img": "img/cards/card_139.png"
      },
      {
        "id": "k3_22",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Bjorn's Brand-New Cane",
        "desc": "According to Hans, this is Bjorn's cane. It appears to be brand-new.",
        "updates": [
          "According to Hans, this is Bjorn's cane. It appears to be brand-new, yet the metal tip at the very end has chipped off."
        ],
        "auto": false,
        "loc": "Chapter Start",
        "stepId": "c3_10",
        "img": "img/cards/card_141.png"
      },
      {
        "id": "k3_23",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Bjorn's Cane Habit",
        "desc": "When scolding people, Bjorn liked to strike the backs of their hands with his cane. Many people are injured by it.",
        "updates": [],
        "auto": false,
        "loc": "Chapter Start",
        "stepId": "c3_10",
        "img": "img/cards/card_247.png"
      },
      {
        "id": "k3_24",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Chipped Cane Tip",
        "desc": "Part of the metal tip at the very end of Bjorn's cane has chipped off.",
        "updates": [],
        "auto": false,
        "loc": "Chapter Start",
        "stepId": "c3_10",
        "img": "img/cards/card_142.png"
      },
      {
        "id": "k3_25",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Metal Shard",
        "desc": "A small metal fragment. A shard that chipped off from something.",
        "updates": [],
        "auto": false,
        "loc": "Guard Rm. Stairs",
        "stepId": "c3_11",
        "img": "img/cards/card_134.png"
      },
      {
        "id": "k3_26",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Metal Rod (15 cm)",
        "desc": "A slender, rod-shaped piece of metal. It is about 15 centimeters long.",
        "updates": [],
        "auto": false,
        "loc": "Guard Rm. Stairs",
        "stepId": "c3_11",
        "img": "img/cards/card_135.png"
      },
      {
        "id": "k3_27",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Black Sheet",
        "desc": "A large sheet seemingly made of black vinyl, bigger than an open newspaper. Two small holes have been opened in it.",
        "updates": [],
        "auto": false,
        "loc": "Castle Front",
        "stepId": "c3_11",
        "img": "img/cards/card_143.png"
      },
      {
        "id": "k3_28",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Thread & Wood",
        "desc": "Thin thread tied to a piece of wood, found with the black sheet in the gutter below the watchtower. The thread is sturdy and quite long.",
        "updates": [],
        "auto": false,
        "loc": "Castle Front",
        "stepId": "c3_11",
        "img": "img/cards/card_144.png"
      },
      {
        "id": "k3_29",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Bandaged Hand",
        "desc": "Someone who appears to be an Ander Royal Guard has a bandage wrapped around a hand, perhaps due to an injury.",
        "updates": [
          "Gunnar, Captain of the Ander Royal Guard, has a bandage wrapped around one hand. He appears to have injured his hand.",
          "Ander Royal Guard Captain Gunnar has one hand bandaged. According to Gunnar, he injured it when struck by Bjorn with his cane."
        ],
        "auto": false,
        "loc": "Prison Guard Rm.",
        "stepId": "c3_10",
        "img": "img/cards/card_136.png"
      },
      {
        "id": "k3_30",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Kogorou Looked at Watchtower",
        "desc": "Drawn by Ran looking in that direction, Kogorou looked out the window toward the watchtower.",
        "updates": [],
        "auto": false,
        "loc": "Prison Guard Rm.",
        "stepId": "c3_10",
        "img": "img/cards/card_246.png"
      },
      {
        "id": "k3_31",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Intercom Call & Scream",
        "desc": "Bjorn called the party hall by intercom; a guard answered, then Gunnar took over. A scream was heard, and Bjorn soon hung from the watchtower window.",
        "updates": [],
        "auto": false,
        "loc": "Prison Guard Rm.",
        "stepId": "c3_10",
        "img": "img/cards/card_248.png"
      },
      {
        "id": "k3_32",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Wall Sconce",
        "desc": "A candle-style light fixture on the wall bearing thin scrape marks. It appears solidly constructed and very sturdy.",
        "updates": [],
        "auto": false,
        "loc": "Prison Guard Rm.",
        "stepId": "c3_10",
        "img": "img/cards/card_140.png"
      },
      {
        "id": "k3_33",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Emma Ludenne",
        "desc": "An Ander Kingdom noblewoman, widow of House Ludenne. She had slipped out of the party hall at the time Bjorn was hanged.",
        "updates": [
          "Widow of House Ludenne. Left the party during the crime and was found in a third-floor room of Bjorn's mansion, testifying a letter called her.",
          "Widow of House Ludenne, found on the third floor during the crime. Henrik's former lover, who had recently been in a relationship with Bjorn."
        ],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_043.png"
      },
      {
        "id": "k3_34",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Henrik",
        "desc": "A murderer who was imprisoned inside the Old Castle prison. Appears to have broken out of prison.",
        "updates": [
          "Ander noble jailed for multiple poisonings. Escaped during Bjorn's murder, whereabouts unknown until guards caught and arrested him leaving the mansion.",
          "Ander noble jailed for multiple poisonings. Escaped through the secret underground passage with someone's help, yet guards caught him leaving the mansion."
        ],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_042.png"
      },
      {
        "id": "k3_35",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Gunnar Took Intercom Call",
        "desc": "After the intercom in the party hall rang, Gunnar rushed in and took over the call.",
        "updates": [],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_249.png"
      },
      {
        "id": "k3_36",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Close-Up Groaning Voice",
        "desc": "The voice leaking from the intercom Gunnar took over sounded like someone groaning right nearby.",
        "updates": [],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_250.png"
      },
      {
        "id": "k3_37",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "'Get Gunnar' Intercom Call",
        "desc": "The party hall intercom caller abruptly said 'Call Gunnar,' angrily snapped 'It is Bjorn,' then one-sidedly kept saying 'Call Gunnar.'",
        "updates": [],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_251.png"
      },
      {
        "id": "k3_38",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Emma's Burned Letter",
        "desc": "Following instructions in a letter from Bjorn listing a time and place, Emma slipped out during the party. She burned the letter afterward.",
        "updates": [],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_252.png"
      },
      {
        "id": "k3_39",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Cell Key & Tunnel Map",
        "desc": "The key to Henrik's cell and a map of the secret underground passage from the prison to Bjorn's mansion, slipped into a care package to aid escape.",
        "updates": [
          "Cell key and secret passage map slipped into Henrik's care package. Someone likely had him escape during Bjorn's murder to frame him as the suspect."
        ],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_145.png"
      },
      {
        "id": "k3_40",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "QUOTE",
        "title": "Henrik's Jailbreak Timing",
        "desc": "Henrik escaped during Bjorn's murder using a key and map hidden in a care package. To frame Henrik, the culprit had to know the delivery time.",
        "updates": [],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_254.png"
      },
      {
        "id": "k3_41",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "CLUE",
        "title": "Cane Tip Shard Match",
        "desc": "The tiny metal fragment came from the chipped tip of Bjorn's cane. It seems to have snapped off on the stairs leading up to the guard room.",
        "updates": [],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_12",
        "img": "img/cards/card_146.png"
      },
      {
        "id": "k3_42",
        "chapter": 3,
        "chapterId": "ch3",
        "cat": "PERSON",
        "title": "Mysterious Hunter",
        "desc": "Listed among Bjorn's invited treasure hunters, yet full of mystery, appearing ahead of Heiji's group and even arranging Heiji's release from jail.",
        "updates": [
          "Listed among Bjorn's invited treasure hunters, yet truly a handyman hired by Prince Preben to keep watch on Heiji and his companions."
        ],
        "auto": false,
        "loc": "Party Venue",
        "stepId": "c3_14",
        "img": "img/cards/card_045.png"
      }
    ],
    "ch4": [
      {
        "id": "k4_01",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Edogawa Conan",
        "desc": "First grader at Teitan Elementary, truly teen detective Kudou Shinichi. Shrunk by Black Organization poison, he still solves many cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_000.png"
      },
      {
        "id": "k4_02",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Mouri Ran",
        "desc": "A Teitan High schoolgirl, Kudou Shinichi's childhood friend and classmate. Skilled enough in karate to win Tokyo titles. Detective Mouri Kogorou's daughter.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_001.png"
      },
      {
        "id": "k4_03",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Mouri Kogorou",
        "desc": "Ran's father and private detective running Mouri Detective Agency. Called 'Sleeping Kogorou', yet Conan solves cases while he sleeps, totally unaware.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_002.png"
      },
      {
        "id": "k4_04",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Prof. Agasa Hiroshi",
        "desc": "The Kudou family's neighbor and self-proclaimed genius inventor. A reliable ally who knows Conan's secret, building gadgets to help solve tough cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_003.png"
      },
      {
        "id": "k4_05",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Detective Boys",
        "desc": "Teitan Elementary first graders Kojima Genta, Yoshida Ayumi, and Tsuburaya Mitsuhiko formed the Detective Boys with Conan; Haibara Ai joined later.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_004.png"
      },
      {
        "id": "k4_06",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Haibara Ai",
        "desc": "Former Black Organization member 'Sherry', Miyano Shiho, shrunk by the drug while escaping. Attends Teitan Elementary with Conan in the Detective Boys.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_008.png"
      },
      {
        "id": "k4_07",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Detective Shimura",
        "desc": "A detective assigned to investigate the case. Still a rookie, and somewhat unreliable.",
        "updates": [
          "Rookie detective on the case, somewhat unreliable. A huge hero enthusiast who possesses wide knowledge of various hero shows."
        ],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_027.png"
      },
      {
        "id": "k4_08",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Detective Akamine",
        "desc": "A veteran detective assigned to investigate the case. Always listens with a warm smile, giving others a sense of reassurance.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_028.png"
      },
      {
        "id": "k4_09",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Freya's Distinctive Ring",
        "desc": "A distinctive ring worn by Anderian Freya, who posed as Onimaru. It was also visible on her finger in the news of her release.",
        "updates": [
          "The distinctive ring worn by Anderian Freya. It was missing from Freya's body and instead worn on the foreign woman's finger."
        ],
        "auto": false,
        "loc": "Chapter Start",
        "stepId": "c4_01",
        "img": "img/cards/card_152.png"
      },
      {
        "id": "k4_10",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Kurose Atsushi",
        "desc": "Thug frequenting a yakuza office. Picked a fight with the foreign couple and was hurt scuffling with the man. Holds a grudge, seeking revenge.",
        "updates": [
          "Thug claiming he boarded the bullet train by chance, yet caused trouble with Freya in Car 4, showing he still harbors a grudge.",
          "Thug claiming he boarded by chance. Testified he was on Car 4's rear deck during the crime and saw Miura, who was on Car 4's rear deck too."
        ],
        "auto": false,
        "loc": "School Route",
        "stepId": "c4_01",
        "img": "img/cards/card_048.png"
      },
      {
        "id": "k4_11",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Kurose's Grudge",
        "desc": "Thug Kurose, who frequents a yakuza office, once picked a fight with the foreign man and was beaten. Holding a grudge, he appears to plot revenge.",
        "updates": [],
        "auto": false,
        "loc": "School Route",
        "stepId": "c4_01",
        "img": "img/cards/card_258.png"
      },
      {
        "id": "k4_12",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Freya & Look-Alike Woman",
        "desc": "Anderian Freya, who had posed as Onimaru, and the Anderian woman who secured her release looked completely identical in appearance.",
        "updates": [],
        "auto": false,
        "loc": "School Route",
        "stepId": "c4_01",
        "img": "img/cards/card_259.png"
      },
      {
        "id": "k4_13",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Suzuki Sonoko",
        "desc": "Teitan High student, Suzuki heiress, and Ran's best friend. Called 'Deduction Queen' or 'Sleeping Sonoko' via Conan. Dates Kyougoku Makoto yet adores handsome men.",
        "updates": [],
        "auto": false,
        "loc": "Tokyo Platform",
        "stepId": "c4_02",
        "img": "img/cards/card_012.png"
      },
      {
        "id": "k4_14",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Startled by Kobayashi",
        "desc": "Upon seeing the young man who drove off the drunk, the foreign woman wore a startled expression. Could the two of them be acquainted?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_03",
        "img": "img/cards/card_261.png"
      },
      {
        "id": "k4_15",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Drunk Harassed Freya",
        "desc": "Aboard the bullet train, Freya and the foreign woman were pestered by a drunken middle-aged man.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_03",
        "img": "img/cards/card_260.png"
      },
      {
        "id": "k4_16",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Foreign Man Went to Car 1",
        "desc": "For some reason, the foreign man headed toward Car 1, even though there is a restroom in Car 3 where his seat is located...?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_03",
        "img": "img/cards/card_262.png"
      },
      {
        "id": "k4_17",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Conductor Yanase",
        "desc": "Bullet train conductor. Newly appointed and full of enthusiasm, though often spinning his wheels. Even Sonoko admits he is handsome.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_03",
        "img": "img/cards/card_051.png"
      },
      {
        "id": "k4_18",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Car 4 Corridor Argument",
        "desc": "Passing through Car 4, Freya was pestered by Kurose, yet a man resembling an office worker stepped in to mediate and settled it safely.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_04",
        "img": "img/cards/card_271.png"
      },
      {
        "id": "k4_19",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Shin-Yokohama Stop",
        "desc": "While the detectives were run ragged by the suspicious item uproar in Car 1, the bullet train arrived at Shin-Yokohama.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_04",
        "img": "img/cards/card_263.png"
      },
      {
        "id": "k4_20",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Blood Message 'Lie'",
        "desc": "A mysterious message written in blood: the English word 'Lie'. Translated into Japanese, it means 'uso', a lie, yet...?",
        "updates": [],
        "auto": false,
        "loc": "Train Deck",
        "stepId": "c4_06",
        "img": "img/cards/card_153.png"
      },
      {
        "id": "k4_21",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Car 1 Suspicious Item Report",
        "desc": "The foreign man reported to the conductor that a suspicious item was in Car 1. His report ended up drawing the police away from the murder scene.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_06",
        "img": "img/cards/card_264.png"
      },
      {
        "id": "k4_22",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Crime Scene Cell Photo",
        "desc": "A photo of the scene where Freya died, taken by Conan with his cell phone camera to request an investigation from Heiji.",
        "updates": [],
        "auto": false,
        "loc": "Train Deck",
        "stepId": "c4_06",
        "img": "img/cards/card_162.png"
      },
      {
        "id": "k4_23",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Hid in Japanese Toilet",
        "desc": "Assuming the culprit hid inside the Japanese-style toilet, destroying evidence while the detectives searched Car 1 becomes possible.",
        "updates": [],
        "auto": false,
        "loc": "Train Deck",
        "stepId": "c4_08",
        "img": "img/cards/card_265.png"
      },
      {
        "id": "k4_24",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Miura Naohiko",
        "desc": "A man resembling an office worker riding the bullet train.",
        "updates": [
          "Office-worker-like man on the train. Testified he was on Car 4's rear deck with Kurose, and earlier mediated Kurose's trouble with Freya."
        ],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_08",
        "img": "img/cards/card_050.png"
      },
      {
        "id": "k4_25",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Kobayashi Shouichi",
        "desc": "A young man riding the bullet train. He once helped Freya and her companion when they were pestered by a drunk.",
        "updates": [
          "Young man riding the bullet train; testified he was on Car 5's rear deck during the crime. Helped Freya from drunk Ochiai. Seems to know them..."
        ],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_08",
        "img": "img/cards/card_049.png"
      },
      {
        "id": "k4_26",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "PERSON",
        "title": "Ochiai Hiroshi",
        "desc": "Middle-aged man riding the bullet train. Drunkenly pestered Freya and her companion until Kobayashi scolded him back to his seat.",
        "updates": [
          "Middle-aged passenger who drunkenly pestered Freya until Kobayashi scolded him. Testified he was vomiting on Car 7's rear deck during the crime."
        ],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_08",
        "img": "img/cards/card_052.png"
      },
      {
        "id": "k4_27",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Kurose's False Car 4 Tale",
        "desc": "Kurose testified he was on Car 4's deck during the crime. Miura said he saw Kurose there, yet Kurose claimed seeing Miura only after hearing him.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_08",
        "img": "img/cards/card_267.png"
      },
      {
        "id": "k4_28",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Miura's Car 4 Alibi",
        "desc": "Kurose testified he was on Car 4's deck during the crime. Miura said he saw Kurose there, yet Kurose claimed seeing Miura only after hearing him.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_08",
        "img": "img/cards/card_266.png"
      },
      {
        "id": "k4_29",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Suspicious Train Suicide",
        "desc": "Circumstantial evidence points to suicide, yet sudden suicide on a bullet train is odd. If 'Lie' means falsehood, could suicide be a lie...?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_08",
        "img": "img/cards/card_268.png"
      },
      {
        "id": "k4_30",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Kurose's Jackknife",
        "desc": "Kurose's magazine and jackknife. He testified it is for self-defense, yet could he carry it to take revenge on the foreign man...?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_164.png"
      },
      {
        "id": "k4_31",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Kobayashi's Laptop",
        "desc": "Kobayashi's item, brought to work on the train. No suspicious data was inside, yet internet history showed Onimaru case websites.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_156.png"
      },
      {
        "id": "k4_32",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Ochiai's Overnight Bag",
        "desc": "Ochiai's belongings. He testified he brought spare clothes for an overnight business trip, and carried a book to read at his hotel.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_157.png"
      },
      {
        "id": "k4_33",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Model Gun",
        "desc": "Miura's item, brought to show fellow military fans at an event. Is it coincidence it matches the revolver in the body's hand?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_154.png"
      },
      {
        "id": "k4_34",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Multi-Tool",
        "desc": "Miura's survival item combining a can opener, nail file, scissors, and knife. He apparently carries it daily because it is convenient.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_155.png"
      },
      {
        "id": "k4_35",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "IC Recorder & Speaker",
        "desc": "Miura's items carried for work. He testified he records meetings on the IC recorder and plays them at other meetings on the external speaker.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_163.png"
      },
      {
        "id": "k4_36",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Akamine's Strange Feeling",
        "desc": "Akamine says he felt something out of place about one of the suspects. What exactly was the unease he sensed...?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_269.png"
      },
      {
        "id": "k4_37",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Dying Message Puzzle",
        "desc": "When leaving a dying message, one normally indicates the culprit. Could the blood-written letters 'Lie' point to the culprit somehow?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_158.png"
      },
      {
        "id": "k4_38",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Colored Contact Lenses",
        "desc": "Kobayashi wears colored contact lenses. Combined with his somewhat non-Japanese atmosphere, is Kobayashi truly Japanese?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_09",
        "img": "img/cards/card_165.png"
      },
      {
        "id": "k4_39",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "PC Keyboard '4' & 'C'",
        "desc": "Translating the dying message 'Lie' into Japanese yields 'uso'. On a PC keyboard, key 'u' marks the number '4' and key 'so' marks 'C'.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_10",
        "img": "img/cards/card_159.png"
      },
      {
        "id": "k4_40",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "QUOTE",
        "title": "Roald's Twin Sister Info",
        "desc": "Testimony Heiji obtained from an elder named Roald living in Ander: it revealed Freya has a twin sister and is targeted by an assassin.",
        "updates": [],
        "auto": false,
        "loc": "Western Toilet",
        "stepId": "c4_11",
        "img": "img/cards/card_270.png"
      },
      {
        "id": "k4_41",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Spotless Shirt",
        "desc": "The trouble with Kurose should have left a coffee stain on Miura's shirt. Yet during questioning, Miura wears a spotless, brand-new shirt.",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_11",
        "img": "img/cards/card_161.png"
      },
      {
        "id": "k4_42",
        "chapter": 4,
        "chapterId": "ch4",
        "cat": "CLUE",
        "title": "Jacket-Only GSR Test",
        "desc": "Police ran the gunshot residue check on suspects' jackets. If someone changed jackets, no gunshot residue would show up, yet...?",
        "updates": [],
        "auto": false,
        "loc": "Train Cabin",
        "stepId": "c4_11",
        "img": "img/cards/card_160.png"
      }
    ],
    "ch5": [
      {
        "id": "k5_01",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Edogawa Conan",
        "desc": "First grader at Teitan Elementary, truly teen detective Kudou Shinichi. Shrunk by Black Organization poison, he still solves many cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c5_01",
        "img": "img/cards/card_000.png"
      },
      {
        "id": "k5_02",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Mouri Ran",
        "desc": "A Teitan High schoolgirl, Kudou Shinichi's childhood friend and classmate. Skilled enough in karate to win Tokyo titles. Detective Mouri Kogorou's daughter.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c5_01",
        "img": "img/cards/card_001.png"
      },
      {
        "id": "k5_03",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Mouri Kogorou",
        "desc": "Ran's father and private detective running Mouri Detective Agency. Called 'Sleeping Kogorou', yet Conan solves cases while he sleeps, totally unaware.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c5_01",
        "img": "img/cards/card_002.png"
      },
      {
        "id": "k5_04",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Hattori Heiji",
        "desc": "Pure Kansai native, second-year Kaihou High student. Rivals Kudou Shinichi as 'Hattori of the West, Kudou of the East'. Touyama Kazuha's first love.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c5_01",
        "img": "img/cards/card_010.png"
      },
      {
        "id": "k5_05",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Touyama Kazuha",
        "desc": "Hattori Heiji's childhood friend and first love, in second year at Kaihou High. Known for her big-ribbon ponytail and second-dan aikido skill.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c5_01",
        "img": "img/cards/card_011.png"
      },
      {
        "id": "k5_06",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Police Chief Vali",
        "desc": "A rather curt police officer who appeared when Kazuha and Ran approached the Old Castle prison. Police Chief of Ander Kingdom.",
        "updates": [
          "Police Chief of Ander Kingdom. Quite curt, yet never acts unreasonably. Despite holding the rank of Chief, he actively heads out into the field.",
          "Police Chief of Ander Kingdom, found murdered by someone in the courtyard. He shared a close bond with Alanna beyond superior and subordinate."
        ],
        "auto": false,
        "loc": "Palace Entrance",
        "stepId": "c5_01",
        "img": "img/cards/card_039.png"
      },
      {
        "id": "k5_07",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "General Jurgen",
        "desc": "General of Ander Kingdom's army. A stern-faced, unapproachable elder with a long acquaintance with King Henning.",
        "updates": [
          "Ander army General, stern old acquaintance of King Henning. Though of the King's faction, he oddly hints the King is the culprit."
        ],
        "auto": false,
        "loc": "Hallway",
        "stepId": "c5_01",
        "img": "img/cards/card_055.png"
      },
      {
        "id": "k5_08",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Lord Jaeger",
        "desc": "Young Ander noble who inherited his father's rank. His father greatly aided King Henning in rebuilding Ander, yet Jaeger did nothing.",
        "updates": [],
        "auto": false,
        "loc": "Salon",
        "stepId": "c5_02",
        "img": "img/cards/card_057.png"
      },
      {
        "id": "k5_09",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Ander Noblewomen",
        "desc": "Ander noblewomen who believe Jaeger's boasts and adore him. Convinced only nobles count as human, they treat Heiji's group coldly.",
        "updates": [],
        "auto": false,
        "loc": "Salon",
        "stepId": "c5_02",
        "img": "img/cards/card_059.png"
      },
      {
        "id": "k5_10",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Butler Ole",
        "desc": "Royal palace butler of Ander Kingdom. Carries out his duties flawlessly with poise, holding deep respect and loyalty to King Henning.",
        "updates": [],
        "auto": false,
        "loc": "Salon",
        "stepId": "c5_02",
        "img": "img/cards/card_056.png"
      },
      {
        "id": "k5_11",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Prince Preben",
        "desc": "Younger brother of King Henning, Preben Ole Jesper Ander. Handles state affairs in place of the ailing King Henning.",
        "updates": [
          "Preben schemes to oust King Henning. For that reason, he clearly hopes that King Henning turns out to be Vali's murderer."
        ],
        "auto": false,
        "loc": "Prince’s Office",
        "stepId": "c5_02",
        "img": "img/cards/card_053.png"
      },
      {
        "id": "k5_12",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Sigyn",
        "desc": "Treasure hunter invited by Bjorn who excavates buried treasure at ruins. Offered to help Heiji's group seek Blue Dahlia, yet may have a hidden motive.",
        "updates": [
          "She went by the name Sigyn at the old castle, though her true identity was Alanna."
        ],
        "auto": false,
        "loc": "Salon",
        "stepId": "c5_03",
        "img": "img/cards/card_044.png"
      },
      {
        "id": "k5_13",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Alanna",
        "desc": "Visiting Eir Pharma researcher and Professor Agasa's acquaintance. He calls her a bright, alluring beauty at a glance, studying a 'Blue-something' jewel...",
        "updates": [
          "Visiting Eir Pharma researcher and Professor Agasa's acquaintance. He calls her a bright, alluring beauty at a glance, studying the 'Blue Dahlia' jewel...",
          "Visiting Eir Pharma researcher known to Professor Agasa. Checks showed she met Conan's group in disguise to hide her identity; why she did so is unknown.",
          "Infiltrated Eir Pharma in Japan as a researcher and posed as treasure hunter Sigyn at the old castle, yet truly an Ander Police undercover officer."
        ],
        "auto": false,
        "loc": "Salon",
        "stepId": "c5_03",
        "img": "img/cards/card_036.png"
      },
      {
        "id": "k5_14",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Onimaru Village Folktale",
        "desc": "A folktale from Vali's birth village starring Onimaru. The picture book behind Japan's TV show 'Android Onimaru' seems inspired by this tale.",
        "updates": [],
        "auto": false,
        "loc": "Salon",
        "stepId": "c5_03",
        "img": "img/cards/card_285.png"
      },
      {
        "id": "k5_15",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Hidden Body in Bushes",
        "desc": "Vali's body was found hidden behind the bushes at the edge of the courtyard.",
        "updates": [
          "Unidentified male footprints were found around the body, yet none of Vali's own footprints were there."
        ],
        "auto": false,
        "loc": "Under King Window",
        "stepId": "c5_04",
        "img": "img/cards/card_167.png"
      },
      {
        "id": "k5_16",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Stab Weapon (Knife)",
        "desc": "The murder weapon is a knife, driven deeply into the back of Vali's body. Immense force would be needed to stab that deeply.",
        "updates": [],
        "auto": false,
        "loc": "Under King Window",
        "stepId": "c5_04",
        "img": "img/cards/card_168.png"
      },
      {
        "id": "k5_17",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Broken Bones & Wet Back",
        "desc": "Aside from the knife wound in his back, bones all over his body are fractured.",
        "updates": [
          "The area around his back wound was wet with water, and bones all over fractured from falling from a height. No signs of a struggle exist."
        ],
        "auto": false,
        "loc": "Under King Window",
        "stepId": "c5_04",
        "img": "img/cards/card_169.png"
      },
      {
        "id": "k5_18",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Rolled Sheet at Dawn",
        "desc": "Early in the morning, butler Ole carried a large rolled object wrapped in a sheet, and ordered maids and gardeners not to enter the courtyard.",
        "updates": [],
        "auto": false,
        "loc": "Courtyard",
        "stepId": "c5_06",
        "img": "img/cards/card_273.png"
      },
      {
        "id": "k5_19",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Vali's Visits to King",
        "desc": "Vali frequently visited King Henning's bedroom and held discussions about something together.",
        "updates": [],
        "auto": false,
        "loc": "Outside King Room",
        "stepId": "c5_06",
        "img": "img/cards/card_274.png"
      },
      {
        "id": "k5_20",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Locked King's Bedroom",
        "desc": "The King's bedroom door was locked. Only butler Ole holds the key, yet it can be locked or unlocked from inside without a key.",
        "updates": [],
        "auto": false,
        "loc": "Outside King Room",
        "stepId": "c5_06",
        "img": "img/cards/card_275.png"
      },
      {
        "id": "k5_21",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Ole's Bandaged Hand",
        "desc": "Butler Ole has an injured hand wrapped in a bandage. He claims he cut it with a knife while trying to eat fruit for a midnight snack.",
        "updates": [
          "Butler Ole claims he cut his hand eating midnight fruit, yet a maid testified he was not wearing a bandage this morning."
        ],
        "auto": false,
        "loc": "Dining Hall",
        "stepId": "c5_06",
        "img": "img/cards/card_173.png"
      },
      {
        "id": "k5_22",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Mass Vanishing (Guri Village)",
        "desc": "Over ten years ago, in a remote village of Ander, a mysterious mass disappearance occurred in which all the villagers vanished at once.",
        "updates": [],
        "auto": false,
        "loc": "Guest Bedroom",
        "stepId": "c5_07",
        "img": "img/cards/card_276.png"
      },
      {
        "id": "k5_23",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Vali's Critical Stance",
        "desc": "Vali held a critical stance toward the King.",
        "updates": [],
        "auto": false,
        "loc": "Prince’s Office",
        "stepId": "c5_07",
        "img": "img/cards/card_280.png"
      },
      {
        "id": "k5_24",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Lavish Office Carpet",
        "desc": "A carpet laid inside Vali's office. An extravagant piece ill-suited for a working room.",
        "updates": [],
        "auto": false,
        "loc": "Vali’s Office",
        "stepId": "c5_05",
        "img": "img/cards/card_170.png"
      },
      {
        "id": "k5_25",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Bloody Wet Carpet",
        "desc": "The carpet in Vali's office has heavy bloodstains, and is also soaked with a liquid other than blood.",
        "updates": [
          "Heavy bloodstains on Vali's office carpet were confirmed by testing to be Vali's own blood. The carpet is also soaked with water."
        ],
        "auto": false,
        "loc": "Vali’s Office",
        "stepId": "c5_05",
        "img": "img/cards/card_171.png"
      },
      {
        "id": "k5_26",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Large Refrigerator",
        "desc": "For some reason, a large refrigerator had been placed inside Vali's office.",
        "updates": [],
        "auto": false,
        "loc": "Vali’s Office",
        "stepId": "c5_05",
        "img": "img/cards/card_172.png"
      },
      {
        "id": "k5_27",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Ander Forensics Report",
        "desc": "A report by Ander Police's forensics team. Rapidly compiled because the victim was Police Chief Vali, with highly advanced findings.",
        "updates": [
          "Ander Police forensics report on Chief Vali. It notes: 'Appears to have fallen from a height 5 to 7 hours after death.'"
        ],
        "auto": false,
        "loc": "Hallway",
        "stepId": "c5_07",
        "img": "img/cards/card_174.png"
      },
      {
        "id": "k5_28",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "Goose (Jurgen's Aide)",
        "desc": "General Jurgen's attendant, speaking quirky Japanese. Former soldier under General Jurgen, now his private attendant and old friend.",
        "updates": [],
        "auto": false,
        "loc": "Hallway",
        "stepId": "c5_07",
        "img": "img/cards/card_058.png"
      },
      {
        "id": "k5_29",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Post-Mortem Fall Injuries",
        "desc": "Cause of death: traumatic shock from a knife stabbed in the back. Hours after death, the body also suffered injuries from a high fall.",
        "updates": [],
        "auto": false,
        "loc": "Guest Bedroom",
        "stepId": "c5_07",
        "img": "img/cards/card_277.png"
      },
      {
        "id": "k5_30",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Killed Hours Before Dawn",
        "desc": "Vali was discovered early in the morning, several hours after death. In other words, he was murdered in the middle of the night.",
        "updates": [],
        "auto": false,
        "loc": "Guest Bedroom",
        "stepId": "c5_07",
        "img": "img/cards/card_278.png"
      },
      {
        "id": "k5_31",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Water-Soaked Office Carpet",
        "desc": "The carpet inside Vali's office was soaked with water.",
        "updates": [],
        "auto": false,
        "loc": "Guest Bedroom",
        "stepId": "c5_07",
        "img": "img/cards/card_279.png"
      },
      {
        "id": "k5_32",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Bloodstained Bedsheet",
        "desc": "A bedsheet Kogorou was sneaking around with. It appeared to have bloodstains on it...?",
        "updates": [
          "Butler Ole's bedsheet, strangely stained with blood. Kogorou confiscated it right before it was washed."
        ],
        "auto": false,
        "loc": "Hallway",
        "stepId": "c5_09",
        "img": "img/cards/card_180.png"
      },
      {
        "id": "k5_33",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Goose's Hometown (Guri)",
        "desc": "Goose's hometown, a small frontier village he says vanished over ten years ago. King Henning and General Jurgen worked there with Japanese people.",
        "updates": [],
        "auto": false,
        "loc": "Courtyard",
        "stepId": "c5_09",
        "img": "img/cards/card_281.png"
      },
      {
        "id": "k5_34",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Jaeger's State Secret",
        "desc": "Noble Jaeger's father helped King Henning rebuild Ander over ten years ago. Jaeger refuses details, calling it an utmost dangerous state secret.",
        "updates": [],
        "auto": false,
        "loc": "Salon",
        "stepId": "c5_09",
        "img": "img/cards/card_282.png"
      },
      {
        "id": "k5_35",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Vali's Guri Village Tie",
        "desc": "Over ten years ago, a major incident hit remote Guri Village. Vali was likely from there. Could those past events be tied to Vali's death...?",
        "updates": [],
        "auto": false,
        "loc": "Under King Window",
        "stepId": "c5_09",
        "img": "img/cards/card_283.png"
      },
      {
        "id": "k5_36",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "PERSON",
        "title": "King Henning",
        "desc": "Current King of Ander Kingdom, Henning Klaus Michael Ander. Unwell lately, leaving most state affairs to his younger brother Preben.",
        "updates": [
          "Ander's 'wise ruler' who revived its failing economy. Ill in bed now; claims he slept soundly on sleeping pills all night and knows nothing."
        ],
        "auto": false,
        "loc": "King’s Bedroom",
        "stepId": "c5_08",
        "img": "img/cards/card_054.png"
      },
      {
        "id": "k5_37",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Vali's Empty Bag",
        "desc": "Vali's favorite bag, left behind inside the King's bedroom. Its contents are completely empty.",
        "updates": [],
        "auto": false,
        "loc": "King’s Bedroom",
        "stepId": "c5_08",
        "img": "img/cards/card_178.png"
      },
      {
        "id": "k5_38",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Display Target Pistol",
        "desc": "A competition pistol displayed in the King's bedroom. In his youth, King Henning competed in pistol shooting and won international titles.",
        "updates": [],
        "auto": false,
        "loc": "King’s Bedroom",
        "stepId": "c5_08",
        "img": "img/cards/card_179.png"
      },
      {
        "id": "k5_39",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Moved Vanity Stool",
        "desc": "The dresser stool in the King's bedroom had for some reason been placed far away from the dresser.",
        "updates": [],
        "auto": false,
        "loc": "King’s Bedroom",
        "stepId": "c5_08",
        "img": "img/cards/card_176.png"
      },
      {
        "id": "k5_40",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Empty Flower Vase",
        "desc": "Flowers are arranged in a vase near the King's bedroom door, yet they have wilted because the vase is empty of water.",
        "updates": [],
        "auto": false,
        "loc": "King’s Bedroom",
        "stepId": "c5_08",
        "img": "img/cards/card_175.png"
      },
      {
        "id": "k5_41",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Scattered Flower Petals",
        "desc": "Fallen on the King's bedroom floor. They belong to the vase flowers by the door, yet lay far away from the vase itself.",
        "updates": [],
        "auto": false,
        "loc": "King’s Bedroom",
        "stepId": "c5_08",
        "img": "img/cards/card_177.png"
      },
      {
        "id": "k5_42",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "CLUE",
        "title": "Block of Ice",
        "desc": "With the large refrigerator in Vali's office, one could freeze a huge block of ice...?",
        "updates": [],
        "auto": false,
        "loc": "Vali’s Office",
        "stepId": "c5_09",
        "img": "img/cards/card_181.png"
      },
      {
        "id": "k5_43",
        "chapter": 5,
        "chapterId": "ch5",
        "cat": "QUOTE",
        "title": "Heiji's Forced Title",
        "desc": "A title forced onto Heiji by Kogorou. Strictly non-returnable.",
        "updates": [],
        "auto": false,
        "loc": "King’s Bedroom",
        "stepId": "c5_11",
        "img": "img/cards/card_284.png"
      }
    ],
    "ch6": [
      {
        "id": "k6_01",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Edogawa Conan",
        "desc": "First grader at Teitan Elementary, truly teen detective Kudou Shinichi. Shrunk by Black Organization poison, he still solves many cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_000.png"
      },
      {
        "id": "k6_02",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Mouri Ran",
        "desc": "A Teitan High schoolgirl, Kudou Shinichi's childhood friend and classmate. Skilled enough in karate to win Tokyo titles. Detective Mouri Kogorou's daughter.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_001.png"
      },
      {
        "id": "k6_03",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Mouri Kogorou",
        "desc": "Ran's father and private detective running Mouri Detective Agency. Called 'Sleeping Kogorou', yet Conan solves cases while he sleeps, totally unaware.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_002.png"
      },
      {
        "id": "k6_04",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Prof. Agasa Hiroshi",
        "desc": "The Kudou family's neighbor and self-proclaimed genius inventor. A reliable ally who knows Conan's secret, building gadgets to help solve tough cases.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_003.png"
      },
      {
        "id": "k6_05",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Detective Boys",
        "desc": "Teitan Elementary first graders Kojima Genta, Yoshida Ayumi, and Tsuburaya Mitsuhiko formed the Detective Boys with Conan; Haibara Ai joined later.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_004.png"
      },
      {
        "id": "k6_06",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Haibara Ai",
        "desc": "Former Black Organization member 'Sherry', Miyano Shiho, shrunk by the drug while escaping. Attends Teitan Elementary with Conan in the Detective Boys.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_008.png"
      },
      {
        "id": "k6_07",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Hattori Heiji",
        "desc": "Pure Kansai native, second-year Kaihou High student. Rivals Kudou Shinichi as 'Hattori of the West, Kudou of the East'. Touyama Kazuha's first love.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_010.png"
      },
      {
        "id": "k6_08",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Touyama Kazuha",
        "desc": "Hattori Heiji's childhood friend and first love, in second year at Kaihou High. Known for her big-ribbon ponytail and second-dan aikido skill.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_011.png"
      },
      {
        "id": "k6_09",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "QUOTE",
        "title": "Cursed Jewel (Blue Dahlia)",
        "desc": "Appears to be the jewel Onimaru stole from Eir Pharma. Legend says its owners meet misfortune one after another, calling it a cursed Big Jewel.",
        "updates": [
          "The jewel Onimaru stole from Eir Pharma. Ander's guardian treasure, said to curse anyone taking it abroad. Kept undisclosed in Ander, whereabouts unknown.",
          "Ander's secret treasure stolen by Onimaru. It serves as raw material for thermobaric bombs. Eir Pharma's CEO took it to Japan before being expelled."
        ],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_245.png"
      },
      {
        "id": "k6_10",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "QUOTE",
        "title": "Mass Vanishing (Guri Village)",
        "desc": "Over ten years ago, in a remote village of Ander, a mysterious mass disappearance occurred in which all the villagers vanished at once.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_276.png"
      },
      {
        "id": "k6_11",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Kobayashi Shouichi",
        "desc": "A young man riding the bullet train. He once helped Freya and her companion when they were pestered by a drunk.",
        "updates": [
          "Young man riding the bullet train; testified he was on Car 5's rear deck during the crime. Helped Freya from drunk Ochiai. Seems to know them..."
        ],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_049.png"
      },
      {
        "id": "k6_12",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "QUOTE",
        "title": "Startled by Kobayashi",
        "desc": "Upon seeing the young man who drove off the drunk, the foreign woman wore a startled expression. Could the two of them be acquainted?",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_261.png"
      },
      {
        "id": "k6_13",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Kamen Yaiba",
        "desc": "A hugely popular tokusatsu hero among children, including Genta, Mitsuhiko, and Ayumi. Featured across diverse character goods and many fields.",
        "updates": [],
        "auto": true,
        "loc": "Chapter Start",
        "stepId": "c6_01",
        "img": "img/cards/card_019.png"
      },
      {
        "id": "k6_14",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Eiru Hideaki",
        "desc": "CEO of Eir Pharma. Researched Blue Dahlia as bomb material, and seems to have brought the largest royal Blue Dahlia back to Japan after the blast.",
        "updates": [
          "Eir Pharma CEO. With son Hideki kidnapped, he obeyed orders to kill Yagisawa Seizou at Touto Sky Tower and now prepares to obey a suicide order."
        ],
        "auto": false,
        "loc": "Airport",
        "stepId": "c6_01",
        "img": "img/cards/card_062.png"
      },
      {
        "id": "k6_15",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Princess Freya",
        "desc": "Princess of Ander Kingdom. Born in Guri Village and adopted with her younger sister by the King after the explosion. Acted secretly in Japan as Onimaru.",
        "updates": [
          "Princess of Ander from Guri Village, adopted with her younger sister after the blast. Wishes Guri's tragedy revealed; came to Japan to stop childhood friend Dag."
        ],
        "auto": false,
        "loc": "Airport",
        "stepId": "c6_01",
        "img": "img/cards/card_037.png"
      },
      {
        "id": "k6_16",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "QUOTE",
        "title": "Freya Remained Silent",
        "desc": "When arrested dressed as Onimaru, Freya gave only her name and homeland, stating nothing else except, 'Only I can stop that.'",
        "updates": [],
        "auto": false,
        "loc": "Eir Pharma",
        "stepId": "c6_02",
        "img": "img/cards/card_289.png"
      },
      {
        "id": "k6_17",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "QUOTE",
        "title": "Freya Searching for Friend",
        "desc": "According to Freya's guard, she is worriedly searching for a young man about her age, saying she will not return home until he is found.",
        "updates": [],
        "auto": false,
        "loc": "Avenue",
        "stepId": "c6_04",
        "img": "img/cards/card_290.png"
      },
      {
        "id": "k6_18",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Dag",
        "desc": "Young man from Guri Village and Freya's childhood friend. Seeking revenge for Guri's tragedy, and likely carrying the Blue Dahlia right now.",
        "updates": [
          "Young man from Guri Village leading the radical faction pushing to expose the incident's truth. Fiercely hates Eir Pharma CEO Eiru Hideaki.",
          "Youth from Guri Village and Eiru Hideaki's son. Hates Eiru for living in Japan after abandoning his late brother and mother, acting to make him suffer."
        ],
        "auto": false,
        "loc": "Mouri Agency",
        "stepId": "c6_05",
        "img": "img/cards/card_060.png"
      },
      {
        "id": "k6_19",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Leon (Dag's Brother)",
        "desc": "Born in Guri Village; Dag's younger brother and Freya's childhood friend. Spared from the explosion, yet died of illness while still young.",
        "updates": [
          "Born in Guri Village; Dag's younger brother and Eir Pharma CEO Eiru Hideaki's son. Awaited his father's return in bed, dying before reuniting."
        ],
        "auto": false,
        "loc": "Mouri Agency",
        "stepId": "c6_05",
        "img": "img/cards/card_061.png"
      },
      {
        "id": "k6_20",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "QUOTE",
        "title": "Dag Targeted Eir Pharma",
        "desc": "Before the King, Dag killed the executive who handled Eir Pharma's negotiations. Dag's hatred is fiercely aimed at Eir Pharma, especially its CEO.",
        "updates": [],
        "auto": false,
        "loc": "Mouri Agency",
        "stepId": "c6_05",
        "img": "img/cards/card_291.png"
      },
      {
        "id": "k6_21",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "MP Yagisawa Seizou",
        "desc": "Powerful Japanese politician rumored for various misdeeds behind the scenes, yet never arrested. Provided favors for Eir Pharma's Blue Dahlia study.",
        "updates": [],
        "auto": false,
        "loc": "Mouri Agency",
        "stepId": "c6_05",
        "img": "img/cards/card_063.png"
      },
      {
        "id": "k6_22",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "CLUE",
        "title": "Handmade Onimaru Book",
        "desc": "The handmade picture book behind the hero show 'Onimaru', signed 'H.E' by its creator. It originally belonged to Dag.",
        "updates": [
          "The picture book behind the hero show 'Onimaru'. Marks of something blacked out remain right above the creator's signature.",
          "The picture book Eiru Hideaki wrote for his son Dag, signed with his initials and 'To My Son'."
        ],
        "auto": false,
        "loc": "Mouri Agency",
        "stepId": "c6_05",
        "img": "img/cards/card_183.png"
      },
      {
        "id": "k6_23",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "CLUE",
        "title": "Signed Eir Brochure",
        "desc": "An Eir Pharma company brochure printed with CEO Eiru Hideaki's handwritten signature. Its initials closely resemble the creator's in Onimaru's book.",
        "updates": [],
        "auto": false,
        "loc": "Eir Pharma",
        "stepId": "c6_06",
        "img": "img/cards/card_184.png"
      },
      {
        "id": "k6_24",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "CLUE",
        "title": "H.E. Handwriting Match",
        "desc": "Handwriting analysis matched Eiru Hideaki's signature with the 'H.E' signature in Onimaru's picture book. Both appear written by the same person.",
        "updates": [],
        "auto": false,
        "loc": "Observation Deck",
        "stepId": "c6_06",
        "img": "img/cards/card_185.png"
      },
      {
        "id": "k6_25",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "PERSON",
        "title": "Eiru Hideki",
        "desc": "Eir Pharma CEO Eiru Hideaki's son, about Conan's age. Kidnapped; his release requires Eiru to kill MP Yagisawa and then commit suicide.",
        "updates": [
          "Eiru Hideaki's son, kidnapped by Dag to torment Eiru. Apart from hair and eye color, he resembles Dag's late brother Leon, at the very same age."
        ],
        "auto": false,
        "loc": "Special Deck",
        "stepId": "c6_07",
        "img": "img/cards/card_064.png"
      },
      {
        "id": "k6_26",
        "chapter": 6,
        "chapterId": "ch6",
        "cat": "CLUE",
        "title": "Skateboard Master",
        "desc": "Proof of having completely mastered riding the skateboard.",
        "updates": [],
        "auto": false,
        "loc": "Chapter Start",
        "stepId": "c6_09",
        "img": "img/cards/card_186.png"
      }
    ]
  },
  "puzzles": [
    {
      "id": 1,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterName": "Chapter 1: The Fallen Hero",
      "location": "Mouri Agency",
      "target": "The tall filing cabinet / locker behind the sofa (left of the TV)",
      "img": "img/puzzle/piece_01.png",
      "missable": false,
      "note": "Grab it during your first visit to Mouri Agency or the next morning before heading to the studio.",
      "stepId": "c1_05"
    },
    {
      "id": 2,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterName": "Chapter 1: The Fallen Hero",
      "location": "Guard Booth",
      "target": "The sign-in logbook / clipboard on the far-left counter",
      "img": "img/puzzle/piece_02.png",
      "missable": false,
      "note": "Small clickable spot on the far-left counter edge—check the red circle carefully.",
      "stepId": "c1_14"
    },
    {
      "id": 3,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterName": "Chapter 1: The Fallen Hero",
      "location": "Prefab Warehouse",
      "target": "The plastic drawer storage box in the lower-right aisle",
      "img": "img/puzzle/piece_03.png",
      "missable": false,
      "note": "Available across multiple warehouse visits throughout Chapter 1.",
      "stepId": "c1_17"
    },
    {
      "id": 4,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterName": "Chapter 1: The Fallen Hero",
      "location": "Backstage",
      "target": "The deflated crash mat on the floor at bottom center",
      "img": "img/puzzle/piece_04.png",
      "missable": false,
      "note": "Mandatory story inspection right after Katsuragi's fall—you cannot miss this one.",
      "stepId": "c1_10"
    },
    {
      "id": 5,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterName": "Chapter 2: Locked Door at Eir Pharma",
      "location": "Outside VIP Room",
      "target": "The row of tan lockers on the left wall",
      "img": "img/puzzle/piece_05.png",
      "missable": false,
      "note": "Tap the lockers along the left wall while investigating outside the VIP Room.",
      "stepId": "c2_13"
    },
    {
      "id": 6,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterName": "Chapter 2: Locked Door at Eir Pharma",
      "location": "VIP Kitchenette",
      "target": "The mini-fridge at the bottom-left under the counter",
      "img": "img/puzzle/piece_06.png",
      "missable": false,
      "note": "Available during your first inspection of the VIP Kitchenette and later revisits.",
      "stepId": "c2_05"
    },
    {
      "id": 7,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterName": "Chapter 2: Locked Door at Eir Pharma",
      "location": "Pantry",
      "target": "The tall refrigerator on the right side of the Pantry",
      "img": "img/puzzle/piece_07.png",
      "missable": false,
      "note": "Inspect the tall fridge in the shared staff Pantry (different from the VIP Kitchenette).",
      "stepId": "c2_11"
    },
    {
      "id": 8,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterName": "Chapter 2: Locked Door at Eir Pharma",
      "location": "Greenhouse",
      "target": "The single brown planter pot in the center between the waterfalls",
      "img": "img/puzzle/piece_08.png",
      "missable": false,
      "note": "Small central planter pot right between the twin waterfalls.",
      "stepId": "c2_10"
    },
    {
      "id": 9,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterName": "Chapter 3: The Ander Old Castle",
      "location": "Ander Town",
      "target": "The pink/red-roofed residential house straight ahead down the street",
      "img": "img/puzzle/piece_09.png",
      "missable": false,
      "note": "Use Look on Ander Town Street as soon as you arrive or while exploring town.",
      "stepId": "c3_01"
    },
    {
      "id": 10,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterName": "Chapter 3: The Ander Old Castle",
      "location": "Obelisk Square",
      "target": "The red brick tourist buildings directly behind the Obelisk",
      "img": "img/puzzle/piece_10.png",
      "missable": false,
      "note": "Tap the surrounding row of red brick buildings right behind the Obelisk.",
      "stepId": "c3_02"
    },
    {
      "id": 11,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterName": "Chapter 3: The Ander Old Castle",
      "location": "Castle Front",
      "target": "The arched wooden entrance gate on the lower-left castle wall",
      "img": "img/puzzle/piece_11.png",
      "missable": false,
      "note": "Inspect the wooden doorway at the base of the castle wall.",
      "stepId": "c3_06"
    },
    {
      "id": 12,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterName": "Chapter 3: The Ander Old Castle",
      "location": "Guard Rm. Stairs",
      "target": "The brown wooden door on the right side of the spiral staircase",
      "img": "img/puzzle/piece_12.png",
      "missable": false,
      "note": "Inspect the door leading to the Prison Guard Room along the spiral stairs.",
      "stepId": "c3_11"
    },
    {
      "id": 13,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterName": "Chapter 4: The Shinkansen Mystery",
      "location": "Tokyo Platform",
      "target": "The distant skyscraper visible at the upper-right above the train",
      "img": "img/puzzle/piece_13.png",
      "missable": true,
      "note": "MISSABLE! Use Look right away on Tokyo Platform before boarding the Shinkansen.",
      "stepId": "c4_02"
    },
    {
      "id": 14,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterName": "Chapter 4: The Shinkansen Mystery",
      "location": "Train Deck",
      "target": "The sliding cabin door at the far end of the corridor",
      "img": "img/puzzle/piece_14.png",
      "missable": false,
      "note": "Inspect the train cabin door on the deck during the Shinkansen investigation.",
      "stepId": "c4_04"
    },
    {
      "id": 15,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterName": "Chapter 4: The Shinkansen Mystery",
      "location": "Western Toilet",
      "target": "The toilet paper roll holder recessed in the left wall",
      "img": "img/puzzle/piece_15.png",
      "missable": true,
      "note": "MISSABLE & TINY TARGET! Tap the exact circled dispenser during your restroom inspection.",
      "stepId": "c4_05"
    },
    {
      "id": 16,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterName": "Chapter 4: The Shinkansen Mystery",
      "location": "Suspects' Belongings",
      "target": "Kobayashi's laptop computer in the lower-right panel",
      "img": "img/puzzle/piece_16.png",
      "missable": false,
      "note": "Inspect Kobayashi's laptop closely during the baggage evidence check.",
      "stepId": "c4_10"
    },
    {
      "id": 17,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterName": "Chapter 5: The Royal Palace Motive",
      "location": "Under King's Window",
      "target": "The grassy ground and bushes directly around Vali's body",
      "img": "img/puzzle/piece_17.png",
      "missable": false,
      "note": "Inspect the grass right below Vali's body during the crime-scene check.",
      "stepId": "c5_04"
    },
    {
      "id": 18,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterName": "Chapter 5: The Royal Palace Motive",
      "location": "Vali's Office",
      "target": "Vali's large mahogany desk on the left side",
      "img": "img/puzzle/piece_18.png",
      "missable": false,
      "note": "Inspect Vali's desk while investigating his office.",
      "stepId": "c5_05"
    },
    {
      "id": 19,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterName": "Chapter 5: The Royal Palace Motive",
      "location": "Palace Salon",
      "target": "The fireplace grate at the center-back wall",
      "img": "img/puzzle/piece_19.png",
      "missable": false,
      "note": "Small clickable spot right inside the Salon fireplace.",
      "stepId": "c5_02"
    },
    {
      "id": 20,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterName": "Chapter 5: The Royal Palace Motive",
      "location": "Guest Bedroom",
      "target": "The wooden nightstand between the two beds",
      "img": "img/puzzle/piece_20.png",
      "missable": false,
      "note": "Inspect the bedside table between the twin beds in the Guest Bedroom.",
      "stepId": "c5_07"
    },
    {
      "id": 21,
      "chapter": 6,
      "chapterId": "ch6",
      "chapterName": "Final Chapter: Rondo of the Blue Jewel",
      "location": "Observation Deck",
      "target": "The upper-left glass window overlooking Tokyo's skyline",
      "img": "img/puzzle/piece_21.png",
      "missable": true,
      "note": "MISSABLE! Use Look on the upper-left panoramic window while at the Observation Deck.",
      "stepId": "c6_07"
    },
    {
      "id": 22,
      "chapter": 6,
      "chapterId": "ch6",
      "chapterName": "Final Chapter: Rondo of the Blue Jewel",
      "location": "Event Space",
      "target": "The upper-left stage area behind the leftmost Onimaru cosplayer",
      "img": "img/puzzle/piece_22.png",
      "missable": true,
      "note": "MISSABLE! Use Look and tap the upper-left wall/lights before triggering the finale.",
      "stepId": "c6_09"
    },
    {
      "id": 23,
      "chapter": 6,
      "chapterId": "ch6",
      "chapterName": "Final Chapter: Rondo of the Blue Jewel",
      "location": "Eir Pharma Exterior",
      "target": "The bushes and entrance right below the Eir Pharma main tower",
      "img": "img/puzzle/piece_23.png",
      "missable": true,
      "note": "MISSABLE! Use Look outside Eir Pharma before heading to Tokyo Station.",
      "stepId": "c6_02"
    },
    {
      "id": 24,
      "chapter": 6,
      "chapterId": "ch6",
      "chapterName": "Final Chapter: Rondo of the Blue Jewel",
      "location": "Deck Entrance",
      "target": "The circular elevator bank straight ahead",
      "img": "img/puzzle/piece_24.png",
      "missable": false,
      "note": "Inspect the main elevator bank at Touto Sky Tower's Deck Entrance.",
      "stepId": "c6_04"
    }
  ],
  "floorplans": [
    {
      "id": 1,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterName": "Chapter 2: Locked Door at Eir Pharma",
      "title": "VIP Suite Floorplan — Mizushima's Position",
      "question": "On second check, Mizushima was at:",
      "answer": "Click green marker C (directly UNDERNEATH THE LOFT LADDER on the right side), then click OK.",
      "explanation": "Pick marker C right beneath the loft ladder on the right — proving Mizushima Hoshimi steadied the wobbly ladder for acrophobic Narutaki Tsuyoshi.",
      "img": "img/floorplan/floorplan_01.png"
    },
    {
      "id": 2,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterName": "Chapter 3: The Ander Old Castle",
      "title": "Ander Old Castle Map — Obelisk Shadow",
      "question": "Where the obelisk shadow points...",
      "answer": "Click green marker B (SOUTH 1ST-FLOOR TOWER ENTRANCE right above the Obelisk; check the N/S/E/W compass), then click OK.",
      "explanation": "Matching the storybook's sunrise riddle with the English compass rose (N/S/E/W tilted 45°) shows the Obelisk's shadow points directly to marker B.",
      "img": "img/floorplan/floorplan_02.png"
    },
    {
      "id": 3,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterName": "Chapter 3: The Ander Old Castle",
      "title": "Prison Watchtower — 3-Step Thread Anchor Trick",
      "question": "1st / 2nd / 3rd thread anchor point is... (IN EXACT ORDER)",
      "answer": "Click in EXACT ORDER: ① B (Window Sill) → ② D (Wall Sconce Lamp) → ③ E (Spiral Stairs / Iron Gate), then click OK.",
      "explanation": "Follow the numbered green arrows ① B → ② D → ③ E to prove how opening the iron gate released the thread and dropped Bjorn's body out the window.",
      "img": "img/floorplan/floorplan_03.png"
    },
    {
      "id": 4,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterName": "Chapter 5: The Royal Palace Motive",
      "title": "King's Bedroom Floorplan — Original Stool Spot",
      "question": "Where did the stool originally belong?",
      "answer": "Click green marker A (directly IN FRONT OF THE VANITY DRESSER at the top-left corner), then click OK.",
      "explanation": "The stool belongs at marker A in front of the top-left vanity set — proving someone repositioned furniture to stage the locked-room scene.",
      "img": "img/floorplan/floorplan_04.png"
    }
  ],
  "memories": {
    "eventCGs": [
      {
        "id": "ev1",
        "chapter": 1,
        "chapterId": "ch1",
        "pair": "Conan & Ran",
        "title": "Chapter 1 Event CG: Studio Heartbeat",
        "requiredCount": 2,
        "choices": [
          {
            "id": "ev1_0",
            "location": "Upper Set",
            "prompt": "Your reply?",
            "pick": "Answer seriously",
            "img": "img/deductions/aff_ev1_0.jpg"
          },
          {
            "id": "ev1_1",
            "location": "Studio Main Gate",
            "prompt": "Your reply?",
            "pick": "Having a meeting?",
            "img": "img/deductions/aff_ev1_1.jpg"
          },
          {
            "id": "ev1_2",
            "location": "Green Room",
            "prompt": "Your reply?",
            "pick": "Of course!",
            "img": "img/deductions/aff_ev1_2.jpg"
          }
        ],
        "note": "Pick at least 2 of the 3 Heart-Up choices (all 3 recommended) before the Prefab Warehouse climax to unlock this special scene.",
        "img": "img/memories/event_cg_1.png",
        "cgDesc": "Conan and Ran share an unexpected close-up blushing moment in the Prefab Warehouse while inspecting Onimaru's paint on the harness.",
        "ptsPerChoice": 26
      },
      {
        "id": "ev2",
        "chapter": 2,
        "chapterId": "ch2",
        "pair": "Conan & Ran",
        "title": "Chapter 2 Event CG: Airport Farewell",
        "requiredCount": 2,
        "choices": [
          {
            "id": "ev2_0",
            "location": "Hallway",
            "prompt": "How to answer?",
            "pick": "Ran is better",
            "img": "img/deductions/aff_ev2_0.jpg"
          },
          {
            "id": "ev2_1",
            "location": "Hallway",
            "prompt": "Thinking of whom?",
            "pick": "Kudou Shinichi",
            "img": "img/deductions/aff_ev2_1.jpg"
          }
        ],
        "note": "Both Heart-Up choices are REQUIRED in Chapter 2 to unlock the bonus Airport Farewell scene at the end of the chapter!",
        "img": "img/memories/event_cg_2.png",
        "cgDesc": "Conan uses the Voice-Changing Bowtie as Shinichi to reassure Ran before her flight to Ander.",
        "ptsPerChoice": 40
      },
      {
        "id": "ev3",
        "chapter": 3,
        "chapterId": "ch3",
        "pair": "Heiji & Kazuha",
        "title": "Chapter 3 Event CG: Ander Banquet Moment",
        "requiredCount": 2,
        "choices": [
          {
            "id": "ev3_0",
            "location": "Inside Castle",
            "prompt": "How to answer?",
            "pick": "Tease her",
            "img": "img/deductions/aff_ev3_0.jpg"
          },
          {
            "id": "ev3_1",
            "location": "Inside Castle",
            "prompt": "How to answer?",
            "pick": "Stay put!",
            "img": "img/deductions/aff_ev3_1.jpg"
          },
          {
            "id": "ev3_2",
            "location": "Party Venue",
            "prompt": "How to answer?",
            "pick": "You helped",
            "img": "img/deductions/aff_ev3_2.jpg"
          }
        ],
        "note": "Pick at least 2 of the 3 Heart-Up choices (all 3 recommended) before the Party Venue wrap-up.",
        "img": "img/memories/event_cg_3.png",
        "cgDesc": "Kazuha gets jealous seeing Heiji chatting closely with Sigyn at the dinner party and pulls him away.",
        "ptsPerChoice": 26
      },
      {
        "id": "ev4",
        "chapter": 4,
        "chapterId": "ch4",
        "pair": "Conan & Ran",
        "title": "Chapter 4 Event CG: Long-Distance Call",
        "requiredCount": 2,
        "choices": [
          {
            "id": "ev4_0",
            "location": "School Route",
            "prompt": "What's on my mind?",
            "pick": "About Ran",
            "img": "img/deductions/aff_ev4_0.jpg"
          },
          {
            "id": "ev4_1",
            "location": "Train Deck (Car 1)",
            "prompt": "Answer to Heiji?",
            "pick": "Of course I am...",
            "img": "img/deductions/aff_ev4_1.jpg"
          }
        ],
        "note": "Both Heart-Up choices are REQUIRED in Chapter 4 to unlock Ran's special call on the Shinkansen!",
        "img": "img/memories/event_cg_4.png",
        "cgDesc": "Shinichi and Ran connect across the distance during the Shinkansen investigation.",
        "ptsPerChoice": 40
      },
      {
        "id": "ev5",
        "chapter": 5,
        "chapterId": "ch5",
        "pair": "Heiji & Kazuha",
        "title": "Chapter 5 Event CG: Palace Guestroom Banter",
        "requiredCount": 2,
        "choices": [
          {
            "id": "ev5_0",
            "location": "Palace Hallway",
            "prompt": "How do you reply?",
            "pick": "...Huh?",
            "img": "img/deductions/aff_ev5_0.jpg"
          },
          {
            "id": "ev5_1",
            "location": "Guest Bedroom",
            "prompt": "How do you reply?",
            "pick": "Ignore her",
            "img": "img/deductions/aff_ev5_1.jpg"
          },
          {
            "id": "ev5_2",
            "location": "Guest Bedroom",
            "prompt": "How do you reply?",
            "pick": "Sorry, forgive me",
            "img": "img/deductions/aff_ev5_2.jpg"
          }
        ],
        "note": "Pick at least 2 of the 3 Heart-Up choices (all 3 recommended) before the evening Guest Bedroom scene.",
        "img": "img/memories/event_cg_5.png",
        "cgDesc": "Heiji and Kazuha trade stubborn banter in the Ander Royal Palace guestroom.",
        "ptsPerChoice": 26
      },
      {
        "id": "ev6",
        "chapter": 6,
        "chapterId": "ch6",
        "pair": "Conan & Ran",
        "title": "Epilogue Event CG: Blue Jewel Finale",
        "requiredCount": 2,
        "choices": [
          {
            "id": "ev6_0",
            "location": "Airport",
            "prompt": "What do you say to Ran?",
            "pick": "Apologize",
            "img": "img/deductions/aff_ev6_0.jpg"
          },
          {
            "id": "ev6_1",
            "location": "Tokyo Platform",
            "prompt": "How do you answer Ran?",
            "pick": "Gladly tell her",
            "img": "img/deductions/aff_ev6_1.jpg"
          }
        ],
        "note": "Picking BOTH 'Apologize' + 'Gladly tell her' unlocks the Normal Epilogue + Bonus/Secret Epilogue Scene (Event CG #6). Picking 'Tell her not to worry' or 'We're investigating now...' gives the Normal Epilogue ONLY (no Event CG #6).",
        "img": "img/memories/event_cg_6.png",
        "cgDesc": "Ran holds Conan's hand as they stroll down the peaceful Tokyo shopping street together.",
        "ptsPerChoice": 40
      }
    ],
    "characterGuide": {
      "summary": "All 13 Character Portraits in Extras -> Memories unlock automatically as you clear each chapter with a high Logic Point score. Simply follow this walkthrough with zero wrong deduction answers and avoid using Hints to unlock every single portrait in one playthrough!",
      "conanTiers": [
        {
          "tier": "Chapter 1 Clear",
          "how": "Finish Chapter 1 with high Logic Points (aim for zero mistakes)."
        },
        {
          "tier": "Chapter 2 Clear",
          "how": "Maintain a strong average across Chapters 1 & 2."
        },
        {
          "tier": "Chapter 4 Clear",
          "how": "Maintain a strong average across Chapters 1, 2 & 4."
        },
        {
          "tier": "Final Chapter Clear",
          "how": "Finish Final Chapter cleanly to unlock all remaining Conan-side portraits."
        }
      ],
      "heijiTiers": [
        {
          "tier": "Chapter 3 Clear",
          "how": "Finish Chapter 3 cleanly with high Logic Points."
        },
        {
          "tier": "Chapter 5 Clear",
          "how": "Finish Chapter 5 cleanly to unlock all remaining Heiji-side portraits."
        }
      ]
    },
    "formulaNote": "How Affection Works: Every chapter requires 50+ Affection points to unlock its Event CG. Chapters 1, 3, and 5 offer 3 Heart-Up choices worth +26 pts each (getting 2 of 3 = 52 pts unlocks the CG). Chapters 2, 4, and the Final Chapter only offer 2 Heart-Up choices worth +40 pts each — you MUST get BOTH right (80 pts) or the CG stays locked!"
  },
  "conanExam": [
    {
      "id": 1,
      "set": 1,
      "question": "On the way to the Twilight Mansion, what is the name of the old woman Kogorou and the others picked up?",
      "answer": "Senma Furuyo",
      "wrong": [
        "Juuma Furuyo",
        "Hyakuma Furuyo"
      ],
      "questionImg": "img/exam/q01_question.jpg",
      "answerImg": "img/exam/q01_answer.jpg"
    },
    {
      "id": 2,
      "set": 1,
      "question": "What is the common name of the Big Jewel 'Miracle of the Sea' that Kaitou Kid targeted?",
      "answer": "Blue Wonder",
      "wrong": [
        "Yellow Wonder",
        "Red Wonder"
      ],
      "questionImg": "img/exam/q02_question.jpg",
      "answerImg": "img/exam/q02_answer.jpg"
    },
    {
      "id": 3,
      "set": 1,
      "question": "What is the name of the famous painting that Kaitou Kid is said to have tried to steal?",
      "answer": "Blue Storm",
      "wrong": [
        "Pure White",
        "Golden"
      ],
      "questionImg": "img/exam/q03_question.jpg",
      "answerImg": "img/exam/q03_answer.jpg"
    },
    {
      "id": 4,
      "set": 1,
      "question": "What were Hattori Heiji and the others trying to recover by finding college student Kunimatsu-san?",
      "answer": "Good-luck charm",
      "wrong": [
        "Talisman",
        "Fortune slip"
      ],
      "questionImg": "img/exam/q04_question.jpg",
      "answerImg": "img/exam/q04_answer.jpg"
    },
    {
      "id": 5,
      "set": 1,
      "question": "What food did Ran bake after learning from her middle school senior, Uchida-san?",
      "answer": "Lemon pie",
      "wrong": [
        "Apple pie",
        "Cherry pie"
      ],
      "questionImg": "img/exam/q05_question.jpg",
      "answerImg": "img/exam/q05_answer.jpg"
    },
    {
      "id": 6,
      "set": 1,
      "question": "Who happened to be present at the scene of the first case Shinichi encountered aboard an airplane?",
      "answer": "Inspector Megure",
      "wrong": [
        "Detective Satou",
        "Inspector Nakamori"
      ],
      "questionImg": "img/exam/q06_question.jpg",
      "answerImg": "img/exam/q06_answer.jpg"
    },
    {
      "id": 7,
      "set": 1,
      "question": "Which sleeper express train did Hatamoto Natsue-san book tickets for Kogorou and the others to ride?",
      "answer": "Hokutosei",
      "wrong": [
        "Cassiopeia",
        "Nihonkai"
      ],
      "questionImg": "img/exam/q07_question.jpg",
      "answerImg": "img/exam/q07_answer.jpg"
    },
    {
      "id": 8,
      "set": 1,
      "question": "What movie did the Detective Boys go to see by making use of Foundation Day?",
      "answer": "Gomera",
      "wrong": [
        "Gimera",
        "Gemera"
      ],
      "questionImg": "img/exam/q08_question.jpg",
      "answerImg": "img/exam/q08_answer.jpg"
    },
    {
      "id": 9,
      "set": 1,
      "question": "Where did Shinichi ask Ran to meet him the day after the Teitan High School festival?",
      "answer": "Beika Center Building",
      "wrong": [
        "Haido Center Building",
        "Toriya Center Building"
      ],
      "questionImg": "img/exam/q09_question.jpg",
      "answerImg": "img/exam/q09_answer.jpg"
    },
    {
      "id": 10,
      "set": 1,
      "question": "Who is the soccer player who owns the restaurant 'K3' in Osaka?",
      "answer": "Ray Curtis",
      "wrong": [
        "Rai Curtis",
        "Rui Curtis"
      ],
      "questionImg": "img/exam/q10_question.jpg",
      "answerImg": "img/exam/q10_answer.jpg"
    },
    {
      "id": 11,
      "set": 2,
      "question": "What was inside the attache case that the fake Kogorou was carrying?",
      "answer": "Sports newspaper",
      "wrong": [
        "Children's newspaper",
        "Economic newspaper"
      ],
      "questionImg": "img/exam/q11_question.jpg",
      "answerImg": "img/exam/q11_answer.jpg"
    },
    {
      "id": 12,
      "set": 2,
      "question": "What sweets did Ran and the others make at the lodge where love comes true?",
      "answer": "Chocolate",
      "wrong": [
        "Cookies",
        "Pie"
      ],
      "questionImg": "img/exam/q12_question.jpg",
      "answerImg": "img/exam/q12_answer.jpg"
    },
    {
      "id": 13,
      "set": 2,
      "question": "Which day of the week had Mitsuhiko been skipping radio calisthenics?",
      "answer": "Sunday",
      "wrong": [
        "Friday",
        "Saturday"
      ],
      "questionImg": "img/exam/q13_question.jpg",
      "answerImg": "img/exam/q13_answer.jpg"
    },
    {
      "id": 14,
      "set": 2,
      "question": "What was the location of the bomb that Detective Matsuda pinpointed moments before his death?",
      "answer": "Beika Central Hospital",
      "wrong": [
        "Haido Central Hospital",
        "Toriya Central Hospital"
      ],
      "questionImg": "img/exam/q14_question.jpg",
      "answerImg": "img/exam/q14_answer.jpg"
    },
    {
      "id": 15,
      "set": 2,
      "question": "Who is the wolf-masked wrestler belonging to Teito Pro Wrestling?",
      "answer": "Wolface",
      "wrong": [
        "Alface",
        "Ilface"
      ],
      "questionImg": "img/exam/q15_question.jpg",
      "answerImg": "img/exam/q15_answer.jpg"
    },
    {
      "id": 16,
      "set": 2,
      "question": "Which warlord was on the keychain from the Red Horse case?",
      "answer": "Guan Yu",
      "wrong": [
        "Liu Bei",
        "Zhang Fei"
      ],
      "questionImg": "img/exam/q16_question.jpg",
      "answerImg": "img/exam/q16_answer.jpg"
    },
    {
      "id": 17,
      "set": 2,
      "question": "Who is the mascot of the amusement park Tropical Marine Land?",
      "answer": "Maririn",
      "wrong": [
        "Tororin",
        "Pikarin"
      ],
      "questionImg": "img/exam/q17_question.jpg",
      "answerImg": "img/exam/q17_answer.jpg"
    },
    {
      "id": 18,
      "set": 2,
      "question": "What did Sonoko dress up as for the off-season Halloween party?",
      "answer": "Witch",
      "wrong": [
        "Invisible Man",
        "Medusa"
      ],
      "questionImg": "img/exam/q18_question.jpg",
      "answerImg": "img/exam/q18_answer.jpg"
    },
    {
      "id": 19,
      "set": 2,
      "question": "Who took the Koshien spectators hostage and challenged Conan and the others?",
      "answer": "Demon of Koshien",
      "wrong": [
        "Monster of Koshien",
        "Animal of Koshien"
      ],
      "questionImg": "img/exam/q19_question.jpg",
      "answerImg": "img/exam/q19_answer.jpg"
    },
    {
      "id": 20,
      "set": 2,
      "question": "What was the Detective Boys' purpose for visiting Pension Tendo?",
      "answer": "Astronomical observation",
      "wrong": [
        "Fishing",
        "Insect collecting"
      ],
      "questionImg": "img/exam/q20_question.jpg",
      "answerImg": "img/exam/q20_answer.jpg"
    },
    {
      "id": 21,
      "set": 3,
      "question": "What is the unlock number for Conan's cell phone?",
      "answer": "4869",
      "wrong": [
        "4867",
        "4868"
      ],
      "questionImg": "img/exam/q21_question.jpg",
      "answerImg": "img/exam/q21_answer.jpg"
    },
    {
      "id": 22,
      "set": 3,
      "question": "What is the cooking program that Okino Youko appears on?",
      "answer": "4-Minute Cooking",
      "wrong": [
        "5-Minute Cooking",
        "6-Minute Cooking"
      ],
      "questionImg": "img/exam/q22_question.jpg",
      "answerImg": "img/exam/q22_answer.jpg"
    },
    {
      "id": 23,
      "set": 3,
      "question": "Which old banknote does Detective Satou carry as a good-luck charm?",
      "answer": "10,000-yen bill",
      "wrong": [
        "1,000-yen bill",
        "5,000-yen bill"
      ],
      "questionImg": "img/exam/q23_question.jpg",
      "answerImg": "img/exam/q23_answer.jpg"
    },
    {
      "id": 24,
      "set": 3,
      "question": "What is the name of Eri's pet cat?",
      "answer": "Goro",
      "wrong": [
        "Taro",
        "Jiro"
      ],
      "questionImg": "img/exam/q24_question.jpg",
      "answerImg": "img/exam/q24_answer.jpg"
    },
    {
      "id": 25,
      "set": 3,
      "question": "What color is the handkerchief in the TV drama 'Winter Maple' that Sonoko became absorbed in?",
      "answer": "Red",
      "wrong": [
        "Blue",
        "Yellow"
      ],
      "questionImg": "img/exam/q25_question.jpg",
      "answerImg": "img/exam/q25_answer.jpg"
    },
    {
      "id": 26,
      "set": 3,
      "question": "What coded message did first-grade Shinichi and Ran obtain at the library?",
      "answer": "Calm the anger of Haido",
      "wrong": [
        "Calm the sorrow of Haido",
        "Calm the suffering of Haido"
      ],
      "questionImg": "img/exam/q26_question.jpg",
      "answerImg": "img/exam/q26_answer.jpg"
    },
    {
      "id": 27,
      "set": 3,
      "question": "Which FBI agent became a murder suspect at the New Beika Hotel?",
      "answer": "Andre Camel",
      "wrong": [
        "James Black",
        "Akai Shuuichi"
      ],
      "questionImg": "img/exam/q27_question.jpg",
      "answerImg": "img/exam/q27_answer.jpg"
    },
    {
      "id": 28,
      "set": 3,
      "question": "Which detective appeared in the Furinkazan murder case?",
      "answer": "Yamato Kansuke",
      "wrong": [
        "Yokomizo Sango",
        "Yamamura Misao"
      ],
      "questionImg": "img/exam/q28_question.jpg",
      "answerImg": "img/exam/q28_answer.jpg"
    },
    {
      "id": 29,
      "set": 3,
      "question": "Where did Jirokichi place the 'Purple Nail'?",
      "answer": "Nishikiza 4-chome",
      "wrong": [
        "Konza 4-chome",
        "Kinza 4-chome"
      ],
      "questionImg": "img/exam/q29_question.jpg",
      "answerImg": "img/exam/q29_answer.jpg"
    },
    {
      "id": 30,
      "set": 3,
      "question": "What clue to the culprit had fallen Superintendent Morimura been pursuing?",
      "answer": "Let It Be",
      "wrong": [
        "Help!",
        "Yellow Submarine"
      ],
      "questionImg": "img/exam/q30_question.jpg",
      "answerImg": "img/exam/q30_answer.jpg"
    },
    {
      "id": 31,
      "set": 4,
      "question": "How many hairs are on the mole on Professor Agasa's bottom?",
      "answer": "1 hair",
      "wrong": [
        "2 hairs",
        "3 hairs"
      ],
      "questionImg": "img/exam/q31_question.jpg",
      "answerImg": "img/exam/q31_answer.jpg"
    },
    {
      "id": 32,
      "set": 4,
      "question": "Which class did Edogawa Conan transfer into after shrinking?",
      "answer": "1-B",
      "wrong": [
        "1-A",
        "1-C"
      ],
      "questionImg": "img/exam/q32_question.jpg",
      "answerImg": "img/exam/q32_answer.jpg"
    },
    {
      "id": 33,
      "set": 4,
      "question": "What game did Ogino Tomoya, who died of appendicitis, play?",
      "answer": "Yaiba's Big Adventure",
      "wrong": [
        "Conan's Big Adventure",
        "Kid's Big Adventure"
      ],
      "questionImg": "img/exam/q33_question.jpg",
      "answerImg": "img/exam/q33_answer.jpg"
    },
    {
      "id": 34,
      "set": 4,
      "question": "Who is the younger brother of soccer player Akagi Hideo?",
      "answer": "Akagi Mamoru",
      "wrong": [
        "Akagi Kou",
        "Akagi Ei"
      ],
      "questionImg": "img/exam/q34_question.jpg",
      "answerImg": "img/exam/q34_answer.jpg"
    },
    {
      "id": 35,
      "set": 4,
      "question": "What beverage did music teacher Matsumoto Sayuri always drink?",
      "answer": "Lemon tea",
      "wrong": [
        "Coffee",
        "Oolong tea"
      ],
      "questionImg": "img/exam/q35_question.jpg",
      "answerImg": "img/exam/q35_answer.jpg"
    },
    {
      "id": 36,
      "set": 4,
      "question": "Who is the film director who created the monster movie 'Gomera'?",
      "answer": "Mikami Daisuke",
      "wrong": [
        "Matsui Shuugou",
        "Kamei Osamu"
      ],
      "questionImg": "img/exam/q36_question.jpg",
      "answerImg": "img/exam/q36_answer.jpg"
    },
    {
      "id": 37,
      "set": 4,
      "question": "Which passenger ship did Kaitou Kid board while targeting the 'Black Star'?",
      "answer": "Queen Selizabeth",
      "wrong": [
        "Queen Titanic",
        "Queen Haido City"
      ],
      "questionImg": "img/exam/q37_question.jpg",
      "answerImg": "img/exam/q37_answer.jpg"
    },
    {
      "id": 38,
      "set": 4,
      "question": "Who was the habitual counterfeiter making counterfeit bills at Daitoma Newspaper?",
      "answer": "Silver Fox",
      "wrong": [
        "Female Fox",
        "Ezo Red Fox"
      ],
      "questionImg": "img/exam/q38_question.jpg",
      "answerImg": "img/exam/q38_answer.jpg"
    },
    {
      "id": 39,
      "set": 4,
      "question": "What handle name did Suzuki Sonoko use in the Magic Lovers' Club?",
      "answer": "Sorcerer's Apprentice",
      "wrong": [
        "Illusion",
        "Silent Ventriloquist"
      ],
      "questionImg": "img/exam/q39_question.jpg",
      "answerImg": "img/exam/q39_answer.jpg"
    },
    {
      "id": 40,
      "set": 4,
      "question": "Which division does Detective Satou Miwako belong to?",
      "answer": "Division 1, Violent Crime Unit 3",
      "wrong": [
        "Division 1, Violent Crime Unit 1",
        "Division 1, Violent Crime Unit 2"
      ],
      "questionImg": "img/exam/q40_question.jpg",
      "answerImg": "img/exam/q40_answer.jpg"
    },
    {
      "id": 41,
      "set": 5,
      "question": "What is the inn run by Kyougoku Makoto's family?",
      "answer": "Kawaraya Inn",
      "wrong": [
        "Kyougokuya Inn",
        "Beikaya Inn"
      ],
      "questionImg": "img/exam/q41_question.jpg",
      "answerImg": "img/exam/q41_answer.jpg"
    },
    {
      "id": 42,
      "set": 5,
      "question": "Which izakaya pub is frequented by the old friends of Detective Satou Miwako's father?",
      "answer": "Nanamagari",
      "wrong": [
        "Yamagari",
        "Kumagari"
      ],
      "questionImg": "img/exam/q42_question.jpg",
      "answerImg": "img/exam/q42_answer.jpg"
    },
    {
      "id": 43,
      "set": 5,
      "question": "What car did Senma Furuyo travel in on her way to the Twilight Mansion?",
      "answer": "Fiat",
      "wrong": [
        "Mercedes-Benz",
        "Alfa Romeo"
      ],
      "questionImg": "img/exam/q43_question.jpg",
      "answerImg": "img/exam/q43_answer.jpg"
    },
    {
      "id": 44,
      "set": 5,
      "question": "What words did Mouri Ran write on the teacup she made in pottery class?",
      "answer": "Big Fool Suirinosuke",
      "wrong": [
        "Genius Suirinosuke",
        "Big Idiot Suirinosuke"
      ],
      "questionImg": "img/exam/q44_question.jpg",
      "answerImg": "img/exam/q44_answer.jpg"
    },
    {
      "id": 45,
      "set": 5,
      "question": "Which apartment room did Jodie Saintemillion-sensei live in?",
      "answer": "21st Floor, Room 4",
      "wrong": [
        "21st Floor, Room 3",
        "21st Floor, Room 5"
      ],
      "questionImg": "img/exam/q45_question.jpg",
      "answerImg": "img/exam/q45_answer.jpg"
    },
    {
      "id": 46,
      "set": 5,
      "question": "Who is the pet dog always by Suzuki Jirokichi's side?",
      "answer": "Lupin",
      "wrong": [
        "Holmes",
        "Goemon"
      ],
      "questionImg": "img/exam/q46_question.jpg",
      "answerImg": "img/exam/q46_answer.jpg"
    },
    {
      "id": 47,
      "set": 5,
      "question": "What astronomy magazine is headed by chief editor Okami Heihachi, whom they met at the pension?",
      "answer": "Space Sunday",
      "wrong": [
        "Celestial Sunday",
        "Sunday Constellations"
      ],
      "questionImg": "img/exam/q47_question.jpg",
      "answerImg": "img/exam/q47_answer.jpg"
    },
    {
      "id": 48,
      "set": 5,
      "question": "What condition did Kobayashi Sumiko-sensei suffer from?",
      "answer": "Hay fever",
      "wrong": [
        "Heatstroke",
        "Chronic worry"
      ],
      "questionImg": "img/exam/q48_question.jpg",
      "answerImg": "img/exam/q48_answer.jpg"
    },
    {
      "id": 49,
      "set": 5,
      "question": "Which TV program did Kojima Genta's father compete on?",
      "answer": "Kojima-san Championship",
      "wrong": [
        "Wajima-san Championship",
        "Tajima-san Championship"
      ],
      "questionImg": "img/exam/q49_question.jpg",
      "answerImg": "img/exam/q49_answer.jpg"
    },
    {
      "id": 50,
      "set": 5,
      "question": "What was the hair color of the street attacker Mouri Ran encountered in New York?",
      "answer": "Silver hair",
      "wrong": [
        "Blond hair",
        "Black hair"
      ],
      "questionImg": "img/exam/q50_question.jpg",
      "answerImg": "img/exam/q50_answer.jpg"
    }
  ],
  "moviePuzzles": [
    "Time-Bombed Tower",
    "The 14th Target",
    "Last Century Mage",
    "Captured in Eyes",
    "Countdown Heaven",
    "Baker St. Phantom",
    "Ancient Capital",
    "Silver Sky Mage",
    "Above the Depths",
    "Detectives' Req.",
    "Jolly Roger Deep",
    "Full Score Fear",
    "The Raven Chaser",
    "The Lost Ship",
    "Quarter of Silence"
  ],
  "prologueVideo": {
    "title": "Prologue & Opening Cutscene Theater",
    "durationSec": 36,
    "scenes": [
      {
        "img": "img/prologue/scene_01_tv.jpg",
        "start": 0,
        "end": 7,
        "fx": "zoom-in",
        "speaker": "Yurie (TV Broadcast)",
        "caption": "\"Stop it, Onimaru!! If I did that, I'd be just like them—just a villain!\""
      },
      {
        "img": "img/prologue/scene_02_ride.jpg",
        "start": 7,
        "end": 13,
        "fx": "pan-up",
        "speaker": "Opening Narration",
        "caption": "And then, one night, Android Onimaru stepped right out of the television screen into reality..."
      },
      {
        "img": "img/prologue/scene_03_street.jpg",
        "start": 13,
        "end": 19,
        "fx": "pan-right",
        "speaker": "Late-Night Tokyo",
        "caption": "\"That was NOT the deal!!\" — A shadowy encounter erupts along an empty city street."
      },
      {
        "img": "img/prologue/scene_04_cloak.jpg",
        "start": 19,
        "end": 24,
        "fx": "zoom-out",
        "speaker": "Eyewitness",
        "caption": "\"Wait... what's left on the pavement? Was that really Android Onimaru?!\""
      },
      {
        "img": "img/prologue/scene_05_chase.jpg",
        "start": 24,
        "end": 31,
        "fx": "siren",
        "speaker": "Tokyo Police Patrol",
        "caption": "\"Hey, biker! Didn't you hear me say stop?! Suspect fleeing at high speed!\""
      },
      {
        "img": "img/prologue/scene_06_title.jpg",
        "start": 31,
        "end": 36,
        "fx": "zoom-in",
        "speaker": "Detective Conan: Rondo of the Blue Jewel",
        "caption": "Across Japan and the Kingdom of Ander, the mystery of Android Onimaru was only the beginning..."
      }
    ]
  },
  "moviePosterData": [
    {
      "id": 0,
      "title": "Time-Bombed Tower",
      "img": "img/posters/poster_01.jpg"
    },
    {
      "id": 1,
      "title": "The 14th Target",
      "img": "img/posters/poster_02.jpg"
    },
    {
      "id": 2,
      "title": "Last Century Mage",
      "img": "img/posters/poster_03.jpg"
    },
    {
      "id": 3,
      "title": "Captured in Eyes",
      "img": "img/posters/poster_04.jpg"
    },
    {
      "id": 4,
      "title": "Countdown Heaven",
      "img": "img/posters/poster_05.jpg"
    },
    {
      "id": 5,
      "title": "Baker St. Phantom",
      "img": "img/posters/poster_06.jpg"
    },
    {
      "id": 6,
      "title": "Ancient Capital",
      "img": "img/posters/poster_07.jpg"
    },
    {
      "id": 7,
      "title": "Silver Sky Mage",
      "img": "img/posters/poster_08.jpg"
    },
    {
      "id": 8,
      "title": "Above the Depths",
      "img": "img/posters/poster_09.jpg"
    },
    {
      "id": 9,
      "title": "Detectives' Req.",
      "img": "img/posters/poster_10.jpg"
    },
    {
      "id": 10,
      "title": "Jolly Roger Deep",
      "img": "img/posters/poster_11.jpg"
    },
    {
      "id": 11,
      "title": "Full Score Fear",
      "img": "img/posters/poster_12.jpg"
    },
    {
      "id": 12,
      "title": "The Raven Chaser",
      "img": "img/posters/poster_13.jpg"
    },
    {
      "id": 13,
      "title": "The Lost Ship",
      "img": "img/posters/poster_14.jpg"
    },
    {
      "id": 14,
      "title": "Quarter of Silence",
      "img": "img/posters/poster_15.jpg"
    }
  ],
  "miniGamesShowcase": [
    {
      "id": "mg_skateboard",
      "title": "Turbo Skateboard Chase (Story Mode — 2× Missable Keywords!)",
      "badge": "STORY MODE (CH. 1 & FINAL CH.)",
      "badgeCls": "badge-KEYWORD",
      "img": "img/minigames/mg_skateboard.jpg",
      "desc": "The ONLY action mini-game triggered inside Story Mode (twice): clearing Chapter 1 Chase #1 unlocks missable Keyword #38 (Solar Skateboard), and clearing Final Chapter Chase #2 unlocks missable Keyword #26 (Skateboard Master). Always save before tapping Board (Turbo-Engine Skateboard)!"
    },
    {
      "id": "mg_soccer",
      "title": "Super-Kick Soccer (Extras → Mini-Games)",
      "badge": "EXTRAS ONLY (NO KEYWORD)",
      "badgeCls": "badge-TALK",
      "img": "img/minigames/mg_soccer.jpg",
      "desc": "Free-play high-score soccer challenge in Extras → Mini-Games. Aim kicks into 100 / 200 / 300-pt goals and spin the Power-Enhancing Shoes dial for Time Bonus Power Shots. Does NOT unlock any Story Keywords."
    },
    {
      "id": "mg_puzzle",
      "title": "Movie Poster Jigsaw Puzzles (Extras → Puzzle)",
      "badge": "15 POSTERS • 24 PIECES",
      "badgeCls": "badge-CHOICE",
      "img": "img/minigames/mg_puzzle.jpg",
      "desc": "Assemble all 15 classic Detective Conan theatrical movie posters using the 24 Puzzle Pieces found across Chapters 1–6."
    }
  ],
  "npcCharacters": [
    {
      "id": "npc_yurie",
      "title": "Yurie (TV Heroine)",
      "img": "img/npcs/npc_yurie.png",
      "desc": "Heroine of the tokusatsu TV series 'Android Onimaru' (played by actress Kaedeno Momiji). Appears in the Prologue opening TV broadcast pleading with Onimaru not to cross the line into murder.",
      "chapters": [
        "ch0"
      ],
      "isNpc": true
    },
    {
      "id": "npc_older_man",
      "title": "Middle-Aged Man",
      "img": "img/npcs/npc_older_man.png",
      "desc": "Panicked fleeing man in a brown suit and glasses cornered in the dark alley during the Prologue nighttime chase, desperately mentioning 'Seizou-sensei' before encountering Onimaru.",
      "chapters": [
        "ch0"
      ],
      "isNpc": true
    },
    {
      "id": "npc_police_jp",
      "title": "Police Officer (MPD)",
      "img": "img/npcs/npc_police_jp.png",
      "desc": "Tokyo Metropolitan Police officer (including Traffic Unit 417) who pursues Onimaru during the Prologue chase and assists at crime scenes in Chapters 1, 2, and 4.",
      "chapters": [
        "ch0",
        "ch1",
        "ch2",
        "ch4"
      ],
      "isNpc": true
    },
    {
      "id": "npc_director",
      "title": "Film Director",
      "img": "img/npcs/npc_director.png",
      "desc": "Director of the tokusatsu hero series 'Android Onimaru'. Oversees filming on the TV studio set during Chapter 1.",
      "chapters": [
        "ch1"
      ],
      "isNpc": true
    },
    {
      "id": "npc_staff",
      "title": "Studio Staff",
      "img": "img/npcs/npc_staff.png",
      "desc": "Production crew member of 'Android Onimaru' interviewed across the TV studio in Chapter 1, providing key details on the crash mat, stunt plan, and Producer Shibata Daisuke.",
      "chapters": [
        "ch1"
      ],
      "isNpc": true
    },
    {
      "id": "npc_sec_guard",
      "title": "Security Guard",
      "img": "img/npcs/npc_sec_guard.png",
      "desc": "Security guard stationed at the TV studio's Guard Booth in Chapter 1. His visitor logbook confirms the exact arrival order of Producer Shibata Daisuke and Katsuragi Touma.",
      "chapters": [
        "ch1"
      ],
      "isNpc": true
    },
    {
      "id": "npc_genta",
      "title": "Kojima Genta",
      "img": "img/npcs/npc_genta.png",
      "desc": "Self-proclaimed leader of the Detective Boys and Edogawa Conan's classmate at Teitan Elementary. A huge fan of 'Android Onimaru' and 'Kamen Yaiba'.",
      "chapters": [
        "ch1",
        "ch4",
        "ch6",
        "ch7"
      ],
      "isNpc": true
    },
    {
      "id": "npc_mitsuhiko",
      "title": "Tsuburaya Mitsuhiko",
      "img": "img/npcs/npc_mitsuhiko.png",
      "desc": "Studious and analytical member of the Detective Boys at Teitan Elementary. Frequently supports Edogawa Conan's deductions with sharp observations.",
      "chapters": [
        "ch1",
        "ch4",
        "ch6",
        "ch7"
      ],
      "isNpc": true
    },
    {
      "id": "npc_ayumi",
      "title": "Yoshida Ayumi",
      "img": "img/npcs/npc_ayumi.png",
      "desc": "Cheerful and kind-hearted member of the Detective Boys at Teitan Elementary. Joins Edogawa Conan and friends on their studio tour and Shinkansen trip.",
      "chapters": [
        "ch1",
        "ch4",
        "ch6",
        "ch7"
      ],
      "isNpc": true
    },
    {
      "id": "npc_noble",
      "title": "Ander Noble",
      "img": "img/npcs/npc_noble.png",
      "desc": "Aristocrat of the Kingdom of Ander seen at the Old Castle gathering in Chapter 3 during the commotion surrounding the jailbreak and Lord Bjorn's murder.",
      "chapters": [
        "ch3"
      ],
      "isNpc": true
    },
    {
      "id": "npc_noblewoman",
      "title": "Ander Noblewoman",
      "img": "img/npcs/npc_noblewoman.png",
      "desc": "Noblewoman attending the Old Castle gathering in Chapter 3 who reacts to the sudden alarm over Henrik's jailbreak.",
      "chapters": [
        "ch3"
      ],
      "isNpc": true
    },
    {
      "id": "npc_guard_ander",
      "title": "Castle / Palace Guard",
      "img": "img/npcs/npc_guard_ander.png",
      "desc": "Guard stationed at the Ander Old Castle (Chapter 3) and the Ander Royal Palace (Chapter 5), monitoring perimeter access and guest movement.",
      "chapters": [
        "ch3",
        "ch5"
      ],
      "isNpc": true
    },
    {
      "id": "npc_police_ander",
      "title": "Ander Police Officer",
      "img": "img/npcs/npc_police_ander.png",
      "desc": "Police officer of the Kingdom of Ander serving under Police Chief Vali during the Chapter 3 Old Castle and Chapter 5 Royal Palace investigations.",
      "chapters": [
        "ch3",
        "ch5"
      ],
      "isNpc": true
    },
    {
      "id": "npc_young_man",
      "title": "Young Man",
      "img": "img/npcs/npc_young_man.png",
      "desc": "Shinkansen passenger questioned aboard the train during the Chapter 4 murder investigation.",
      "chapters": [
        "ch4"
      ],
      "isNpc": true
    },
    {
      "id": "npc_office_worker",
      "title": "Office Worker",
      "img": "img/npcs/npc_office_worker.png",
      "desc": "Shinkansen commuter in a grey suit interviewed aboard the train during the Chapter 4 murder investigation.",
      "chapters": [
        "ch4"
      ],
      "isNpc": true
    },
    {
      "id": "npc_older_woman",
      "title": "Older Woman",
      "img": "img/npcs/npc_older_woman.png",
      "desc": "Female passenger in a cream blazer spotted in the Shinkansen car during the Chapter 4 murder investigation.",
      "chapters": [
        "ch4"
      ],
      "isNpc": true
    },
    {
      "id": "npc_maid",
      "title": "Palace Maid",
      "img": "img/npcs/npc_maid.png",
      "desc": "Attendant serving at the Ander Royal Palace in Chapter 5, providing testimony about guest rooms, bedding, and palace routines.",
      "chapters": [
        "ch5"
      ],
      "isNpc": true
    }
  ],
  "extraChapterProfiles": {
    "ch0": [
      "k2_05"
    ],
    "ch1": [
      "k2_05"
    ],
    "ch2": [
      "k1_04"
    ],
    "ch3": [
      "k2_05",
      "k5_11"
    ],
    "ch4": [
      "k2_40",
      "k2_05",
      "k1_21",
      "k1_22",
      "k6_15"
    ],
    "ch5": [],
    "ch6": [
      "k2_16",
      "k2_17",
      "k2_26",
      "k2_09",
      "k2_05",
      "k1_16",
      "k1_22"
    ],
    "ch7": [
      "k1_01",
      "k1_02",
      "k1_03",
      "k1_06",
      "k2_40",
      "k2_41",
      "k6_15"
    ]
  },
  "backgrounds": [
    {
      "id": "bg_000",
      "bgId": 0,
      "name": "Mouri Agency",
      "subtitle": "Mouri Detective Agency — Main Office",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1",
        "ch2",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_000.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_002",
      "bgId": 2,
      "name": "Mouri Agency",
      "subtitle": "Mouri Detective Agency — Morning / Epilogue View",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1",
        "ch7"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Epilogue"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_002.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_003",
      "bgId": 3,
      "name": "Agasa's House",
      "subtitle": "Prof. Agasa's Residence & Workshop",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1",
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_003.jpg",
      "originType": "reused",
      "originBadge": "Reused Asset",
      "originSource": "Reused from Conan & Kindaichi (2009) • JIK bg[0]",
      "originNote": "Actively reused 2009 artwork — Agasa's House backdrop is pixel-identical to JIK bg[0] from the 2009 crossover."
    },
    {
      "id": "bg_005",
      "bgId": 5,
      "name": "Street",
      "subtitle": "Beika Town Street — Prologue & Opening",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch0",
        "ch1"
      ],
      "chapterLabels": [
        "Prologue",
        "Chapter 1"
      ],
      "primaryChapter": "ch0",
      "img": "img/backgrounds/bg_005.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_006",
      "bgId": 6,
      "name": "Studio Main Gate",
      "subtitle": "Kamen Yaiba Film Studio — Main Entrance",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_006.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_007",
      "bgId": 7,
      "name": "Studio Main Gate",
      "subtitle": "Kamen Yaiba Film Studio — Afternoon Gate",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_007.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_008",
      "bgId": 8,
      "name": "Studio Side Gate",
      "subtitle": "Kamen Yaiba Film Studio — Side Entrance",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_008.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_009",
      "bgId": 9,
      "name": "Guard Booth",
      "subtitle": "Film Studio Security Guard Booth",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_009.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_010",
      "bgId": 10,
      "name": "Near Green Room",
      "subtitle": "Film Studio — Area Outside the Green Room",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_010.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_011",
      "bgId": 11,
      "name": "Green Room",
      "subtitle": "Film Studio — Cast & Actors' Green Room",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_011.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_012",
      "bgId": 12,
      "name": "Hallway",
      "subtitle": "Film Studio — Interior Corridor",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_012.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_013",
      "bgId": 13,
      "name": "Prefab Warehouse",
      "subtitle": "Film Studio — Prop & Costume Warehouse",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_013.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_014",
      "bgId": 14,
      "name": "Set Overview",
      "subtitle": "Film Studio — Main Kamen Yaiba Filming Set",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_014.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_015",
      "bgId": 15,
      "name": "Upper Set",
      "subtitle": "Film Studio — Upper Catwalk & Lighting Rig",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_015.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_016",
      "bgId": 16,
      "name": "Backstage",
      "subtitle": "Film Studio — Backstage Crime Scene",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_016.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_017",
      "bgId": 17,
      "name": "Backstage",
      "subtitle": "Film Studio — Backstage Investigation View",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_017.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_018",
      "bgId": 18,
      "name": "Staff Lounge",
      "subtitle": "Film Studio — Crew & Stunt Staff Waiting Area",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_018.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_019",
      "bgId": 19,
      "name": "Eir Pharma",
      "subtitle": "Eir Pharmaceuticals — Building Exterior",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 2",
        "Final Chapter"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_019.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_020",
      "bgId": 20,
      "name": "Reception",
      "subtitle": "Eir Pharmaceuticals — Main Reception Lobby",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_020.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_021",
      "bgId": 21,
      "name": "Hallway",
      "subtitle": "Eir Pharmaceuticals — Executive Corridor",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_021.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_022",
      "bgId": 22,
      "name": "Break Room",
      "subtitle": "Eir Pharmaceuticals — Employee Break Room",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_022.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_023",
      "bgId": 23,
      "name": "VIP Suite",
      "subtitle": "Eir Pharmaceuticals — Director's VIP Suite",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_023.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_024",
      "bgId": 24,
      "name": "VIP Suite",
      "subtitle": "Eir Pharmaceuticals — VIP Suite (Lights Out)",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_024.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_025",
      "bgId": 25,
      "name": "VIP Kitchenette",
      "subtitle": "Eir Pharmaceuticals — VIP Suite Kitchenette",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_025.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_026",
      "bgId": 26,
      "name": "Pantry",
      "subtitle": "Eir Pharmaceuticals — Staff Pantry",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_026.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_027",
      "bgId": 27,
      "name": "Outside VIP Room",
      "subtitle": "Eir Pharmaceuticals — Hall Outside the VIP Suite",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_027.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_028",
      "bgId": 28,
      "name": "Security Room",
      "subtitle": "Eir Pharmaceuticals — CCTV & Access Control Room",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_028.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_029",
      "bgId": 29,
      "name": "Greenhouse",
      "subtitle": "Eir Pharmaceuticals — Rooftop Botanical Greenhouse",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_029.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_030",
      "bgId": 30,
      "name": "Rooftop",
      "subtitle": "Eir Pharmaceuticals — Building Rooftop",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_030.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_031",
      "bgId": 31,
      "name": "Airport",
      "subtitle": "International Airport Terminal",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 2",
        "Final Chapter"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_031.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_032",
      "bgId": 32,
      "name": "Ander Town",
      "subtitle": "Kingdom of Ander — Historic Town Square",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_032.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_033",
      "bgId": 33,
      "name": "Bjorn's Mansion",
      "subtitle": "Kingdom of Ander — Bjorn's Estate Exterior",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_033.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_034",
      "bgId": 34,
      "name": "Bjorn's Room",
      "subtitle": "Kingdom of Ander — Study Inside Bjorn's Mansion",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_034.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_035",
      "bgId": 35,
      "name": "Party Venue",
      "subtitle": "Ander Old Castle — Grand Banquet Hall",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_035.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_036",
      "bgId": 36,
      "name": "Old Castle",
      "subtitle": "Kingdom of Ander — Ancient Castle Exterior",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_036.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_037",
      "bgId": 37,
      "name": "Old Castle",
      "subtitle": "Kingdom of Ander — Old Castle at Dusk",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_037.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_038",
      "bgId": 38,
      "name": "Inside Castle",
      "subtitle": "Ander Old Castle — Stone Interior Corridor",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_038.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_039",
      "bgId": 39,
      "name": "Obelisk",
      "subtitle": "Ander Old Castle — Monument Obelisk Courtyard",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_039.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_040",
      "bgId": 40,
      "name": "Old Castle",
      "subtitle": "Kingdom of Ander — Wide Castle Grounds",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_040.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_041",
      "bgId": 41,
      "name": "Castle Front",
      "subtitle": "Ander Old Castle — Watchtower & Front Gate",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_041.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_042",
      "bgId": 42,
      "name": "Inside Castle",
      "subtitle": "Ander Old Castle — Shadowed Lower Passage",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_042.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_043",
      "bgId": 43,
      "name": "Castle Tunnel",
      "subtitle": "Ander Old Castle — Underground Secret Tunnel",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_043.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_044",
      "bgId": 44,
      "name": "School Route",
      "subtitle": "Beika — Detective Boys' Route to School",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1",
        "ch4",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 4",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_044.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_045",
      "bgId": 45,
      "name": "Cafe",
      "subtitle": "Beika — Neighborhood Cafe",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_045.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_046",
      "bgId": 46,
      "name": "Train Cabin",
      "subtitle": "Shinkansen Bullet Train — Passenger Car",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_046.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_047",
      "bgId": 47,
      "name": "Train Deck",
      "subtitle": "Shinkansen Bullet Train — Car Connector Deck",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_047.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_048",
      "bgId": 48,
      "name": "Western Toilet",
      "subtitle": "Shinkansen Bullet Train — Western-Style Restroom",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_048.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_049",
      "bgId": 49,
      "name": "Japanese Toilet",
      "subtitle": "Shinkansen Bullet Train — Japanese-Style Restroom",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_049.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_050",
      "bgId": 50,
      "name": "Tokyo Platform",
      "subtitle": "Tokyo Station — Shinkansen Departure Platform",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch4",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 4",
        "Final Chapter"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_050.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_051",
      "bgId": 51,
      "name": "Shin-Yoko Stn.",
      "subtitle": "Shin-Yokohama Station — Shinkansen Platform",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch4",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 4",
        "Final Chapter"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_051.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_052",
      "bgId": 52,
      "name": "Palace Entrance",
      "subtitle": "Ander Royal Palace — Grand Front Entrance",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_052.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_053",
      "bgId": 53,
      "name": "Hallway",
      "subtitle": "Ander Royal Palace — Main Corridor",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_053.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_054",
      "bgId": 54,
      "name": "Hallway",
      "subtitle": "Ander Royal Palace — Corridor at Night",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_054.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_055",
      "bgId": 55,
      "name": "Salon",
      "subtitle": "Ander Royal Palace — Royal Drawing Salon",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_055.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_056",
      "bgId": 56,
      "name": "Salon",
      "subtitle": "Ander Royal Palace — Salon in the Evening",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_056.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_057",
      "bgId": 57,
      "name": "Dining Hall",
      "subtitle": "Ander Royal Palace — Royal Banquet Dining Hall",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_057.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_058",
      "bgId": 58,
      "name": "Dining Hall",
      "subtitle": "Ander Royal Palace — Dining Hall in the Evening",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_058.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_059",
      "bgId": 59,
      "name": "Guest Bedroom",
      "subtitle": "Ander Royal Palace — Heiji & Kazuha's Guest Room",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_059.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_060",
      "bgId": 60,
      "name": "Guest Bedroom",
      "subtitle": "Ander Royal Palace — Guest Room at Night",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_060.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_061",
      "bgId": 61,
      "name": "King's Bedroom",
      "subtitle": "Ander Royal Palace — King's Royal Chamber",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_061.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_062",
      "bgId": 62,
      "name": "Under King Window",
      "subtitle": "Ander Royal Palace — Grounds Below King's Window",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_062.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_063",
      "bgId": 63,
      "name": "Courtyard",
      "subtitle": "Ander Royal Palace — Inner Palace Courtyard",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_063.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_064",
      "bgId": 64,
      "name": "Vali's Office",
      "subtitle": "Ander Royal Palace — Chamberlain Vali's Study",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_064.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_065",
      "bgId": 65,
      "name": "Prince's Office",
      "subtitle": "Ander Royal Palace — Prince Preben's Office",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_065.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_066",
      "bgId": 66,
      "name": "Outside King Room",
      "subtitle": "Ander Royal Palace — Hall Outside King's Chamber",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_066.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_067",
      "bgId": 67,
      "name": "King's Bedroom",
      "subtitle": "Ander Royal Palace — King's Chamber Investigation",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_067.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_068",
      "bgId": 68,
      "name": "Under King Window",
      "subtitle": "Ander Royal Palace — Grounds Below Window (Later)",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_068.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_069",
      "bgId": 69,
      "name": "Touto Sky Tower",
      "subtitle": "Tokyo — Touto Sky Tower Exterior",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_069.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_070",
      "bgId": 70,
      "name": "Deck Entrance",
      "subtitle": "Touto Sky Tower — Observation Deck Entrance",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_070.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_071",
      "bgId": 71,
      "name": "Tower Base",
      "subtitle": "Touto Sky Tower — Plaza & Base Surroundings",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_071.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_072",
      "bgId": 72,
      "name": "Observation Deck",
      "subtitle": "Touto Sky Tower — Main Observation Deck",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_072.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_073",
      "bgId": 73,
      "name": "Observation Deck",
      "subtitle": "Touto Sky Tower — Observation Deck Climax",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_073.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_074",
      "bgId": 74,
      "name": "Elevator Hall",
      "subtitle": "Touto Sky Tower — High-Speed Elevator Hall",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_074.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_075",
      "bgId": 75,
      "name": "Special Deck",
      "subtitle": "Touto Sky Tower — Upper Special Deck",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_075.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_076",
      "bgId": 76,
      "name": "Special Deck",
      "subtitle": "Touto Sky Tower — Special Deck Showdown",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_076.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_077",
      "bgId": 77,
      "name": "Deck Pillar",
      "subtitle": "Touto Sky Tower — Pillar Leading to Special Deck",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_077.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_078",
      "bgId": 78,
      "name": "Avenue",
      "subtitle": "Tokyo — City Avenue Near Touto Sky Tower",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_078.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_079",
      "bgId": 79,
      "name": "Old Warehouse",
      "subtitle": "Tokyo — Abandoned Waterfront Warehouse",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_079.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Confirmed 100% Original to Rondo of the Blue Jewel (2011) — actively loaded 4 times in Final Chapter climax script scrpt/e6_008_00.zzz (70 1E 00 4F) and absent from the 2009 Conan & Kindaichi ROM."
    },
    {
      "id": "bg_080",
      "bgId": 80,
      "name": "Event Space",
      "subtitle": "Touto Sky Tower — Kamen Yaiba Event Stage",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_080.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_081",
      "bgId": 81,
      "name": "Event Space",
      "subtitle": "Touto Sky Tower — Event Space (Dimmed Lights)",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_081.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_083",
      "bgId": 83,
      "name": "Street",
      "subtitle": "Beika Town Street — Onimaru Escape Route",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch0",
        "ch1"
      ],
      "chapterLabels": [
        "Prologue",
        "Chapter 1"
      ],
      "primaryChapter": "ch0",
      "img": "img/backgrounds/bg_083.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_084",
      "bgId": 84,
      "name": "Eir Entrance",
      "subtitle": "Eir Pharmaceuticals — Front Lobby Entrance",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_084.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_085",
      "bgId": 85,
      "name": "Prison Guard Rm.",
      "subtitle": "Ander Old Castle — Dungeon Watch Room",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_085.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_086",
      "bgId": 86,
      "name": "Guard Rm. Stairs",
      "subtitle": "Ander Old Castle — Stairs to the Watch Room",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_086.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_088",
      "bgId": 88,
      "name": "Avenue",
      "subtitle": "Beika — Main Avenue (Skateboard Chase)",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch1",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_088.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_089",
      "bgId": 89,
      "name": "Inside Castle",
      "subtitle": "Ander Old Castle — Upper Castle Passage",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_089.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_090",
      "bgId": 90,
      "name": "Dungeon",
      "subtitle": "Ander Old Castle — Underground Dungeon Cells",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_090.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_091",
      "bgId": 91,
      "name": "Secret Tunnel",
      "subtitle": "Ander Old Castle — Hidden Underground Passage",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_091.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_092",
      "bgId": 92,
      "name": "Party Venue",
      "subtitle": "Ander Old Castle — Banquet Hall (Crowded View)",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_092.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_093",
      "bgId": 93,
      "name": "Party Venue",
      "subtitle": "Ander Old Castle — Banquet Hall (Evening Showdown)",
      "category": "Location",
      "sortTier": 0,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_093.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_200",
      "bgId": 200,
      "name": "The Professor's Tragedy",
      "subtitle": "Prologue — Opening Anime Scene",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch0"
      ],
      "chapterLabels": [
        "Prologue"
      ],
      "primaryChapter": "ch0",
      "img": "img/backgrounds/bg_200.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_201",
      "bgId": 201,
      "name": "Onimaru's Vow of Vengeance",
      "subtitle": "Prologue — Opening Anime Scene",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch0"
      ],
      "chapterLabels": [
        "Prologue"
      ],
      "primaryChapter": "ch0",
      "img": "img/backgrounds/bg_201.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_202",
      "bgId": 202,
      "name": "To Be Continued",
      "subtitle": "Episode Transition Card",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_202.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_203",
      "bgId": 203,
      "name": "Onimaru Descends Into Reality",
      "subtitle": "Prologue — Opening Transition",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch0"
      ],
      "chapterLabels": [
        "Prologue"
      ],
      "primaryChapter": "ch0",
      "img": "img/backgrounds/bg_203.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_204",
      "bgId": 204,
      "name": "Opening the Mysterious Bag on the Street",
      "subtitle": "Chapter 1 — Street Incident",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_204.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_205",
      "bgId": 205,
      "name": "Group Photo on the Film Set",
      "subtitle": "Chapter 1 — Kamen Yaiba Studio",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_205.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_206",
      "bgId": 206,
      "name": "Close-Up Suit Evidence Inspection",
      "subtitle": "Chapter 1 — Crucial Forensic Clue",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_206.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_207",
      "bgId": 207,
      "name": "Ran Spots Onimaru's Paint Mark",
      "subtitle": "Chapter 1 — Event CG #1",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_207.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_208",
      "bgId": 208,
      "name": "Rope Loop Setup Diagram",
      "subtitle": "Chapter 1 — Deduction Trick Illustration",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_208.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_209",
      "bgId": 209,
      "name": "Hidden Harness Mechanism",
      "subtitle": "Chapter 1 — Deduction Trick Illustration",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_209.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_210",
      "bgId": 210,
      "name": "Onimaru Appears on the Set!",
      "subtitle": "Chapter 1 — Showdown Intrusion",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_210.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_211",
      "bgId": 211,
      "name": "Onimaru Leaps Across the Rooftops",
      "subtitle": "Chapter 1 — Pre-Chase Cutscene",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_211.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_212",
      "bgId": 212,
      "name": "Discovering Katsuragi Collapsed Backstage",
      "subtitle": "Chapter 1 — Crime Discovery",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_212.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_213",
      "bgId": 213,
      "name": "Mysterious Observer at the Station",
      "subtitle": "Chapter 4 — Shinkansen Departure",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_213.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_214",
      "bgId": 214,
      "name": "Murder in the Shinkansen Restroom",
      "subtitle": "Chapter 4 — Crime Scene Discovery",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_214.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_215",
      "bgId": 215,
      "name": "Suspects' Belongings Inspection",
      "subtitle": "Chapter 4 — Evidence Table",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_215.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_216",
      "bgId": 216,
      "name": "Shinichi's Phone Call With Ran",
      "subtitle": "Chapter 4 — Event CG #4",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_216.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_217",
      "bgId": 217,
      "name": "Conan Intercepts the Culprit",
      "subtitle": "Chapter 4 — Shinkansen Climax",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_217.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_218",
      "bgId": 218,
      "name": "Power-Enhancing Kick Takedown!",
      "subtitle": "Chapter 4 — Arrest Cutscene",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_218.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_219",
      "bgId": 219,
      "name": "Clue Spotted on the Platform",
      "subtitle": "Chapter 4 — Platform Flashback",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_219.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_220",
      "bgId": 220,
      "name": "Director Kanbara Found in the VIP Suite",
      "subtitle": "Chapter 2 — Crime Scene Discovery",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_220.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_221",
      "bgId": 221,
      "name": "Kaitou Kid Arrives on the Rooftop!",
      "subtitle": "Chapter 2 — Moonlight Entrance",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_221.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_222",
      "bgId": 222,
      "name": "Kaitou Kid Examines the Blue Dahlia",
      "subtitle": "Chapter 2 — Moonlight Jewel Check",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_222.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_223",
      "bgId": 223,
      "name": "Rooftop Clash Against Onimaru",
      "subtitle": "Chapter 2 — Action Cutscene",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_223.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_224",
      "bgId": 224,
      "name": "Two Onimarus Face to Face?!",
      "subtitle": "Chapter 2 — Rooftop Twist",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_224.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_225",
      "bgId": 225,
      "name": "Onimaru Found Tied Up on the Rooftop",
      "subtitle": "Chapter 2 — Rooftop Aftermath",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_225.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_226",
      "bgId": 226,
      "name": "The Mysterious Woman Behind Onimaru's Mask",
      "subtitle": "Chapter 2 — Rooftop Unmasking",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_226.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_227",
      "bgId": 227,
      "name": "Shinichi's Promise to Ran",
      "subtitle": "Chapter 2 — Event CG #2",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_227.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_228",
      "bgId": 228,
      "name": "The Ander Old Castle Storybook",
      "subtitle": "Chapter 3 — Origin of Onimaru",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_228.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_229",
      "bgId": 229,
      "name": "Shocking Sight at the Watchtower",
      "subtitle": "Chapter 3 — Crime Scene Discovery",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_229.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_230",
      "bgId": 230,
      "name": "Encrypted Cipher Message",
      "subtitle": "Chapter 3 — Coded Evidence",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch3",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 3",
        "Chapter 5"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_230.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_231",
      "bgId": 231,
      "name": "Watchtower Body Inspection",
      "subtitle": "Chapter 3 — Close-Up Crime Scene",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_231.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_232",
      "bgId": 232,
      "name": "Kazuha Drags Heiji Away From Sigyn",
      "subtitle": "Chapter 3 — Event CG #3",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_232.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_233",
      "bgId": 233,
      "name": "News Flash: Freya Released Under Diplomatic Immunity",
      "subtitle": "Chapter 3 — Ending Revelation",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch3",
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 3",
        "Chapter 4"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_233.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_234",
      "bgId": 234,
      "name": "Catching a Suspicious Figure in the Palace",
      "subtitle": "Chapter 5 — Royal Palace Investigation",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_234.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_235",
      "bgId": 235,
      "name": "Kazuha Urges Heiji On",
      "subtitle": "Chapter 5 — Event CG #5",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_235.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_236",
      "bgId": 236,
      "name": "Sudden Attack During the Palace Showdown",
      "subtitle": "Chapter 5 — Climax Confrontation",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_236.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_237",
      "bgId": 237,
      "name": "Kazuha Cheers Heiji On",
      "subtitle": "Chapter 5 — Showdown Support",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_237.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_238",
      "bgId": 238,
      "name": "Heiji Corners the Culprit",
      "subtitle": "Chapter 5 — Arrest Cutscene",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_238.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_239",
      "bgId": 239,
      "name": "Reconstructing the Window Trick",
      "subtitle": "Chapter 5 — Deduction Illustration",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_239.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_240",
      "bgId": 240,
      "name": "The Guri Village Explosion Tragedy",
      "subtitle": "Chapter 5 — Past Motive Flashback",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_240.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_241",
      "bgId": 241,
      "name": "Police Pursuit of Onimaru's Motorcycle",
      "subtitle": "Chapter 1 — Opening Chase",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_241.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_242",
      "bgId": 242,
      "name": "Pursuing Councilman Yagisawa at the Tower",
      "subtitle": "Final Chapter — Tower Climax",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_242.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_243",
      "bgId": 243,
      "name": "Yagisawa's Desperate Plea to Protect Hideki",
      "subtitle": "Final Chapter — Special Deck",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_243.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_244",
      "bgId": 244,
      "name": "Kaitou Kid Rescues Conan at the Tower",
      "subtitle": "Final Chapter — Phantom Thief Assist",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_244.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_245",
      "bgId": 245,
      "name": "The Tragic Past — Leon's Illness",
      "subtitle": "Final Chapter — Culprit Confession",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_245.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_246",
      "bgId": 246,
      "name": "Kamen Yaiba Joins the Final Battle!",
      "subtitle": "Final Chapter — Heroic Rescue",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_246.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_247",
      "bgId": 247,
      "name": "Hideki Taken Hostage at the Event Space",
      "subtitle": "Final Chapter — Event Stage Climax",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_247.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_248",
      "bgId": 248,
      "name": "Hideki Cheers Onimaru On!",
      "subtitle": "Final Chapter — Heartwarming Moment",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_248.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_249",
      "bgId": 249,
      "name": "Kamen Yaiba's Finishing Punch!",
      "subtitle": "Final Chapter — Grand Finale",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch6",
        "ch7"
      ],
      "chapterLabels": [
        "Final Chapter",
        "Epilogue"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_249.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_250",
      "bgId": 250,
      "name": "Princess Anna-Louise Freya's Coronation",
      "subtitle": "Epilogue — Kingdom of Ander",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch7"
      ],
      "chapterLabels": [
        "Epilogue"
      ],
      "primaryChapter": "ch7",
      "img": "img/backgrounds/bg_250.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_251",
      "bgId": 251,
      "name": "Peaceful Day With Ran in Beika",
      "subtitle": "Epilogue — Event CG #6 Finale",
      "category": "Story Scene",
      "sortTier": 1,
      "chapters": [
        "ch7"
      ],
      "chapterLabels": [
        "Epilogue"
      ],
      "primaryChapter": "ch7",
      "img": "img/backgrounds/bg_251.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_441",
      "bgId": 441,
      "name": "Chapter 1 Title Card — The Fallen Hero",
      "subtitle": "Chapter Title Sequence",
      "category": "Chapter Intro",
      "sortTier": 1,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_441.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_442",
      "bgId": 442,
      "name": "Chapter 2 Title Card — Locked Door at Eir Pharma",
      "subtitle": "Chapter Title Sequence",
      "category": "Chapter Intro",
      "sortTier": 1,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_442.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_443",
      "bgId": 443,
      "name": "Chapter 3 Title Card — The Ander Old Castle",
      "subtitle": "Chapter Title Sequence",
      "category": "Chapter Intro",
      "sortTier": 1,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_443.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_444",
      "bgId": 444,
      "name": "Chapter 4 Title Card — The Shinkansen Mystery",
      "subtitle": "Chapter Title Sequence",
      "category": "Chapter Intro",
      "sortTier": 1,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_444.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_445",
      "bgId": 445,
      "name": "Chapter 5 Title Card — The Royal Palace Motive",
      "subtitle": "Chapter Title Sequence",
      "category": "Chapter Intro",
      "sortTier": 1,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_445.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_446",
      "bgId": 446,
      "name": "Final Chapter Title Card — Rondo of the Blue Jewel",
      "subtitle": "Chapter Title Sequence",
      "category": "Chapter Intro",
      "sortTier": 1,
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "primaryChapter": "ch6",
      "img": "img/backgrounds/bg_446.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_252",
      "bgId": 252,
      "name": "Bonus Gallery Illustration #1",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_252.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_253",
      "bgId": 253,
      "name": "Bonus Gallery Illustration #2",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_253.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_254",
      "bgId": 254,
      "name": "Bonus Gallery Illustration #3",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_254.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_255",
      "bgId": 255,
      "name": "Bonus Gallery Illustration #4",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_255.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_256",
      "bgId": 256,
      "name": "Bonus Gallery Illustration #5",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_256.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_257",
      "bgId": 257,
      "name": "Bonus Gallery Illustration #6",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_257.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_258",
      "bgId": 258,
      "name": "Bonus Gallery Illustration #7",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_258.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_259",
      "bgId": 259,
      "name": "Bonus Gallery Illustration #8",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_259.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_260",
      "bgId": 260,
      "name": "Bonus Gallery Illustration #9",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_260.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_261",
      "bgId": 261,
      "name": "Bonus Gallery Illustration #10",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_261.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_262",
      "bgId": 262,
      "name": "Bonus Gallery Illustration #11",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_262.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_263",
      "bgId": 263,
      "name": "Bonus Gallery Illustration #12",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_263.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_264",
      "bgId": 264,
      "name": "Bonus Gallery Illustration #13",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_264.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_265",
      "bgId": 265,
      "name": "Bonus Gallery Illustration #14",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_265.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_266",
      "bgId": 266,
      "name": "Bonus Gallery Illustration #15",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_266.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_267",
      "bgId": 267,
      "name": "Bonus Gallery Illustration #16",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_267.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_268",
      "bgId": 268,
      "name": "Bonus Gallery Illustration #17",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_268.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_269",
      "bgId": 269,
      "name": "Bonus Gallery Illustration #18",
      "subtitle": "Extras & Memories Gallery Backdrop",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_269.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_411",
      "bgId": 411,
      "name": "Game Over / Retry Screen Backdrop",
      "subtitle": "System Screen",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_411.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_412",
      "bgId": 412,
      "name": "Epilogue Staff Credits Backdrop",
      "subtitle": "Epilogue Ending Sequence",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "ch7"
      ],
      "chapterLabels": [
        "Epilogue"
      ],
      "primaryChapter": "ch7",
      "img": "img/backgrounds/bg_412.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_418",
      "bgId": 418,
      "name": "Title Screen — Rondo of the Blue Jewel",
      "subtitle": "Main Title Screen",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_418.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_419",
      "bgId": 419,
      "name": "Title & Main Menu Backdrop #1",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_419.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine asset — Title screen water ripples backdrop shared between Conan & Kindaichi (2009) and Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_420",
      "bgId": 420,
      "name": "Title & Main Menu Backdrop #2",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_420.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_421",
      "bgId": 421,
      "name": "Title & Main Menu Backdrop #3",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_421.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_422",
      "bgId": 422,
      "name": "Title & Main Menu Backdrop #4",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_422.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_423",
      "bgId": 423,
      "name": "Title & Main Menu Backdrop #5",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_423.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_424",
      "bgId": 424,
      "name": "Title & Main Menu Backdrop #6",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_424.jpg",
      "originType": "unused_leftover",
      "originBadge": "Unused Leftover",
      "originSource": "Conan & Kindaichi (2009) • JIK bg[424]",
      "originNote": "Unused 2009 developer leftover — Rules screen for the retired Type-A Bomb (mg02) defusal mini-game (orange-green brick frame). Never displayed in Rondo of the Blue Jewel gameplay."
    },
    {
      "id": "bg_425",
      "bgId": 425,
      "name": "Title & Main Menu Backdrop #7",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_425.jpg",
      "originType": "unused_leftover",
      "originBadge": "Unused Leftover",
      "originSource": "Conan & Kindaichi (2009) • JIK bg[425]",
      "originNote": "Unused 2009 developer leftover — Touch-control screen for the retired Type-A Bomb (mg02) defusal mini-game (orange-green brick frame). Never displayed in Rondo of the Blue Jewel gameplay."
    },
    {
      "id": "bg_426",
      "bgId": 426,
      "name": "Title & Main Menu Backdrop #8",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_426.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_427",
      "bgId": 427,
      "name": "Title & Main Menu Backdrop #9",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_427.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_428",
      "bgId": 428,
      "name": "Title & Main Menu Backdrop #10",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_428.jpg",
      "originType": "unused_leftover",
      "originBadge": "Unused Leftover",
      "originSource": "Conan & Kindaichi (2009) • JIK bg[428]",
      "originNote": "Unused 2009 developer leftover — Rules screen for the retired Sliding Key Panel (mg00) mini-game. Never displayed in Rondo of the Blue Jewel gameplay."
    },
    {
      "id": "bg_429",
      "bgId": 429,
      "name": "Title & Main Menu Backdrop #11",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_429.jpg",
      "originType": "unused_leftover",
      "originBadge": "Unused Leftover",
      "originSource": "Conan & Kindaichi (2009) • JIK bg[429]",
      "originNote": "Unused 2009 developer leftover — Touch-control screen for the retired Sliding Key Panel (mg00) mini-game. Never displayed in Rondo of the Blue Jewel gameplay."
    },
    {
      "id": "bg_430",
      "bgId": 430,
      "name": "Title & Main Menu Backdrop #12",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_430.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_431",
      "bgId": 431,
      "name": "Title & Main Menu Backdrop #13",
      "subtitle": "Start Menu & Save System UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_431.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_440",
      "bgId": 440,
      "name": "Prologue Title Sequence Backdrop",
      "subtitle": "Chapter Title Sequence",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_440.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_448",
      "bgId": 448,
      "name": "Opening Credits Sequence Frame #1",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_448.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_449",
      "bgId": 449,
      "name": "Opening Credits Sequence Frame #2",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_449.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_450",
      "bgId": 450,
      "name": "Opening Credits Sequence Frame #3",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_450.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_451",
      "bgId": 451,
      "name": "Opening Credits Sequence Frame #4",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_451.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_452",
      "bgId": 452,
      "name": "Opening Credits Sequence Frame #5",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_452.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_453",
      "bgId": 453,
      "name": "Opening Credits Sequence Frame #6",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_453.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_454",
      "bgId": 454,
      "name": "Opening Credits Sequence Frame #7",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_454.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_455",
      "bgId": 455,
      "name": "Opening Credits Sequence Frame #8",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_455.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_456",
      "bgId": 456,
      "name": "Opening Credits Sequence Frame #9",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_456.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_457",
      "bgId": 457,
      "name": "Opening Credits Sequence Frame #10",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_457.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_458",
      "bgId": 458,
      "name": "Opening Credits Sequence Frame #11",
      "subtitle": "Chapter Intro Animation Frame",
      "category": "Chapter Intro",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_458.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_460",
      "bgId": 460,
      "name": "Next Conan's Hint — Chapter 1 Preview",
      "subtitle": "End-of-Chapter Bonus Plaque",
      "category": "Next Conan's Hint",
      "sortTier": 2,
      "chapters": [
        "ch1"
      ],
      "chapterLabels": [
        "Chapter 1"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_460.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_461",
      "bgId": 461,
      "name": "Next Conan's Hint — Chapter 2 Preview",
      "subtitle": "End-of-Chapter Bonus Plaque",
      "category": "Next Conan's Hint",
      "sortTier": 2,
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_461.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_462",
      "bgId": 462,
      "name": "Next Conan's Hint — Chapter 3 Preview",
      "subtitle": "End-of-Chapter Bonus Plaque",
      "category": "Next Conan's Hint",
      "sortTier": 2,
      "chapters": [
        "ch3"
      ],
      "chapterLabels": [
        "Chapter 3"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_462.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_463",
      "bgId": 463,
      "name": "Next Conan's Hint — Chapter 4 Preview",
      "subtitle": "End-of-Chapter Bonus Plaque",
      "category": "Next Conan's Hint",
      "sortTier": 2,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_463.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_464",
      "bgId": 464,
      "name": "Next Conan's Hint — Chapter 5 Preview",
      "subtitle": "End-of-Chapter Bonus Plaque",
      "category": "Next Conan's Hint",
      "sortTier": 2,
      "chapters": [
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 5"
      ],
      "primaryChapter": "ch5",
      "img": "img/backgrounds/bg_464.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_465",
      "bgId": 465,
      "name": "Final Episode Preview Backdrop",
      "subtitle": "End-of-Chapter Bonus Plaque",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_465.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_487",
      "bgId": 487,
      "name": "Mini-Game & Bonus Mode Backdrop #1",
      "subtitle": "Extras & Mini-Game Stage",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_487.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_488",
      "bgId": 488,
      "name": "Mini-Game & Bonus Mode Backdrop #2",
      "subtitle": "Extras & Mini-Game Stage",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_488.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_489",
      "bgId": 489,
      "name": "Mini-Game & Bonus Mode Backdrop #3",
      "subtitle": "Extras & Mini-Game Stage",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_489.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_490",
      "bgId": 490,
      "name": "Mini-Game & Bonus Mode Backdrop #4",
      "subtitle": "Extras & Mini-Game Stage",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_490.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_491",
      "bgId": 491,
      "name": "Mini-Game & Bonus Mode Backdrop #5",
      "subtitle": "Extras & Mini-Game Stage",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_491.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_492",
      "bgId": 492,
      "name": "Mini-Game & Bonus Mode Backdrop #6",
      "subtitle": "Extras & Mini-Game Stage",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_492.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_493",
      "bgId": 493,
      "name": "Mini-Game & Bonus Mode Backdrop #7",
      "subtitle": "Extras & Mini-Game Stage",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_493.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_494",
      "bgId": 494,
      "name": "Mini-Game & Bonus Mode Backdrop #8",
      "subtitle": "Extras & Mini-Game Stage",
      "category": "Gallery & Bonus",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_494.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_497",
      "bgId": 497,
      "name": "Chapter Clear — Detective Rank Screen",
      "subtitle": "Chapter Result Screen",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_497.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_500",
      "bgId": 500,
      "name": "Case Flowchart & Recap Backdrop #1",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_500.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared company splash logo — Spike logo screen shared identically across both the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_503",
      "bgId": 503,
      "name": "Case Flowchart & Recap Backdrop #4",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_503.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared company splash logo — Bandai Namco Games logo screen shared identically across both the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_504",
      "bgId": 504,
      "name": "Case Flowchart & Recap Backdrop #5",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_504.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine asset — Clear blue sky backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_505",
      "bgId": 505,
      "name": "Case Flowchart & Recap Backdrop #6",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_505.jpg",
      "originType": "unused_leftover",
      "originBadge": "Unused Leftover",
      "originSource": "Conan & Kindaichi (2009) • JIK bg[505]",
      "originNote": "Unused 2009 developer leftover — Wide sea panorama of Yuuyami Island (Yuuyami-jima) and its red lighthouse, the main setting of the 2009 crossover. Never displayed in Blue Jewel gameplay."
    },
    {
      "id": "bg_509",
      "bgId": 509,
      "name": "Case Flowchart & Recap Backdrop #10",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_509.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_510",
      "bgId": 510,
      "name": "Case Flowchart & Recap Backdrop #11",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_510.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_511",
      "bgId": 511,
      "name": "Case Flowchart & Recap Backdrop #12",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_511.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_515",
      "bgId": 515,
      "name": "Case Flowchart & Recap Backdrop #16",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_515.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_516",
      "bgId": 516,
      "name": "Case Flowchart & Recap Backdrop #17",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_516.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_517",
      "bgId": 517,
      "name": "Case Flowchart & Recap Backdrop #18",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_517.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_518",
      "bgId": 518,
      "name": "Case Flowchart & Recap Backdrop #19",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_518.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_519",
      "bgId": 519,
      "name": "Case Flowchart & Recap Backdrop #20",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_519.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_521",
      "bgId": 521,
      "name": "Case Flowchart & Recap Backdrop #22",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_521.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_522",
      "bgId": 522,
      "name": "Case Flowchart & Recap Backdrop #23",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_522.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_526",
      "bgId": 526,
      "name": "Case Flowchart & Recap Backdrop #27",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_526.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_527",
      "bgId": 527,
      "name": "Case Flowchart & Recap Backdrop #28",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_527.jpg",
      "originType": "reused",
      "originBadge": "Reused Asset",
      "originSource": "Reused from Conan & Kindaichi (2009) • JIK bg[527]",
      "originNote": "Actively reused 2009 artwork — Soccer Pitch mini-game backdrop is 100% binary-identical to JIK bg[527]."
    },
    {
      "id": "bg_528",
      "bgId": 528,
      "name": "Case Flowchart & Recap Backdrop #29",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_528.jpg",
      "originType": "reused",
      "originBadge": "Reused Asset",
      "originSource": "Reused from Conan & Kindaichi (2009) • Built on JIK bg[0]",
      "originNote": "Actively reused 2009 base artwork — Puzzle Mode Select screen built directly over JIK bg[0] with new Rondo of the Blue Jewel headers."
    },
    {
      "id": "bg_529",
      "bgId": 529,
      "name": "Case Flowchart & Recap Backdrop #30",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_529.jpg",
      "originType": "reused",
      "originBadge": "Reused Asset",
      "originSource": "Reused from Conan & Kindaichi (2009) • Built on JIK bg[0]",
      "originNote": "Actively reused 2009 base artwork — Puzzle Stage Select screen built directly over JIK bg[0] with new Rondo of the Blue Jewel headers."
    },
    {
      "id": "bg_530",
      "bgId": 530,
      "name": "Case Flowchart & Recap Backdrop #31",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_530.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_531",
      "bgId": 531,
      "name": "Case Flowchart & Recap Backdrop #32",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_531.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_532",
      "bgId": 532,
      "name": "Case Flowchart & Recap Backdrop #33",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_532.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_533",
      "bgId": 533,
      "name": "Case Flowchart & Recap Backdrop #34",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_533.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_534",
      "bgId": 534,
      "name": "Case Flowchart & Recap Backdrop #35",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_534.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_535",
      "bgId": 535,
      "name": "Case Flowchart & Recap Backdrop #36",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_535.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_536",
      "bgId": 536,
      "name": "Case Flowchart & Recap Backdrop #37",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_536.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_537",
      "bgId": 537,
      "name": "Case Flowchart & Recap Backdrop #38",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_537.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_538",
      "bgId": 538,
      "name": "Case Flowchart & Recap Backdrop #39",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_538.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_539",
      "bgId": 539,
      "name": "Case Flowchart & Recap Backdrop #40",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_539.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_540",
      "bgId": 540,
      "name": "Case Flowchart & Recap Backdrop #41",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_540.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_541",
      "bgId": 541,
      "name": "Case Flowchart & Recap Backdrop #42",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_541.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_542",
      "bgId": 542,
      "name": "Case Flowchart & Recap Backdrop #43",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_542.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_543",
      "bgId": 543,
      "name": "Case Flowchart & Recap Backdrop #44",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_543.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_544",
      "bgId": 544,
      "name": "Case Flowchart & Recap Backdrop #45",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_544.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_545",
      "bgId": 545,
      "name": "Case Flowchart & Recap Backdrop #46",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_545.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_546",
      "bgId": 546,
      "name": "Case Flowchart & Recap Backdrop #47",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_546.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_548",
      "bgId": 548,
      "name": "Case Flowchart & Recap Backdrop #49",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_548.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_549",
      "bgId": 549,
      "name": "Case Flowchart & Recap Backdrop #50",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_549.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_550",
      "bgId": 550,
      "name": "Case Flowchart & Recap Backdrop #51",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_550.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_551",
      "bgId": 551,
      "name": "Case Flowchart & Recap Backdrop #52",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "ch3",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 3",
        "Chapter 5"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_551.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_552",
      "bgId": 552,
      "name": "Case Flowchart & Recap Backdrop #53",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_552.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine asset — Green investigation grid UI backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_553",
      "bgId": 553,
      "name": "Case Flowchart & Recap Backdrop #54",
      "subtitle": "Relationship Chart & Case Summary UI",
      "category": "Flowchart & UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_553.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_554",
      "bgId": 554,
      "name": "Keywords Casebook Backdrop",
      "subtitle": "Investigation Menu UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_554.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_555",
      "bgId": 555,
      "name": "Investigation & Extras Screen #1",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_555.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_557",
      "bgId": 557,
      "name": "Investigation & Extras Screen #3",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_557.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Deduction & rebuttal speedline / radial burst backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_558",
      "bgId": 558,
      "name": "Investigation & Extras Screen #4",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_558.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Deduction & rebuttal speedline / radial burst backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_559",
      "bgId": 559,
      "name": "Investigation & Extras Screen #5",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_559.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Deduction & rebuttal speedline / radial burst backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_560",
      "bgId": 560,
      "name": "Floor Plan Check — Compass Map Backdrop",
      "subtitle": "Investigation Mini-Mode UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_560.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_561",
      "bgId": 561,
      "name": "Investigation & Extras Screen #7",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_561.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_562",
      "bgId": 562,
      "name": "Investigation & Extras Screen #8",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_562.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_567",
      "bgId": 567,
      "name": "Investigation & Extras Screen #13",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_567.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Deduction & rebuttal speedline / radial burst backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_568",
      "bgId": 568,
      "name": "Case Progress Transition Backdrop",
      "subtitle": "Story Transition Screen",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch3",
        "ch4",
        "ch5",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 3",
        "Chapter 4",
        "Chapter 5",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_568.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_571",
      "bgId": 571,
      "name": "Investigation & Extras Screen #17",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_571.jpg",
      "originType": "unused_leftover",
      "originBadge": "Unused Leftover",
      "originSource": "Conan & Kindaichi (2009) • JIK bg[571]",
      "originNote": "Unused 2009 developer leftover — Spiral-bound Key Word File notebook backdrop from the 2009 investigation menu. Never displayed in Blue Jewel gameplay."
    },
    {
      "id": "bg_573",
      "bgId": 573,
      "name": "Investigation & Extras Screen #19",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_573.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_574",
      "bgId": 574,
      "name": "Investigation & Extras Screen #20",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_574.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_575",
      "bgId": 575,
      "name": "Investigation & Extras Screen #21",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_575.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_576",
      "bgId": 576,
      "name": "Investigation & Extras Screen #22",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_576.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_577",
      "bgId": 577,
      "name": "Investigation & Extras Screen #23",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_577.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_578",
      "bgId": 578,
      "name": "Investigation & Extras Screen #24",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_578.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_579",
      "bgId": 579,
      "name": "Partner Select — Heiji Hattori Mode",
      "subtitle": "Partner Selection Screen",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "ch3",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 3",
        "Chapter 5"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_579.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_580",
      "bgId": 580,
      "name": "Investigation & Extras Screen #26",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_580.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_581",
      "bgId": 581,
      "name": "Investigation & Extras Screen #27",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_581.jpg",
      "originType": "unused_leftover",
      "originBadge": "Unused Leftover",
      "originSource": "Conan & Kindaichi (2009) • JIK bg[581]",
      "originNote": "Unused 2009 developer leftover — Golden-wing cipher letter (\"みどり=54…\") from Conan & Kindaichi (2009). Never displayed in Blue Jewel gameplay."
    },
    {
      "id": "bg_582",
      "bgId": 582,
      "name": "Investigation & Extras Screen #28",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_582.jpg",
      "originType": "unused_leftover",
      "originBadge": "Unused Leftover",
      "originSource": "Conan & Kindaichi (2009) • JIK bg[582]",
      "originNote": "Unused 2009 developer leftover — Golden-wing warning letter (\"〜25年前の惨劇を再び〜\" — \"Repeating the Tragedy of 25 Years Ago\") from Conan & Kindaichi (2009). Never displayed in Blue Jewel gameplay."
    },
    {
      "id": "bg_583",
      "bgId": 583,
      "name": "Investigation & Extras Screen #29",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_583.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Deduction & rebuttal speedline / radial burst backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_588",
      "bgId": 588,
      "name": "Investigation & Extras Screen #34",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_588.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Deduction & rebuttal speedline / radial burst backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_589",
      "bgId": 589,
      "name": "Investigation & Extras Screen #35",
      "subtitle": "Conan Exam, Memories & Investigation UI",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_589.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Deduction & rebuttal speedline / radial burst backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_590",
      "bgId": 590,
      "name": "AGATHA Comm. — Dual-Screen Video Link",
      "subtitle": "Communicator Interface",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "ch3",
        "ch4",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 3",
        "Chapter 4",
        "Chapter 5"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_590.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_591",
      "bgId": 591,
      "name": "AGATHA Comm. — Cross-Border Call Screen",
      "subtitle": "Communicator Interface",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "ch3",
        "ch4",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 3",
        "Chapter 4",
        "Chapter 5"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_591.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_593",
      "bgId": 593,
      "name": "Deduction Showdown Stage #2",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch3",
        "ch4",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 3",
        "Chapter 4",
        "Chapter 5"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_593.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_594",
      "bgId": 594,
      "name": "Deduction Showdown Stage #3",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_594.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared company splash logo — Bandai logo screen shared identically across both the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_595",
      "bgId": 595,
      "name": "Deduction Showdown Stage #4",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_595.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Black impact lightning rays backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_596",
      "bgId": 596,
      "name": "Deduction Showdown Stage #5",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 4"
      ],
      "primaryChapter": "ch4",
      "img": "img/backgrounds/bg_596.jpg",
      "originType": "shared",
      "originBadge": "Shared Asset",
      "originSource": "Shared Spike NDS Engine (2009 & 2011)",
      "originNote": "Shared Spike NDS engine FX — Black impact lightning rays backdrop shared between the 2009 and 2011 ROMs."
    },
    {
      "id": "bg_600",
      "bgId": 600,
      "name": "Deduction Showdown Stage #9",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch3",
        "ch4",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 3",
        "Chapter 4",
        "Chapter 5"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_600.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_601",
      "bgId": 601,
      "name": "Deduction Showdown Stage #10",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch3",
        "ch4",
        "ch5",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 3",
        "Chapter 4",
        "Chapter 5",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_601.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_602",
      "bgId": 602,
      "name": "Deduction Showdown Stage #11",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch3",
        "ch4",
        "ch5",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 3",
        "Chapter 4",
        "Chapter 5",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_602.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_603",
      "bgId": 603,
      "name": "Deduction Showdown Stage #12",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch3",
        "ch4",
        "ch5",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 3",
        "Chapter 4",
        "Chapter 5",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_603.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_604",
      "bgId": 604,
      "name": "Partner Select — Conan Edogawa Mode",
      "subtitle": "Partner Selection Screen",
      "category": "Game UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch4",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 4",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_604.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_605",
      "bgId": 605,
      "name": "Deduction Showdown Stage #14",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_605.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_606",
      "bgId": 606,
      "name": "Deduction Banner — 3-Choice Quiz",
      "subtitle": "Deduction Mode Parchment Banner",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_606.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_607",
      "bgId": 607,
      "name": "Deduction Banner — Floor Plan Check",
      "subtitle": "Deduction Mode Parchment Banner",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch2",
        "ch3",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 2",
        "Chapter 3",
        "Chapter 5"
      ],
      "primaryChapter": "ch2",
      "img": "img/backgrounds/bg_607.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_608",
      "bgId": 608,
      "name": "Deduction Banner — Writing Quiz",
      "subtitle": "Deduction Mode Parchment Banner",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch3",
        "ch4",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 3",
        "Chapter 4",
        "Final Chapter"
      ],
      "primaryChapter": "ch3",
      "img": "img/backgrounds/bg_608.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_609",
      "bgId": 609,
      "name": "Deduction Banner — Present Keyword",
      "subtitle": "Deduction Mode Parchment Banner",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_609.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_610",
      "bgId": 610,
      "name": "Deduction Banner — Keyword Mix",
      "subtitle": "Deduction Mode Parchment Banner",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch3",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 3",
        "Chapter 5"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_610.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_611",
      "bgId": 611,
      "name": "Deduction Showdown Stage #20",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_611.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_612",
      "bgId": 612,
      "name": "Deduction Showdown Stage #21",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_612.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_613",
      "bgId": 613,
      "name": "Deduction Showdown Stage #22",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_613.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_614",
      "bgId": 614,
      "name": "Deduction Showdown Stage #23",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_614.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_615",
      "bgId": 615,
      "name": "Deduction Showdown Stage #24",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_615.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_616",
      "bgId": 616,
      "name": "Deduction Showdown Stage #25",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_616.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_617",
      "bgId": 617,
      "name": "Deduction Showdown Stage #26",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "extra"
      ],
      "chapterLabels": [
        "Menus & Extras"
      ],
      "primaryChapter": "extra",
      "img": "img/backgrounds/bg_617.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    },
    {
      "id": "bg_621",
      "bgId": 621,
      "name": "Deduction Showdown Stage #30",
      "subtitle": "Climax Deduction & Rebuttal Backdrop",
      "category": "Deduction UI",
      "sortTier": 2,
      "chapters": [
        "ch1",
        "ch2",
        "ch4",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 4",
        "Final Chapter"
      ],
      "primaryChapter": "ch1",
      "img": "img/backgrounds/bg_621.jpg",
      "originType": "original",
      "originBadge": "Original Asset",
      "originSource": "Original • Rondo of the Blue Jewel (2011)",
      "originNote": "Original artwork created specifically for Detective Conan: Rondo of the Blue Jewel (2011)."
    }
  ],
  "specialTools": [
    {
      "id": "tool_db_badge",
      "name": "Detective Badge",
      "plate": "Badge",
      "cardImg": "img/tools/tool_db_badge_card.png",
      "plateImg": "img/tools/tool_db_badge_plate.png",
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "desc": "Built-in transceiver & homing beacon invented by Prof. Agasa. In Chapter 2, choosing Haibara Ai at Partner Select #2 activates Other → Badge to buzz her at Reception. (In the Final Chapter, Conan also tells Prof. Agasa via AGATHA Comm. to track his Detective Badge signal.)",
      "usages": [
        {
          "ch": "ch2",
          "stepId": "c2_09",
          "label": "Chapter 2 • Reception (Optional Haibara Partner Branch — Buzz Haibara)"
        }
      ]
    },
    {
      "id": "tool_skateboard",
      "name": "Turbo-Engine Skateboard",
      "plate": "Board",
      "cardImg": "img/tools/tool_skateboard_card.png",
      "plateImg": "img/tools/tool_skateboard_plate.png",
      "chapters": [
        "ch1",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Final Chapter"
      ],
      "desc": "Solar-powered turbo skateboard used in both Story Mode high-speed pursuit sequences to chase fleeing suspects and unlock missable Keywords.",
      "usages": [
        {
          "ch": "ch1",
          "stepId": "c1_24",
          "label": "Chapter 1 • Avenue (Launch Turbo Skateboard Chase #1)"
        },
        {
          "ch": "ch6",
          "stepId": "c6_09",
          "label": "Final Chapter • Touto Sky Tower Climax (Launch Turbo Skateboard Chase #2)"
        }
      ]
    },
    {
      "id": "tool_wristwatch",
      "name": "Stun-Gun Wristwatch",
      "plate": "Watch",
      "cardImg": "img/tools/tool_wristwatch_card.png",
      "plateImg": "img/tools/tool_wristwatch_plate.png",
      "chapters": [
        "ch1",
        "ch2",
        "ch4"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 2",
        "Chapter 4"
      ],
      "desc": "Fires an instant tranquilizer dart to put Kogorou Mouri to sleep once all clues are collected, launching Conan's Sleeping Kogorou Deduction Showdown.",
      "usages": [
        {
          "ch": "ch1",
          "stepId": "c1_22",
          "label": "Chapter 1 • Prefab Warehouse / Studio (Launch Ch. 1 Showdown)"
        },
        {
          "ch": "ch2",
          "stepId": "c2_13",
          "label": "Chapter 2 • Outside VIP Room (Launch Ch. 2 Showdown)"
        },
        {
          "ch": "ch4",
          "stepId": "c4_11",
          "label": "Chapter 4 • Train Cabin (Launch Ch. 4 Showdown)"
        }
      ]
    },
    {
      "id": "tool_bowtie",
      "name": "Voice-Changing Bowtie",
      "plate": "Bowtie",
      "cardImg": "img/tools/tool_bowtie_card.png",
      "plateImg": "img/tools/tool_bowtie_plate.png",
      "chapters": [
        "ch2"
      ],
      "chapterLabels": [
        "Chapter 2"
      ],
      "desc": "Conan's signature voice modulator. Used in the story at the end of Chapter 2 when Conan imitates Shinichi's voice to call Ran before leaving for the airport. (Note: Sleeping Kogorou Showdowns are triggered via the Stun-Gun Wristwatch; this Bowtie HUD icon & card are official assets inside the ROM.)",
      "usages": [
        {
          "ch": "ch2",
          "stepId": "c2_15",
          "label": "Chapter 2 • Mouri Agency / Airport (Story Event — Phone Call to Ran)"
        }
      ]
    },
    {
      "id": "tool_suspenders",
      "name": "Elastic Suspenders",
      "plate": "Suspend.",
      "cardImg": "img/tools/tool_suspenders_card.png",
      "plateImg": "img/tools/tool_suspenders_plate.png",
      "chapters": [
        "ch1",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Final Chapter"
      ],
      "desc": "High-tensile stretchable suspenders engineered by Prof. Agasa to climb high studio rigging in Chapter 1 and launch up to the Special Deck when the tower elevator stops in the Final Chapter.",
      "usages": [
        {
          "ch": "ch1",
          "stepId": "c1_17",
          "label": "Chapter 1 • Backstage (Climb Upper Steel Beam)"
        },
        {
          "ch": "ch6",
          "stepId": "c6_07",
          "label": "Final Chapter • Observation Deck (Launch Up to Special Deck)"
        }
      ]
    },
    {
      "id": "tool_glasses",
      "name": "Tracking Glasses",
      "plate": "Glasses",
      "cardImg": "img/tools/tool_glasses_card.png",
      "plateImg": "img/tools/tool_glasses_plate.png",
      "chapters": [
        "ch6"
      ],
      "chapterLabels": [
        "Final Chapter"
      ],
      "desc": "Criminal Tracking Glasses equipped with radar and zoom lenses to pinpoint transmitter signals during the Final Chapter Touto Sky Tower investigation.",
      "usages": [
        {
          "ch": "ch6",
          "stepId": "c6_04",
          "label": "Final Chapter • Touto Sky Tower / Deck Entrance (Pinpoint Signal)"
        }
      ]
    },
    {
      "id": "tool_agatha",
      "name": "AGATHA Comm.",
      "plate": "Comm.",
      "cardImg": "img/tools/tool_agatha_card.png",
      "plateImg": "img/tools/tool_agatha_plate.png",
      "chapters": [
        "ch1",
        "ch3",
        "ch5",
        "ch6"
      ],
      "chapterLabels": [
        "Chapter 1",
        "Chapter 3",
        "Chapter 5",
        "Final Chapter"
      ],
      "desc": "Prof. Agasa's dual-screen international video communicator used by Conan to call Prof. Agasa in Chapter 1 & the Final Chapter, and to link Conan in Japan with Heiji Hattori in the Kingdom of Ander across Chapters 3, 5, and the Final Chapter.",
      "usages": [
        {
          "ch": "ch1",
          "stepId": "c1_18",
          "label": "Chapter 1 • Green Room (Call Prof. Agasa to Analyze Beam Scuff & Rope)"
        },
        {
          "ch": "ch3",
          "stepId": "c3_02",
          "label": "Chapter 3 • Old Castle / Bjorn's Mansion (Contact Conan)"
        },
        {
          "ch": "ch3",
          "stepId": "c3_03",
          "label": "Chapter 3 • Bjorn's Room (Update Conan on Ander)"
        },
        {
          "ch": "ch3",
          "stepId": "c3_05",
          "label": "Chapter 3 • Inside Castle (Receive Onimaru Storybook Data From Conan)"
        },
        {
          "ch": "ch5",
          "stepId": "c5_07",
          "label": "Chapter 5 • Guest Bedroom (Exchange Palace Findings With Conan)"
        },
        {
          "ch": "ch5",
          "stepId": "c5_10",
          "label": "Chapter 5 • Guest Bedroom (Sync Final Palace Evidence)"
        },
        {
          "ch": "ch6",
          "stepId": "c6_07",
          "label": "Final Chapter • Observation / Special Deck (Contact Outside)"
        },
        {
          "ch": "ch6",
          "stepId": "c6_08",
          "label": "Final Chapter • Elevator Hall / Avenue (Call Prof. Agasa to Track Badge)"
        }
      ]
    },
    {
      "id": "tool_solved",
      "name": "I've Solved It!",
      "plate": "Solved!",
      "cardImg": "img/tools/tool_solved_card.png",
      "plateImg": "img/tools/tool_solved_plate.png",
      "chapters": [
        "ch3",
        "ch5"
      ],
      "chapterLabels": [
        "Chapter 3",
        "Chapter 5"
      ],
      "desc": "Heiji Hattori's signature deduction trigger! Replaces the 'Other' button once every clue in Ander is collected — tap it to launch Heiji's Deduction Showdown.",
      "usages": [
        {
          "ch": "ch3",
          "stepId": "c3_13",
          "label": "Chapter 3 • Party Venue (Launch Heiji's Watchtower Showdown)"
        },
        {
          "ch": "ch5",
          "stepId": "c5_10",
          "label": "Chapter 5 • Guest Bedroom (Launch Heiji's Palace Showdown)"
        }
      ]
    }
  ],
  "funFacts": {
    "badge": "ROM FORENSICS & BEHIND-THE-SCENES TRIVIA • 100% BINARY VERIFIED",
    "title": "Fun Facts: Hidden 2009 Crossover Leftovers & Shared Engine DNA",
    "subtitle": "A direct byte-for-byte comparison between the unmodified Japanese Nintendo DS ROMs of Detective Conan & The Kindaichi Case Files: A Chance Encounter of Two Great Detectives (2009) and Detective Conan: Rondo of the Blue Jewel (2011) reveals 102 identical top-level FNT files plus hundreds of shared sub-archive entries—proving how Spike evolved the 2009 crossover engine into the 2011 sequel.",
    "romComparison": [
      {
        "spec": "ROM Header / Code",
        "rom2009": "CONAKIN / C7KJ",
        "rom2011": "CONAN / TKNJ",
        "mono": true
      },
      {
        "spec": "Unmodified JPN MD5",
        "rom2009": "A15C1FE5D34909E2E3983B9714DB2F4D",
        "rom2011": "FFDE100FD210901843CFC1A644AF9D71",
        "mono": true
      },
      {
        "spec": "Total FNT Files",
        "rom2009": "929 files (64 MB)",
        "rom2011": "817 files (64 MB)",
        "mono": false
      },
      {
        "spec": "Byte-Identical Overlap",
        "rom2009": "102 top-level FNT files + sub-archive entries in pack/*.pak & sound_data.sdat",
        "rom2011": "Shared engine codebase (ARM9 / Overlay 0–3) & retired 2009 leftovers",
        "mono": false
      }
    ],
    "kpis": [
      {
        "value": "102",
        "label": "Byte-Identical Top-Level FNT Files",
        "accent": "cyan",
        "icon": "bi-file-earmark-binary-fill"
      },
      {
        "value": "8",
        "label": "Pure Unused Leftover Backdrops (pack/background.pak)",
        "accent": "crimson",
        "icon": "bi-exclamation-diamond-fill"
      },
      {
        "value": "2 (63+ Files)",
        "label": "Dormant Full Mini-Games (mg00 & mg02) + 26 Stage Files",
        "accent": "gold",
        "icon": "bi-controller"
      },
      {
        "value": "56 / 189",
        "label": "Shared WAVEARC Audio Banks (0 / 21 SEQ BGM identical)",
        "accent": "violet",
        "icon": "bi-music-note-beamed"
      }
    ],
    "unusedLeftoverBackdrops": [
      {
        "id": "bg_424",
        "bgId": 424,
        "slot2011": "bg[424]",
        "slot2009": "bg[424]",
        "groupSlots": "bg[424], bg[425]",
        "label": "Title & Main Menu Backdrop #6",
        "img": "img/backgrounds/bg_424.jpg",
        "desc": "Rules screen for the retired Type-A Bomb (mg02) defusal mini-game (orange-green brick frame)."
      },
      {
        "id": "bg_425",
        "bgId": 425,
        "slot2011": "bg[425]",
        "slot2009": "bg[425]",
        "groupSlots": "bg[424], bg[425]",
        "label": "Title & Main Menu Backdrop #7",
        "img": "img/backgrounds/bg_425.jpg",
        "desc": "Touch-control screen for the retired Type-A Bomb (mg02) defusal mini-game (orange-green brick frame)."
      },
      {
        "id": "bg_428",
        "bgId": 428,
        "slot2011": "bg[428]",
        "slot2009": "bg[428]",
        "groupSlots": "bg[428], bg[429]",
        "label": "Title & Main Menu Backdrop #10",
        "img": "img/backgrounds/bg_428.jpg",
        "desc": "Rules screen for the retired Sliding Key Panel (mg00) mini-game."
      },
      {
        "id": "bg_429",
        "bgId": 429,
        "slot2011": "bg[429]",
        "slot2009": "bg[429]",
        "groupSlots": "bg[428], bg[429]",
        "label": "Title & Main Menu Backdrop #11",
        "img": "img/backgrounds/bg_429.jpg",
        "desc": "Touch-control screen for the retired Sliding Key Panel (mg00) mini-game."
      },
      {
        "id": "bg_505",
        "bgId": 505,
        "slot2011": "bg[505]",
        "slot2009": "bg[505]",
        "groupSlots": "bg[505]",
        "label": "Case Flowchart & Recap Backdrop #6",
        "img": "img/backgrounds/bg_505.jpg",
        "desc": "Wide sea panorama of Yuuyami Island (Yuuyami-jima) and its red lighthouse—the main setting of the 2009 crossover."
      },
      {
        "id": "bg_571",
        "bgId": 571,
        "slot2011": "bg[571]",
        "slot2009": "bg[571]",
        "groupSlots": "bg[571]",
        "label": "Investigation & Extras Screen #17",
        "img": "img/backgrounds/bg_571.jpg",
        "desc": "Spiral-bound Key Word File notebook backdrop from the 2009 investigation menu."
      },
      {
        "id": "bg_581",
        "bgId": 581,
        "slot2011": "bg[581]",
        "slot2009": "bg[581]",
        "groupSlots": "bg[581], bg[582]",
        "label": "Investigation & Extras Screen #27",
        "img": "img/backgrounds/bg_581.jpg",
        "desc": "Golden-wing cipher letter (\"みどり=54…\") left over from the 2009 crossover."
      },
      {
        "id": "bg_582",
        "bgId": 582,
        "slot2011": "bg[582]",
        "slot2009": "bg[582]",
        "groupSlots": "bg[581], bg[582]",
        "label": "Investigation & Extras Screen #28",
        "img": "img/backgrounds/bg_582.jpg",
        "desc": "Golden-wing warning letter (\"〜25年前の惨劇を再び〜\" — \"Repeating the Tragedy of 25 Years Ago\") left over from the 2009 crossover."
      }
    ],
    "unusedLeftoverSummaryTable": [
      {
        "slot2011": "bg[424], bg[425]",
        "slot2009": "bg[424], bg[425]",
        "guideLabel": "Title & Main Menu Backdrop #6 & #7",
        "desc": "Rules & touch-control screens for the retired Type-A Bomb (mg02) defusal mini-game (orange-green brick frame)."
      },
      {
        "slot2011": "bg[428], bg[429]",
        "slot2009": "bg[428], bg[429]",
        "guideLabel": "Title & Main Menu Backdrop #10 & #11",
        "desc": "Rules & touch-control screens for the retired Sliding Key Panel (mg00) mini-game."
      },
      {
        "slot2011": "bg[505]",
        "slot2009": "bg[505]",
        "guideLabel": "Case Flowchart & Recap Backdrop #6",
        "desc": "Wide sea panorama of Yuuyami Island (Yuuyami-jima) and its red lighthouse—the main setting of the 2009 crossover."
      },
      {
        "slot2011": "bg[571]",
        "slot2009": "bg[571]",
        "guideLabel": "Investigation & Extras Screen #17",
        "desc": "Spiral-bound Key Word File notebook backdrop from the 2009 investigation menu."
      },
      {
        "slot2011": "bg[581], bg[582]",
        "slot2009": "bg[581], bg[582]",
        "guideLabel": "Investigation & Extras Screen #27 & #28",
        "desc": "Two golden-wing cipher & warning letters (\"みどり=54…\" and \"〜25年前の惨劇を再び〜\" — \"Repeating the Tragedy of 25 Years Ago\")."
      }
    ],
    "dormantMiniGames": [
      {
        "code": "mg00",
        "badge": "DORMANT MINI-GAME • 12 FILES + 26 STAGES",
        "title": "Retired Mini-Game mg00 — Sliding Key Panel",
        "desc": "Full graphics, UI, and stage layouts remain intact across the 2011 ROM, completely untouched from the 2009 crossover.",
        "files": [
          "minigame/mg00_pmain.zzz",
          "minigame/mg00_psys.zzz",
          "minigame/m00sub_menu0..7.zzz (8 files)",
          "pack/minigame000.pak (26/26 stage maps)",
          "tbl/mini00.zzz"
        ]
      },
      {
        "code": "mg02",
        "badge": "DORMANT MINI-GAME • 25 FILES",
        "title": "Retired Mini-Game mg02 — Type-A Bomb Defusal",
        "desc": "Complete circuit-board sprites (bearing the 2009 golden-wing emblem) and data remain in the ROM. Interestingly, Spike overwrote two of its three original rule screens (bg[422] became Soccer page 2, and bg[426] became Jigsaw Puzzle), leaving only bg[424–425] stranded between them.",
        "files": [
          "minigame/mg02_pmain.zzz",
          "minigame/mg02_pmain0..9.zzz (10 files)",
          "minigame/mg02_pmain01..03b.zzz (5 files)",
          "minigame/mg02_psys.zzz",
          "minigame/mg02m_000/100/200/535/536/537.zzz (6 files)",
          "minigame/mini02_p.zzz",
          "minigame/mini02_s.zzz"
        ]
      },
      {
        "code": "ydr_01..26",
        "badge": "UNREFERENCED STAGE DATA • 26 FILES",
        "title": "26 Mysterious Stage Files (minigame/ydr_01.zzz–ydr_26.zzz)",
        "desc": "100% byte-identical to the 2009 ROM and completely unreferenced (0 code pointers across Rondo of the Blue Jewel's ARM9 and Overlay 0–3).",
        "files": [
          "minigame/ydr_01.zzz – minigame/ydr_26.zzz (26 files, 0 ARM9/Overlay refs)"
        ]
      }
    ],
    "unusedMenusAndTables": [
      {
        "path": "menu/pm_boot.zzz",
        "refs": "0 code references",
        "title": "2009 Promotional Crossover Splash",
        "desc": "Promotional intro screen from 2009 reading \"すべての謎が一本の線につながる！\" (\"Every mystery connects into a single line!\") alongside Kindaichi case keywords: 炭鉱の金塊 (Coal Mine Gold) / 夕闇島 (Yuuyami Island) / 閉ざされた屋敷 (Locked Mansion) / 絡み合う2つの事件 (Two Intertwined Cases)."
      },
      {
        "path": "menu/sub_title1.zzz",
        "refs": "0 code references",
        "title": "2009 Scrolling Ocean & Island Title Backdrop",
        "desc": "Scrolling ocean and island title backdrop carried forward directly from the 2009 crossover."
      },
      {
        "path": "menu/sub_flow1..9.zzz (8 files: 1, 2, 4, 5, 6, 7, 8, 9) + tbl/flow_01..09.zzz (9 files)",
        "refs": "0 code references",
        "title": "Legacy 9-Chapter Flowchart Engine Data (17 Files)",
        "desc": "Complete graphics and data tables for the 2009 game's 9-chapter flowchart system (Rondo of the Blue Jewel has 6 chapters and uses the redesigned pm_menu_autoflow engine)."
      },
      {
        "path": "tbl/mess.zzz",
        "refs": "Legacy 2009 Topic Table",
        "title": "Yuuyami Island Mystery Conversation Topics",
        "desc": "Conversation topic table dedicated to the Yuuyami Island mystery, including About Misa Toba (鳥羽美佐の事), About the Spiriting Away (神隠しについて), About the Island (島の事), and About the Tragedy 25 Years Ago (２５年前の惨劇について)."
      },
      {
        "path": "tbl/staff.zzz",
        "refs": "0 code references",
        "title": "Earlier Spike NDS Legacy Staff Credits",
        "desc": "Legacy production staff credits table from an earlier Spike NDS title (NHK Promotion / 日本語表現研究会 — Japanese Expression Research Group) carried forward from 2009 into 2011."
      },
      {
        "path": "pack/all_info_mess.pak entries [408] & [820]",
        "refs": "2 Sub-Archive Strings",
        "title": "Orphaned \"Chapter 7\" Keyword Placeholders",
        "desc": "Uncollected-keyword placeholder strings referencing \"Chapter 7\" (『７章』の中で、まだゲットしていないキーワードがあります。), left over from the 2009 game's 7-chapter structure."
      }
    ],
    "sharedAndReused": {
      "reusedBackdrops": [
        {
          "id": "bg_003",
          "slot": "bg[3]",
          "label": "Agasa's House",
          "note": "Pixel-identical to JIK bg[0] from the 2009 crossover."
        },
        {
          "id": "bg_527",
          "slot": "bg[527]",
          "label": "Soccer Pitch",
          "note": "100% binary-identical to JIK bg[527]."
        },
        {
          "id": "bg_528",
          "slot": "bg[528]",
          "label": "Puzzle Mode Select",
          "note": "Built directly over JIK bg[0] with new Blue Jewel headers."
        },
        {
          "id": "bg_529",
          "slot": "bg[529]",
          "label": "Puzzle Stage Select",
          "note": "Built directly over JIK bg[0] with new Blue Jewel headers."
        }
      ],
      "sharedBackdropsSummary": "15 entries in Guide (+3 ROM duplicate slots 584, 585, 592): bg[419] (title water ripples), bg[500] (Spike logo), bg[503] (Bandai Namco Games logo), bg[504] (clear blue sky), bg[552] (green investigation grid), bg[557–559, 567, 583, 588–589] (deduction/rebuttal speedlines & radial bursts), bg[594] (Bandai logo), and bg[595–596] (black impact lightning rays).",
      "sharedBackdropGroups": [
        {
          "label": "Title Water Ripples",
          "ids": [
            "bg_419"
          ],
          "slots": "bg[419]"
        },
        {
          "label": "Company Logos (Spike / Bandai Namco / Bandai)",
          "ids": [
            "bg_500",
            "bg_503",
            "bg_594"
          ],
          "slots": "bg[500], bg[503], bg[594]"
        },
        {
          "label": "Clear Blue Sky & Green Investigation Grid",
          "ids": [
            "bg_504",
            "bg_552"
          ],
          "slots": "bg[504], bg[552]"
        },
        {
          "label": "Deduction / Rebuttal Speedlines & Radial Bursts",
          "ids": [
            "bg_557",
            "bg_558",
            "bg_559",
            "bg_567",
            "bg_583",
            "bg_588",
            "bg_589"
          ],
          "slots": "bg[557–559, 567, 583, 588–589]"
        },
        {
          "label": "Black Impact Lightning Rays",
          "ids": [
            "bg_595",
            "bg_596"
          ],
          "slots": "bg[595–596]"
        }
      ],
      "models3d": [
        {
          "file": "g3d/cup.nsbmd",
          "desc": "100% byte-identical 3D evidence model, actively referenced in Blue Jewel code."
        },
        {
          "file": "g3d/pick.nsbmd",
          "desc": "100% byte-identical 3D evidence model, actively referenced in Blue Jewel code."
        },
        {
          "file": "g3d/stone.nsbmd",
          "desc": "100% byte-identical 3D evidence model, actively referenced in Blue Jewel code."
        }
      ],
      "uiAndSprites": [
        {
          "title": "Core Menu Archives (10 Files)",
          "desc": "menu/pm_flowmove.zzz, pm_flowstop_0/1/2.zzz, pm_menu_3d.zzz, pm_movie.zzz, pm_sel2.zzz, pm_start_2sel.zzz, pm_start_info.zzz, and sub_title.zzz."
        },
        {
          "title": "System & Reference Tables",
          "desc": "pack/system_mess.pak (33/42 standard Nintendo DS save/load/error prompts), pack/all_info_mess.pak (6 shared profile/gadget entries for Conan, Ran, Detective Boys, Turbo-Engine Skateboard, and Epilogue), pack/syougensuiri.pak (7/7), and pack/bg_chk.pak[214]."
        },
        {
          "title": "Mini-Game Shared Assets",
          "desc": "pack/mini01_gr.pak (22/31 Skateboard sprites), minigame/mg01_psys.zzz, and minigame/m03sub_menu_col.zzz."
        },
        {
          "title": "Sprites & Nameplates",
          "desc": "pack/chara.pak (136 effect/particle/system sprites across 566–570, 782, 804–817, 850–922, 1050–1097), pack/talk_char.pak ([9] & [13]), pack/talk_name.pak (67 unique graphics across 111 slots), and pack/all_info_name.pak (133 unique graphics across 206 slots)."
        }
      ],
      "audioForensics": {
        "archive": "sound/sound_data.sdat",
        "seq": {
          "matched": 0,
          "total": 21,
          "pct": 0.0,
          "title": "Background Music (SEQ)",
          "summary": "0 / 21 (0%) binary-identical — Rondo of the Blue Jewel features a newly sequenced soundtrack."
        },
        "wavearc": {
          "matched": 56,
          "total": 189,
          "pct": 29.6,
          "title": "Instrument & SFX Sample Banks (WAVEARC)",
          "summary": "56 / 189 (29.6%) binary-identical — core UI clicks, chimes, and instrument waveforms were shared directly from the 2009 sound engine."
        }
      }
    },
    "mythbuster": {
      "title": "Mythbuster Note — ROM Purity Clarification",
      "items": [
        {
          "heading": "Not an English Patch Mix-Up",
          "text": "Every single leftover above exists verbatim inside the unmodified Japanese ROM (TKNJ / MD5: FFDE100FD210901843CFC1A644AF9D71)."
        },
        {
          "heading": "What About Old Warehouse (bg[79])?",
          "text": "Confirmed 100% Original to Rondo of the Blue Jewel — it is actively loaded 4 times in Final Chapter climax script scrpt/e6_008_00.zzz (70 1E 00 4F) and does not exist anywhere in the 2009 Conan & Kindaichi ROM.",
          "inspectBgId": "bg_079"
        }
      ]
    }
  }
};
