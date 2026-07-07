const ML_ENGINE = {
  categories: ["SCIENCE", "COMMERCE", "ARTS", "GOV"],

  // Weights for [SCIENCE, COMMERCE, ARTS, GOV]
  knowledgeBase: {
    "10th": [
      { q: "Logic: Which of these would you rather build?", options: { A: "A Mobile App", B: "A Health Tracker", C: "A Trading Platform", D: "A Digital Artwork" }, weights: { A: [0.9, 0, 0, 0.1], B: [0.8, 0, 0, 0.2], C: [0, 1.0, 0, 0], D: [0, 0, 1.0, 0] } },
      { q: "Interest: What's your favorite subject?", options: { A: "Mathematics/Science", B: "Economics/Business", C: "History/Literature", D: "General Knowledge" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Aptitude: Solve: Find x if 2x + 5 = 15", options: { A: "5", B: "10", C: "7.5", D: "None" }, weights: { A: [1.0, 0.1, 0, 0.1] }, correct: 'A' },
      { q: "Legacy: I want to be known for...", options: { A: "Inventing new tech", B: "Successful Management", C: "Creative Excellence", D: "Serving the Nation" }, weights: { A: [1.0, 0, 0, 0], B: [0.1, 0.9, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Style: How do you solve problems?", options: { A: "Finding logic", B: "Financial balance", C: "Creative touch", D: "Discipline & Rules" }, weights: { A: [0.9, 0.1, 0, 0], B: [0.1, 0.9, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Hobby: What do you do in free time?", options: { A: "Puzzles/Science", B: "Stock Market/Budget", C: "Design/Social Media", D: "Sports/General Prep" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Environment: I prefer working in...", options: { A: "Laboratory/Tech Lab", B: "Modern Office", C: "Studio/Field", D: "Public Services" }, weights: { A: [1.0, 0, 0, 0], B: [0.2, 0.8, 0, 0], C: [0, 0.2, 0.8, 0], D: [0, 0, 0.2, 0.8] } },
      { q: "Scenario: You find a mistake. What do you do?", options: { A: "Debug/Engineer fix", B: "Correct the ledgers", C: "Redesign the concept", D: "Follow the protocol" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Motivation: What drives you?", options: { A: "Discovery", B: "Profit", C: "Expression", D: "Duty" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Logic Set: Complete: 1, 4, 9, 16, ...", options: { A: "20", B: "25", C: "30", D: "24" }, weights: { A: [1.0, 0.1, 0, 0.2] }, correct: 'B' }
    ],
    "12th": [
      { q: "Skill: I am best at...", options: { A: "Calculus & Science", B: "Finance & Accounts", C: "Arts & Law", D: "Sports & GK" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Ambition: My target is...", options: { A: "MNC / Innovation", B: "Prof. Certification", C: "Creative Agency", D: "Govt. Job / Defense" }, weights: { A: [1.0, 0, 0, 0], B: [0.1, 0.9, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Field: I want to excel in...", options: { A: "Engg. / Medical", B: "Finance / Mgmt.", C: "Law / Design", D: "Public Ops / Aviation" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Logic: Solve Find y: 3y - 9 = 21", options: { A: "10", B: "12", C: "30", D: "8" }, weights: { A: [1.0, 0.2, 0, 0.2] }, correct: 'A' },
      { q: "Ethics: In a crisis, I...", options: { A: "Find technical fault", B: "Audit the damage", C: "Negotiate/Design fix", D: "Implement command" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Environment: Working style?", options: { A: "Tech-Focused", B: "Business-Focused", C: "Value-Focused", D: "Action-Focused" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Interest: Which sounds more exciting?", options: { A: "Robotics/Pharma", B: "Taxation/Stocks", C: "Cinema/Courtroom", D: "Railway/Airforce" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Legacy: I will leave a mark as...", options: { A: "A Scientist/Engineer", B: "An Accountant/CEO", C: "A Lawyer/Artist", D: "A Proud Officer" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0.3, 0, 0.7, 0], D: [0, 0, 0, 1.0] } },
      { q: "Style: I love working with...", options: { A: "Hardware/Body", B: "Numbers/Data", C: "People/Visuals", D: "Rules/Authority" }, weights: { A: [1.0, 0, 0, 0], B: [0, 1.0, 0, 0], C: [0, 0, 1.0, 0], D: [0, 0, 0, 1.0] } },
      { q: "Logic Set: Complete: 5, 15, 45, ...", options: { A: "100", B: "135", C: "90", D: "60" }, weights: { B: [1.0, 0.3, 0.1, 0.2] }, correct: 'B' }
    ]
  },

  careerMap: {
    "SCIENCE": {
      title: "Science Stream Options",
      list: [
        { s: "B.Tech", f: "Bachelor of Technology" },
        { s: "B.E.", f: "Bachelor of Engineering" },
        { s: "MBBS", f: "Bachelor of Medicine and Bachelor of Surgery" },
        { s: "BDS", f: "Bachelor of Dental Surgery" },
        { s: "BAMS", f: "Bachelor of Ayurvedic Medicine and Surgery" },
        { s: "BHMS", f: "Bachelor of Homeopathic Medicine and Surgery" },
        { s: "B.Sc Nursing", f: "Bachelor of Science in Nursing" },
        { s: "B.Pharm", f: "Bachelor of Pharmacy" },
        { s: "BPT", f: "Bachelor of Physiotherapy" },
        { s: "B.Sc Agriculture", f: "Bachelor of Science in Agriculture" },
        { s: "B.Sc Biotech", f: "Bachelor of Science in Biotechnology" },
        { s: "B.Sc Forensic", f: "Bachelor of Science in Forensic Science" },
        { s: "BMLT", f: "Bachelor of Medical Lab Technology" },
        { s: "B.Arch", f: "Bachelor of Architecture" },
        { s: "BCA", f: "Bachelor of Computer Applications" },
        { s: "B.Sc IT", f: "Bachelor of Science in Information Technology" },
        { s: "Data Science", f: "Bachelor of Science in Data Science" }
      ],
      icon: "https://cdn.lordicon.com/qhviklyi.json"
    },
    "COMMERCE": {
      title: "Commerce Stream Options",
      list: [
        { s: "CA", f: "Chartered Accountancy" },
        { s: "CS", f: "Company Secretary" },
        { s: "CMA", f: "Cost and Management Accountant" },
        { s: "BBA", f: "Bachelor of Business Administration" },
        { s: "BMS", f: "Bachelor of Management Studies" },
        { s: "B.Com (Hons)", f: "Bachelor of Commerce (Honors)" },
        { s: "B.Sc Economics", f: "Bachelor of Science in Economics" },
        { s: "Actuarial Science", f: "Actuarial Science" }
      ],
      icon: "https://cdn.lordicon.com/whtovonw.json"
    },
    "ARTS": {
      title: "Arts & Humanities Options",
      list: [
        { s: "BA LLB", f: "Integrated Bachelor of Arts and Laws" },
        { s: "BBA LLB", f: "Integrated Bachelor of Business Administration and Laws" },
        { s: "BJMC", f: "Bachelor of Journalism and Mass Communication" },
        { s: "B.Des", f: "Bachelor of Design" },
        { s: "BA Psychology", f: "Bachelor of Arts in Psychology" },
        { s: "BA Sociology", f: "Bachelor of Arts in Sociology" },
        { s: "BA Pol Science", f: "Bachelor of Arts in Political Science" },
        { s: "BA English", f: "Bachelor of Arts in English Literature" },
        { s: "BHM", f: "Bachelor of Hotel Management" },
        { s: "Travel & Tourism", f: "Travel and Tourism Management" }
      ],
      icon: "https://cdn.lordicon.com/lomhpxqq.json"
    },
    "GOV": {
      title: "Professional & Govt. Options",
      list: [
        { s: "SSC CHSL", f: "Staff Selection Commission Combined Higher Secondary Level" },
        { s: "NDA", f: "National Defence Academy (Army, Navy, Air Force)" },
        { s: "RRB NTPC", f: "Railway Recruitment Board Non-Technical Popular Categories" },
        { s: "State Police", f: "State Police Services (Constable/Sub-Inspector)" },
        { s: "Digital Marketing", f: "Professional Digital Marketing Course" },
        { s: "UX/UI Design", f: "User Experience and User Interface Design" },
        { s: "Web Development", f: "Full Stack Web Development" },
        { s: "Animation", f: "Animation and Multimedia Course" },
        { s: "CPL", f: "Commercial Pilot License Training" },
        { s: "Cabin Crew", f: "Cabin Crew and Flight Attendant Management" }
      ],
      icon: "https://cdn.lordicon.com/kkvsybiw.json"
    }
  },

  train: function (marks, score, vector) {
    let bestMatch = "SCIENCE";
    let maxVal = -1;
    for (let cat in vector) {
      if (vector[cat] > maxVal) { maxVal = vector[cat]; bestMatch = cat; }
    }
    const accuracy = score / 10;
    const academicWeight = marks / 100;
    const confidence = Math.min(99, ((maxVal / 10) * 50) + (academicWeight * 30) + (accuracy * 20));

    return { category: bestMatch, confidence: confidence, data: this.careerMap[bestMatch] };
  }
};

// Global State
let currentQuestionsArr = [];
let currentStepIdx = 0;
let userVector = { SCIENCE: 0, COMMERCE: 0, ARTS: 0, GOV: 0 };
let userTypeStr = '';
let userMarksVal = 0;
let assessmentScore = 0;

window.startAssessment = function (type) {
  const marksInput = document.getElementById('userMarks');
  if (!marksInput || !marksInput.value) { alert("Please enter your marks first!"); return; }
  userMarksVal = parseInt(marksInput.value);
  userTypeStr = type;
  document.getElementById('typeSelection').style.display = 'none';
  document.getElementById('assessmentContainer').style.display = 'block';
  currentQuestionsArr = ML_ENGINE.knowledgeBase[type];
  currentStepIdx = 0;
  assessmentScore = 0;
  userVector = { SCIENCE: 0, COMMERCE: 0, ARTS: 0, GOV: 0 };
  showQuestion();
};

function showQuestion() {
  if (currentStepIdx < currentQuestionsArr.length) {
    const q = currentQuestionsArr[currentStepIdx];
    document.getElementById('questionText').innerText = q.q;
    let optionsHtml = '';
    for (let choice in q.options) {
      optionsHtml += `<button class="btn btn-outline" onclick="handleChoiceAnswer('${choice}')">${choice}) ${q.options[choice]}</button>`;
    }
    document.getElementById('optionsGrid').innerHTML = optionsHtml;
  } else {
    showResult();
  }
}

window.handleChoiceAnswer = function (choice) {
  const q = currentQuestionsArr[currentStepIdx];
  if (q.weights && q.weights[choice]) {
    const w = q.weights[choice];
    userVector.SCIENCE += w[0];
    userVector.COMMERCE += w[1];
    userVector.ARTS += w[2];
    userVector.GOV += w[3];
  }
  if (q.correct && choice === q.correct) { assessmentScore++; }
  currentStepIdx++;
  showQuestion();
};

function showResult() {
  const questionBox = document.getElementById('questionBox');
  const resultBox = document.getElementById('resultBox');
  if (questionBox) questionBox.style.display = 'none';
  if (resultBox) {
    resultBox.style.display = 'block';
    resultBox.innerHTML = `<div style="text-align:center; padding: 40px;"><div class="spinner" style="width:60px; height:60px; border:6px solid rgba(56, 189, 248, 0.2); border-top-color:#38bdf8; border-radius:50%; animation: spin 1s linear infinite; margin: 0 auto 20px;"></div><h4 class="brand-title">ML Model Training...</h4><p style="color:var(--muted); font-family: monospace;" id="trainingStatus">Extracting features...</p></div>`;
    const steps = ["Feature extraction...", "Weight adjustment...", "Boundary optimization...", "Finalizing vector..."];
    let stepCount = 0;
    const trainInt = setInterval(() => {
      if (stepCount < steps.length) { document.getElementById('trainingStatus').innerText = steps[stepCount++]; }
      else { clearInterval(trainInt); renderMLResults(resultBox); }
    }, 600);
  }
}

window.toggleCareerName = function (element, short, full) {
  const span = element.querySelector('.career-name');
  if (span.innerText === short) {
    span.innerText = full;
    element.style.borderColor = 'var(--accent-2)';
    element.style.background = '#f0f9ff';
  } else {
    span.innerText = short;
    element.style.borderColor = 'rgba(0,0,0,0.05)';
    element.style.background = 'white';
  }
}

function renderMLResults(container) {
  const prediction = ML_ENGINE.train(userMarksVal, assessmentScore, userVector);
  container.innerHTML = `
    <div class="fade-in">
      <div class="pill floating" style="background: #0f172a; color: white; display: flex; align-items:center; justify-content:center; gap: 15px; font-size: 1.2rem; padding: 15px; border-left: 5px solid var(--accent-2);">
        <lord-icon src="${prediction.data.icon}" trigger="loop" colors="primary:#ffffff" style="width:40px;height:40px"></lord-icon>
        Recommended: <strong>${prediction.data.title}</strong>
      </div>
      
      <div style="margin: 20px 0; background: rgba(56, 189, 248, 0.05); padding: 20px; border-radius: 15px; border: 1px solid rgba(56, 189, 248, 0.1);">
        <div style="display:flex; justify-content:space-between; margin-bottom: 10px;"><span>Model Confidence</span><strong>${prediction.confidence.toFixed(1)}%</strong></div>
        <div style="width:100%; height:8px; background:rgba(0,0,0,0.1); border-radius:4px; overflow:hidden;"><div style="width:${prediction.confidence}%; height:100%; background: linear-gradient(90deg, #38bdf8, #818cf8); border-radius:4px;"></div></div>
      </div>

      <div class="section">
        <h4>Top Match Pathways (Click to see full form)</h4>
        <div class="card-list" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          ${prediction.data.list.map(item => `
            <div class="mini-card" style="padding: 12px; background: white; border: 1px solid rgba(0,0,0,0.05); transition: all 0.3s ease; cursor:pointer;" onclick="toggleCareerName(this, '${item.s}', '${item.f}')">
              <span style="color:#0369a1; font-weight:700; display:flex; align-items:center; gap:8px;">
                <lord-icon src="https://cdn.lordicon.com/whtovonw.json" trigger="hover" style="width:20px;height:20px"></lord-icon>
                <span class="career-name">${item.s}</span>
              </span>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="margin-top: 30px; display:flex; gap: 10px;">
        <button class="btn btn-primary-glow" style="flex:1;" onclick="location.reload()">Re-assess Profile</button>
        <button class="btn btn-outline" style="flex:1;" onclick="window.print()">Download Report</button>
      </div>
    </div>
  `;
}

window.logout = function () { window.location = "index.html"; };
document.addEventListener('DOMContentLoaded', () => { });
