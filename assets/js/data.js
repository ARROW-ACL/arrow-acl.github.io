/* =====================================================================
   ARROW site content
   ---------------------------------------------------------------------
   This is the only file you need to edit to update the website.
   - Add a person: copy an entry in `leadership` or `workgroup`.
   - Add a paper: copy an entry in `publications` (newest first is fine;
     the site sorts by year automatically).
   - Add an abstract: same shape as a publication, in `abstracts`.
   Photos go in /assets/people/ and are named after `photo` below.
   If a photo is missing, the site shows the person's initials instead.
   People show alphabetically by last name within each group, so the order
   here doesn't matter (except the directors, who stay first in leadership).
   A person's `bio` is optional; it shows under a "Bio" toggle on the card.
   Photos should be square JPGs, about 600 px, with lowercase file names.
   ===================================================================== */

window.ARROW = {

  site: {
    shortName: "ARROW",
    fullName: "ACL Reconstruction Rehabilitation Outcomes Workgroup",
    // TODO: replace with the group's real contact address.
    contactEmail: "arrow-contact@example.org",
    dartUrl: "https://acldashboard.com",
    researcherToolsUrl: "https://arrow-researcher-tools.jollypond-41809385.eastus2.azurecontainerapps.io",
    // The site's public address. Change this if the site moves to its own domain.
    url: "https://arrow-acl.github.io/arrow/",
    participants: "4,000+" // shown on the home page; update as the registry grows
  },

  /* Sites that contribute data. Shown on the home page list and map.
     lat/lon place the dot on the map (look up the campus on any map site;
     sites in the same city share a dot). */
  sites: [
    { name: "University of Virginia",                     city: "Charlottesville, VA", lat: 38.0336, lon: -78.5080 },
    { name: "University of North Carolina at Chapel Hill", city: "Chapel Hill, NC",     lat: 35.9049, lon: -79.0469 },
    { name: "Michigan State University",                  city: "East Lansing, MI",    lat: 42.7018, lon: -84.4822 },
    { name: "Florida International University",           city: "Miami, FL",           lat: 25.7562, lon: -80.3755 },
    { name: "Creighton University",                       city: "Omaha, NE",           lat: 41.2655, lon: -95.9480 },
    { name: "Connecticut Children's",                     city: "Hartford, CT",        lat: 41.7550, lon: -72.6800 },
    { name: "Scottish Rite for Children",                 city: "Dallas, TX",          lat: 32.8040, lon: -96.8357 },
    { name: "Nicklaus Children's Hospital",               city: "Miami, FL",           lat: 25.7410, lon: -80.2950 },
    { name: "Inova Health",                               city: "Fairfax, VA",         lat: 38.8590, lon: -77.2280 },
    { name: "Children's Hospital of Philadelphia",        city: "Philadelphia, PA",    lat: 39.9489, lon: -75.1940 },
    { name: "Arkansas Children's",                        city: "Little Rock, AR",     lat: 34.7420, lon: -92.2950 },
    { name: "Children's Nebraska",                        city: "Omaha, NE",           lat: 41.2600, lon: -96.0370 },
    { name: "University of Missouri",                     city: "Columbia, MO",        lat: 38.9404, lon: -92.3277 },
    { name: "Children's Health",                          city: "Dallas, TX",          lat: 32.8080, lon: -96.8380 },
    { name: "Seattle Children's",                         city: "Seattle, WA",         lat: 47.6627, lon: -122.2817 }
  ],

  leadership: [
    { name: "Chris Kuenze", credentials: "PhD, ATC, FNATA", role: "Director",
      title: "Associate Professor, Department of Kinesiology", institution: "University of Virginia", photo: "kuenze.jpg",
      bio: "Christopher Kuenze, PhD, ATC, FNATA, is an Associate Professor with Tenure in the Department of Kinesiology at the University of Virginia and an Associate Professor, by courtesy, of Orthopaedic Surgery. He is also a consultant at Inova Health. He co-directs the Exercise and Sport Injury Laboratory (EASIL) and directs the ACL Reconstruction Rehabilitation Outcomes Workgroup (ARROW), a national multisite registry of more than 4,000 patients. His research integrates biomechanics, psychological factors such as injury-related fear, and wearable physical activity monitoring to improve long-term outcomes for adolescents and young adults after ACL reconstruction." },
    { name: "Natalie Kupperman", credentials: "PhD, ATC", role: "Technical Director",
      title: "Assistant Professor, School of Data Science", institution: "University of Virginia", photo: "kupperman.jpg",
      bio: "Natalie Kupperman is an Assistant Professor of Data Science at the University of Virginia. Her research looks at athlete injury, with a focus on implementation science and exploring AI in sports medicine and sports science. Within ARROW, she works on the group's data infrastructure and researcher tools, including DART and Researcher Tools. She also directs the HOOS Lab and the Kupperman Research Group at UVA." },
    { name: "Dylan Roman", credentials: "PT, DPT", role: "Steering Committee", title: "Sports Physical Therapist; Assistant Professor, Department of Pediatrics, University of Connecticut School of Medicine", institution: "Connecticut Children's", photo: "roman.jpg",
      bio: "Dylan Roman is a board-certified orthopedic clinical specialist working as a physical therapist at Connecticut Children's. His clinical research focuses on knee and shoulder rehabilitation strategies and outcomes in adolescent athletes." },
    { name: "Matt Harkey", credentials: "PhD, ATC", role: "Steering Committee", title: "Assistant Professor, Department of Kinesiology", institution: "Michigan State University", photo: "harkey.jpg" },
    { name: "Adam Weaver", credentials: "PT, DPT", role: "Steering Committee",
      title: "Senior Sports Physical Therapist and Research Coordinator, Orthopedics, Sports Medicine and Physical Therapy", institution: "Connecticut Children's", photo: "weaver.jpg",
      bio: "Adam Weaver has been in practice as a physical therapist since 2005 with expertise in orthopedics and sports medicine. Originally from Maryland, he is currently a senior physical therapist at Connecticut Children’s and splits his time as a sports physical therapist and research coordinator for Connecticut Children’s Orthopedics, Sports Medicine and Physical Therapy departments. His primary research interests are specific to quadriceps recovery, blood flow restriction training as well as clinical and surgical outcomes after ACL Reconstruction." },
    { name: "Lauren Butler", credentials: "PT, DPT", role: "Steering Committee",
      title: "Clinical Assistant Professor, Physical Therapy", institution: "Florida International University", photo: "butler.jpg",
      bio: "Lauren Butler, PT, DPT, is a Clinical Assistant Professor at Florida International University and a Board-Certified Clinical Specialist in Sports Physical Therapy at Nicklaus Children’s Hospital, where she specializes in pediatric and adolescent sports medicine. Her clinical and research interests include ACL injury prevention, rehabilitation, movement assessment, and return-to-sport decision-making. She serves on the Board of Directors for the Pediatric Research in Sports Medicine (PRiSM) Society and is actively involved in advancing evidence-based clinical practice through research, scholarly publications, and professional collaboration." },
    { name: "Edward Chang", credentials: "MD, FAAOS", role: "Steering Committee",
      title: "Orthopedic Surgeon and Director of Sports Medicine Research", institution: "Inova Health System", photo: "chang.jpg",
      bio: "Dr. Edward Chang is a board-certified orthopedic sports surgeon at Inova Health System. He serves as the Associate Program Director for the Inova Sports Medicine Fellowship and is an Assistant Professor of Medical Education at the University of Virginia School of Medicine. Additionally, Dr. Chang is an assistant team physician for the Washington Nationals and holds the Nader Endowed Director of Sports Medicine Research chair. His research focuses on surgical and rehabilitation factors that optimize return-to-play outcomes following ACL reconstruction." }
  ],

  workgroup: [
    { name: "Joseph Hart", credentials: "PhD, ATC", title: "Professor, Department of Orthopedics", institution: "University of North Carolina at Chapel Hill", photo: "hart.jpg" },
    { name: "Jeffrey Spang", credentials: "MD", title: "Associate Professor of Orthopaedic Surgery", institution: "University of North Carolina at Chapel Hill", photo: "spang.jpg" },
    { name: "Katherine Collins", credentials: "PhD", title: "Postdoctoral Researcher, Motion Science Institute", institution: "University of North Carolina at Chapel Hill", photo: "collins.jpg" },
    { name: "Shelby Baez", credentials: "PhD, ATC", title: "Assistant Professor, Motion Science Institute", institution: "University of North Carolina at Chapel Hill", photo: "baez.jpg" },
    { name: "Nicholas Giampetruzzi", credentials: "PT, MPT", title: "Lead Sports Physical Therapist", institution: "Connecticut Children's", photo: "giampetruzzi.jpg" },
    { name: "Cody Walker", credentials: "DAT, ATC, CSCS", title: "Supervisor of Sports Medicine", institution: "Arkansas Children's", photo: "walker.jpg",
      bio: "Cody Walker is the Supervisor of Sports Medicine at Arkansas Children’s Hospital and an adjunct faculty member in the Doctor of Athletic Training program at A.T. Still University. His research interests include anterior cruciate ligament reconstruction outcomes, return-to-sport decision-making, biomechanics, and the influence of psychological factors on rehabilitation outcomes. His clinical and research efforts focus on integrating objective functional assessments, patient-reported outcomes, and evidence-based rehabilitation practices to improve recovery and long-term outcomes in pediatric and adolescent athletes." },
    { name: "Theodore Ganley", credentials: "MD", title: "Pediatric Orthopedic Surgeon and Director of Sports Medicine", institution: "Children's Hospital of Philadelphia", photo: "ganley.jpg" },
    { name: "Elliot Greenberg", credentials: "DPT, PhD", title: "Assistant Professor and Sports Physical Therapist", institution: "Children's Hospital of Philadelphia", photo: "greenberg.jpg",
      bio: "Dr. Elliot Greenberg is a board certified orthopedic clinical specialist and researcher at the Children’s Hospital of Philadelphia, where he has been specializing in the care of youth athletes since 2008. He holds an academic appointment as an Assistant Professor in orthopedic surgery at the University of Pennsylvania Perelman School of Medicine. Elliot maintains an active clinical practice and research agenda focused on improving rehabilitation methods within youth athletes with a special interest in ACL reconstruction, patella instability, and overuse injuries." },
    { name: "Meredith Link", credentials: "PT, DPT, ATC, CSCS", title: "Physical Therapist", institution: "Children's Hospital of Philadelphia", photo: "link.jpg",
      bio: "Meredith Link joined the Sports Medicine and Performance Center physical therapy team with the Children's Hospital of Philadelphia in 2012. She has worked with athletes of all levels, focusing on acute and overuse injury management, post-operative rehabilitation, strength and conditioning, and return to sport training. Her special interests include injury prevention, community outreach, and guiding safe return to sport." },
    { name: "Rachel Cherelstein", credentials: "BS", title: "Medical Student", institution: "University of Miami", photo: "cherelstein.jpg" },
    { name: "Alexa Martinez", credentials: "PT, DPT, SCS, CSCS", title: "Supervisor, Physical Therapy Sports Health and Wellness", institution: "Nicklaus Children's Hospital", photo: "martinez.jpg",
      bio: "Alexa is a Board-Certified Clinical Specialist in Sports Physical Therapy and a Certified Strength and Conditioning Specialist. She is the Supervisor for PT Sports Health and Wellness at Nicklaus Children’s Hospital in Miami, FL and a Physical Therapy Educator at the University of Miami Miller School of Medicine Department of Physical Therapy in Coral Gables, FL. She currently develops, completes, and assists in research pertaining to movement screenings and ACL outcomes in adolescent athletes. She is an active member of the ARROW workgroup to facilitate research in adolescent ACL injury and rehabilitation. She has presented various research findings at the local and national level." },
    { name: "Henry Ellis", credentials: "MD", title: "Pediatric Orthopedic Surgeon; Medical Director, Clinical Research", institution: "Scottish Rite for Children", photo: "ellis.jpg" },
    { name: "Jacob Landers", credentials: "PT, DPT, OCS, CSCS", title: "Sports Physical Therapist", institution: "Scottish Rite for Children", photo: "landers.jpg",
      bio: "Full-time clinician with an interest in improving the outcomes of the ACL athletes I work with every day. Also serve as the Sports PT Residency Director at Scottish Rite for Children." },
    { name: "Sophia Ulman", credentials: "PhD", title: "Division Director, Movement Science Laboratory", institution: "Scottish Rite for Children", photo: "ulman.jpg" },
    { name: "Justin Blatchford", credentials: "PT", title: "Physical Therapist", institution: "Children's Nebraska", photo: "blatchford.jpg" },
    { name: "Terry Grindstaff", credentials: "PhD, PT, ATC", title: "Professor, School of Pharmacy and Health Professions", institution: "Creighton University", photo: "grindstaff.jpg" },
    { name: "Brooke Farmer", credentials: "MS, ATC", title: "Laboratory Manager, School of Pharmacy and Health Professions", institution: "Creighton University", photo: "farmer.jpg" },
    { name: "Chelsea Harrison", credentials: "PTA", title: "Research Coordinator", institution: "University of Missouri", photo: "harrison.jpg" },
    { name: "Richard Ma", credentials: "MD", title: "Orthopedic Surgeon, Orthopedic Sports Medicine", institution: "University of Missouri", photo: "ma.jpg" },
    { name: "Taylor Douthit", credentials: "PT, DPT, SCS, OCS, CSCS", title: "Physical Therapist", institution: "Children's Health", photo: "douthit.jpg" },
    { name: "Michael Saper", credentials: "DO, FAOAO, FAAOS, ATC, CSCS", title: "Pediatric Orthopedic Surgeon and Associate Professor", institution: "Seattle Children's", photo: "saper.jpg" },
    { name: "Kathryn Southall", credentials: "MS", title: "Doctoral Student", institution: "University of Virginia", photo: "southall.jpg",
      bio: "PhD student interested in the long term structural, functional, and psychological outcomes after ACLR" },
    { name: "Parth Sharma", title: "Clinical Research Coordinator", institution: "Inova Health System" },
    { name: "Chris Wong", credentials: "PT, DPT", title: "Physical Therapist", institution: "Seattle Children's", photo: "wong.jpg" }
  ],

  /* Affiliate members: collaborators listed separately from the workgroup.
     Same fields as `workgroup`; shown with their institution, not grouped. */
  affiliates: [
    { name: "Tom Birchmeier", credentials: "PhD, ATC", title: "Assistant Professor, Department of Kinesiology", institution: "University of North Carolina at Greensboro", photo: "birchmeier.jpg",
      bio: "Dr. Birchmeier is an assistant professor at the University of North Carolina Greensboro (UNCG) in the Department of Kinesiology. He worked clinically as an athletic trainer and strength coach for 5 years before pursuing a career in research and education. Dr. Birchmeier’s research program combines orthopedic rehabilitation with strength and conditioning principles to identify neuromuscular and biomechanical deficits and develop interventions to address them in patients with anterior cruciate ligament reconstructive (ACLR) surgery." },
    { name: "Caroline Lisee", credentials: "PhD, ATC", title: "Assistant Professor, Department of Kinesiology", institution: "University of Georgia", photo: "lisee.jpg",
      bio: "Caroline Lisee is the Director of the Orthopedic Health in Motion Laboratory and the Co-Director of the Biomechanics Laboratory at the University of Georgia. Her research interests include: 1) understanding and addressing barriers to aberrant knee joint loading development after musculoskeletal injury, 2) advancing in vivo assessments of knee joint health to assess OA development and progression, 3) determining mechanisms of OA pathogenesis and developing interventions to reduce the risk of disability and OA after musculoskeletal injury." },
    { name: "Hana Marmura", title: "Research Fellow", institution: "Boston Children's Hospital", photo: "marmura.jpg",
      bio: "Hana is a clinical researcher passionate about improving outcomes for sports medicine patients using a whole-person biopsychosocial approach. Her research focusses on understanding risk factors, patient reported outcomes, and psychological factors related to injury and recovery, and utilizing psychologically informed interventions to optimize physical and psychological wellbeing for patients after ACL injury and other sport-related injuries." },
    { name: "Xavier Thompson", credentials: "PhD, ATC", title: "Assistant Professor of Sports Science", institution: "Louisiana State University", photo: "thompson.jpg",
      bio: "Dr. Xavier Thompson is an Assistant Professor in the School of Kinesiology at Louisiana State University and Director of the S.T.R.I.P.E.S. Lab. He earned his bachelor’s degree in Athletic Training from The Ohio State University, his master’s degree from the University of Kentucky, and his PhD from the University of Virginia. His research focuses on the intersection of biomechanics, neuromuscular function, and neurocognition to better understand athletic injury risk, optimize rehabilitation, and enhance athletic performance. He is particularly interested in identifying modifiable factors that influence recovery and return to sport following anterior cruciate ligament injury." }
  ],

  /* Peer-reviewed papers. Each one gets its own page at papers/<slug>.html,
     built from these fields. `slug` is the page's file name (keep it once
     published). `date` is the online publication date (YYYY-MM-DD).
     `summary` is a short plain-language summary; `topics` are keywords.
     `links` can hold any of: doi, pubmed, pdf, url. Leave out `issue`
     if the journal has none. */
  publications: [
    {
      slug: "2026-marmura-readiness-profiles-acl",
      year: 2026,
      date: "2026-06-26",
      title: "Psychological and physical readiness profiles for return to sport in patients after anterior cruciate ligament reconstruction: an analysis of 822 patients",
      authors: "Marmura H, Spang J, Roman DP, Ulman S, Butler L, Walker C, Douthit T, Kuenze CM, Prati VV, Sachleben B, Phan L, LaPlante S, Pace L, Cage D, Roaten J, Abt J, Loveland D, Greenberg E, Link M, Ganley T, Weaver A, Giampetruzzi N, Farmer B, Grindstaff TL, Chang E, Cherelstein R, Grozier CD, Harkey M, Parmar A, Tolzman J, Martinez A, Landers J, Rucinski K, Harrison C, DeFroda S, Ma R, Kupperman N, Thompson X, Walaszek M, Cross K, Reiche E, Brinkman C, Birchmeier T, Hart JM, Baez SE, ARROW Group",
      journal: "Orthopaedic Journal of Sports Medicine",
      volume: "14",
      issue: "6",
      pages: "23259671261436441",
      links: { doi: "10.1177/23259671261436441", pubmed: "42367307" },
      summary: "Using 822 patients from the ARROW registry, this study grouped people after ACL reconstruction by whether they met psychological (ACL-RSI), quadriceps strength and hop-test criteria for returning to sport. For 69% of patients, psychological and physical readiness did not line up. The most common profile was psychologically ready and passing hop tests but not meeting the strength criterion. Older patients were more likely to meet neither, and male patients' readiness domains aligned more often than female patients'.",
      topics: ["ACL reconstruction", "return to sport", "psychological readiness", "ACL-RSI", "quadriceps strength", "hop testing", "ARROW registry"]
    },
    {
      slug: "2025-butler-kinesiophobia-readiness",
      year: 2025,
      date: "2025-10-10",
      title: "The relationship between psychological readiness to return to sport and kinesiophobia in teens and young adults after anterior cruciate ligament reconstruction",
      authors: "Butler L, Baez S, Walker C, Roman D, Douthit T, Kuenze C, Ulman S, ARROW",
      journal: "Frontiers in Psychology",
      volume: "16",
      pages: "1623398",
      links: { doi: "10.3389/fpsyg.2025.1623398", pubmed: "41143025" },
      summary: "Among 315 teens and young adults 6 to 12 months after ACL reconstruction, greater fear of movement (kinesiophobia) went with lower psychological readiness to return to sport in both age groups. Nearly half scored below the readiness threshold, and adults were about twice as likely as teens to report inadequate readiness. The results point to a need for rehabilitation that addresses psychological readiness.",
      topics: ["kinesiophobia", "psychological readiness", "ACL reconstruction", "adolescents", "return to sport", "ARROW registry"]
    },
    {
      slug: "2025-roman-acl-rsi-age-sex",
      year: 2025,
      date: "2025-07-17",
      title: "Age and sex differences in Anterior Cruciate Ligament–Return to Sport after Injury subscale scores of emotion, risk appraisal, and confidence after ACL reconstruction",
      authors: "Roman DP, Ulman S, Butler L, Walker C, Douthit T, Kuenze CM, Prati VV, Sachleben B, Phan L, LaPlante S, Pace L, Cage D, Roaten J, Abt J, Loveland D, Greenberg E, Link M, Ganley T, Weaver A, Giampetruzzi N, Farmer B, Grindstaff TL, Chang E, Cherelstein R, Grozier CD, Harkey M, Parmar A, Tolzman J, Martinez A, Landers J, Rucinski K, Harrison C, DeFroda S, Ma R, Kupperman N, Thompson X, Walaszek M, Cross K, Reiche E, Brinkman C, Birchmeier T, Hart JM, Baez S",
      journal: "Orthopaedic Journal of Sports Medicine",
      volume: "13",
      issue: "7",
      pages: "23259671251356273",
      links: { doi: "10.1177/23259671251356273", pubmed: "40687702" },
      summary: "In 154 patients 6 to 12 months after ACL reconstruction, teens reported higher overall psychological readiness and confidence on the ACL-RSI scale than young adults. Sex made no significant difference. Return-to-sport cutoffs drawn from adult data may not fit teen athletes, and the authors call for age- and sex-specific thresholds.",
      topics: ["ACL reconstruction", "ACL-RSI", "psychological readiness", "adolescents", "sex differences", "return to sport"]
    },
    {
      slug: "2025-weaver-graft-type-strength",
      year: 2025,
      date: "2025-05-12",
      title: "Isokinetic knee strength and patient-reported outcomes differ between graft types in adolescents after anterior cruciate ligament reconstruction: a multicenter study",
      authors: "Weaver AP, Kuenze CM, Roman D, Giampetruzzi N, Link M, Martinez A, Rucinski K, Kupperman N, Phan L, Prati VV, Walker C, Douthit T, Cage D, Abt J, Greenberg E, Ganley T, LaPlante S, Pace L, Farmer B, Grindstaff TL, Butler L, Chang E, Cherelstein R, Grozier CD, Harkey M, Parmar A, Landers J, Ulman S, Harrison C, DeFroda S, Ma R, Reiche E, Brinkman C, Birchmeier T, Baez S, Hart JM, Walaszek M, Cross K, Thompson X",
      journal: "Orthopaedic Journal of Sports Medicine",
      volume: "13",
      issue: "5",
      pages: "23259671251334143",
      links: { doi: "10.1177/23259671251334143", pubmed: "40364804" },
      summary: "In 522 adolescents about 8 months after ACL reconstruction, graft type was linked to strength and self-reported outcomes. Patients with patellar tendon or quadriceps tendon grafts had weaker quadriceps but stronger hamstrings than those with hamstring tendon grafts. Hamstring-graft patients reported better knee function and sport participation, and psychological readiness did not differ by graft.",
      topics: ["ACL reconstruction", "graft type", "quadriceps strength", "hamstring strength", "adolescents", "patient-reported outcomes"]
    },
    {
      slug: "2024-cherelstein-activity-level-quality-of-life",
      year: 2024,
      date: "2024-04-14",
      title: "Greater changes in self-reported activity level are associated with decreased quality of life in patients following an anterior cruciate ligament reconstruction",
      authors: "Cherelstein RE, Ulman S, Kuenze CM, Harkey MS, ARROW, Butler LS",
      journal: "Physical Therapy in Sport",
      volume: "67",
      pages: "149–154",
      links: { doi: "10.1016/j.ptsp.2024.04.002", pubmed: "38759381" },
      summary: "In 1,198 patients after ACL reconstruction, larger drops in activity level since before injury were linked to poorer knee-related quality of life. Each one-point larger decrease on the Tegner activity scale raised the odds of an unacceptable KOOS quality-of-life score by 52%. The effect was larger in adolescents than in adults.",
      topics: ["ACL reconstruction", "quality of life", "activity level", "Tegner", "KOOS", "adolescents"]
    },
    {
      slug: "2023-kuenze-reference-values-adolescents",
      year: 2023,
      date: "2023-01-23",
      title: "Age-, sex-, and graft-specific reference values from 783 adolescent patients at 5 to 7 months after ACL reconstruction: IKDC, Pedi-IKDC, KOOS, ACL-RSI, single-leg hop, and thigh strength",
      authors: "Kuenze C, Weaver A, Grindstaff TL, Ulman S, Norte GE, Roman DP, Giampetruzzi N, Lisee CM, Birchmeier T, Triplett A, Farmer B, Hopper H, Sherman DA, Ness BM, Collins K, Walaszek M, Baez SE, Harkey MS, Tulchin-Francis K, Ellis H, Wilson PL, Chang ES, Wilcox CL, Schorfhaar A, Shingles M, Hart JM",
      journal: "Journal of Orthopaedic & Sports Physical Therapy",
      volume: "53",
      issue: "4",
      pages: "194–201",
      links: { doi: "10.2519/jospt.2023.11389", pubmed: "36688716" },
      summary: "Using data from 783 adolescents aged 12 to 20 at five sites, 5 to 7 months after ACL reconstruction, this study reported reference values for common patient-reported outcomes (IKDC, Pedi-IKDC, KOOS and ACL-RSI), single-leg hop tests and isokinetic thigh strength. The values differed by age, sex and graft source, so comparing a patient with others of similar age, sex and graft may help clinicians guide rehabilitation and return to activity.",
      topics: ["ACL reconstruction", "reference values", "adolescents", "patient-reported outcomes", "hop testing", "thigh strength"]
    }
  ],

  /* Conference abstracts and posters that have been presented. Same shape
     as publications, with `meeting` instead of `journal`; `details` is the
     format (Poster, Podium, ...). No `slug`, so no page of their own. */
  abstracts: [
    { year: 2026,
      title: "Age-related differences in early osteoarthritis symptom prevalence after ACLR: findings from the ARROW Registry",
      authors: "Tolzman JE, Kuenze C, ARROW, Harkey MS",
      meeting: "ACSM Annual Meeting 2026, Salt Lake City, UT",
      details: "Poster" },
    { year: 2026,
      title: "Psychological and physical return-to-sport readiness profiles in patients after ACLR",
      authors: "Marmura H, Spang J, ARROW, Baez S",
      meeting: "ACSM Annual Meeting 2026, Salt Lake City, UT",
      details: "Poster (New Investigator Award)" },
    { year: 2026,
      title: "Trends in time to return-to-sport clearance following ACLR from 2015 to 2023: an ARROW study",
      authors: "Kuenze C, Butler L, Weaver A, Prati V, Chang E, Walaszek M, Ellis H, Wilson P, ARROW, Ulman S, et al.",
      meeting: "PRISM Annual Meeting 2026, Austin, TX",
      details: "Podium" },
    { year: 2026,
      title: "What is weight worth: the impact of high BMI on knee extension torque",
      authors: "Landers J, Ulman S, Prati V, ARROW, Thompson X",
      meeting: "ACL Research Retreat X",
      details: "Podium" },
    { year: 2026,
      title: "Association between change in BMI and patient-reported outcomes after ACLR",
      authors: "Butler L, Martinez A, Wright M, Roman D, Kuenze C, ARROW, Ulman S",
      meeting: "PRISM Annual Meeting 2026, Austin, TX",
      details: "Poster" },
    { year: 2025,
      title: "Childhood Opportunity does not influence ACL-RSI scores across the first year after ACLR: an ARROW study",
      authors: "Kuenze C, Walaszek MC, ARROW, Baez S",
      meeting: "PRISM Annual Meeting 2025, Columbus, OH",
      details: "Podium" },
    { year: 2025,
      title: "Age and sex differences in ACL-RSI subscale scores of emotion, risk appraisal, and confidence after ACLR",
      authors: "Roman DP, Ulman S, Butler L, Walker C, Douthit T, Kuenze C, ARROW, Baez S",
      meeting: "PRISM Annual Meeting 2025, Columbus, OH",
      details: "Poster" },
    { year: 2025,
      title: "Characteristics of adolescents and young adults with ACLR based on Childhood Opportunity Index",
      authors: "Walaszek MC, ARROW, Kuenze C",
      meeting: "PRISM Annual Meeting 2025, Columbus, OH",
      details: "Poster" },
    { year: 2025,
      title: "The relationship between psychological readiness to return to sport and kinesiophobia in adolescent and young adult athletes after ACLR",
      authors: "Butler L, Ulman S, Roman D, Walker C, Douthit T, Kuenze C, ARROW, Baez S",
      meeting: "PRISM Annual Meeting 2025, Columbus, OH",
      details: "Poster" },
    { year: 2025,
      title: "Isokinetic knee strength and patient-reported outcomes differ between ACLR graft types in adolescents",
      authors: "Weaver A, Thompson X, ARROW, Kuenze C",
      meeting: "PRISM Annual Meeting 2025, Columbus, OH",
      details: "Poster" },
    { year: 2025,
      title: "Isokinetic knee strength and patient-reported outcomes differ between ACLR graft types in adolescents",
      authors: "Weaver AP, Thompson X, ARROW, Kuenze C",
      meeting: "APTA Combined Sections Meeting 2025, Houston, TX",
      details: "Platform (Best Abstract Nominee)" },
    { year: 2025,
      title: "Age and sex differences in ACL-RSI subscale scores of emotion, risk appraisal, and confidence after ACLR",
      authors: "Roman DP, Ulman S, Butler L, Walker C, Douthit T, Kuenze C, ARROW, Baez S",
      meeting: "APTA Combined Sections Meeting 2025, Houston, TX",
      details: "Poster" },
    { year: 2025,
      title: "Physical activity and psychological readiness to return to sport after ACLR",
      authors: "Butler L, Ulman S, Roman D, Walker C, Douthit T, Kuenze C, ARROW, Baez S",
      meeting: "APTA Combined Sections Meeting 2025, Houston, TX",
      details: "Poster" },
    { year: 2025,
      title: "The relationship between psychological readiness to return to sport and kinesiophobia in adolescents and young adults after ACLR",
      authors: "Butler L, Ulman S, Roman D, Walker C, Douthit T, Kuenze C, ARROW, Baez S",
      meeting: "APTA Combined Sections Meeting 2025, Houston, TX",
      details: "Poster" },
    { year: 2025,
      title: "The relationship between Childhood Opportunity Index and strength outcomes 4-6 months after ACLR",
      authors: "Walaszek MC, ARROW, Kuenze C",
      meeting: "ACSM Annual Meeting 2025",
      details: "Poster" },
    { year: 2025,
      title: "Quadriceps versus bone-patellar tendon-bone autograft outcomes in young patients: an ARROW study",
      authors: "Cherelstein RE, Kuenze CM, DeFroda SF, ARROW, Chang ES",
      meeting: "AOSSM Annual Meeting 2025, Nashville, TN",
      details: "Podium" },
    { year: 2025,
      title: "Associations between PEDI-IKDC, hopping, and isokinetic torque in adolescents 6 to 12 months post-ACLR",
      authors: "Pradip K, Kuenze C, Weaver A, ARROW, Lisee C",
      meeting: "American Society of Biomechanics 2025, Pittsburgh, PA",
      details: "Poster" },
    { year: 2024,
      title: "Interactive reference value dashboard for performance-based and patient-reported outcome measures in adolescents and young adults with ACLR",
      authors: "Kuenze C, Weaver A, Grindstaff TL, Ulman S, Norte GE, Roman DP, et al., Hart JM",
      meeting: "PRISM Annual Meeting 2024, Anaheim, CA",
      details: "Podium" }
  ]
};
