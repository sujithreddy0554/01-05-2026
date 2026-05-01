const quizSets = [

[
{q:"Capital of Telangana?", options:["Hyderabad","Warangal","Karimnagar","Nizamabad"], answer:0},
{q:"Capital of Maharashtra?", options:["Pune","Mumbai","Nagpur","Nashik"], answer:1},
{q:"Capital of Karnataka?", options:["Mysore","Bangalore","Hubli","Mangalore"], answer:1},
{q:"Capital of Tamil Nadu?", options:["Madurai","Chennai","Coimbatore","Salem"], answer:1},
{q:"Capital of Gujarat?", options:["Ahmedabad","Surat","Gandhinagar","Rajkot"], answer:2},
{q:"Capital of Rajasthan?", options:["Jaipur","Udaipur","Jodhpur","Ajmer"], answer:0},
{q:"Capital of West Bengal?", options:["Kolkata","Darjeeling","Howrah","Durgapur"], answer:0},
{q:"Capital of Kerala?", options:["Kochi","Thiruvananthapuram","Kozhikode","Kannur"], answer:1},
{q:"Capital of Uttar Pradesh?", options:["Kanpur","Lucknow","Agra","Varanasi"], answer:1},
{q:"Capital of Bihar?", options:["Gaya","Patna","Muzaffarpur","Bhagalpur"], answer:1}
],

[
{q:"Festival of lights in India?", options:["Holi","Diwali","Eid","Christmas"], answer:1},
{q:"Festival of colors?", options:["Diwali","Holi","Pongal","Onam"], answer:1},
{q:"Harvest festival of Tamil Nadu?", options:["Baisakhi","Pongal","Onam","Lohri"], answer:1},
{q:"Famous festival of Kerala?", options:["Durga Puja","Onam","Navratri","Ganesh Chaturthi"], answer:1},
{q:"Festival celebrated after Ramadan?", options:["Eid","Christmas","Holi","Diwali"], answer:0},
{q:"Festival for Lord Ganesha?", options:["Ganesh Chaturthi","Janmashtami","Navratri","Rath Yatra"], answer:0},
{q:"Festival of Punjab harvest?", options:["Lohri","Baisakhi","Onam","Pongal"], answer:1},
{q:"Festival for Goddess Durga?", options:["Navratri","Holi","Diwali","Eid"], answer:0},
{q:"Festival celebrating birth of Krishna?", options:["Ram Navami","Janmashtami","Diwali","Holi"], answer:1},
{q:"Festival of lights in Kerala?", options:["Onam","Vishu","Diwali","Pongal"], answer:2}
],

[
{q:"State animal of Andhra Pradesh?", options:["Blackbuck","Tiger","Elephant","Lion"], answer:0},
{q:"State animal of Telangana?", options:["Spotted Deer","Blackbuck","Tiger","Leopard"], answer:1},
{q:"State animal of Karnataka?", options:["Elephant","Tiger","Lion","Deer"], answer:0},
{q:"State animal of Gujarat?", options:["Lion","Tiger","Elephant","Leopard"], answer:0},
{q:"State animal of Kerala?", options:["Elephant","Tiger","Monkey","Deer"], answer:0},
{q:"State animal of Rajasthan?", options:["Camel","Tiger","Lion","Horse"], answer:0},
{q:"State animal of West Bengal?", options:["Elephant","Tiger","Leopard","Deer"], answer:1},
{q:"State animal of Uttar Pradesh?", options:["Swamp Deer","Tiger","Lion","Elephant"], answer:0},
{q:"State animal of Bihar?", options:["Bull","Tiger","Lion","Elephant"], answer:0},
{q:"State animal of Madhya Pradesh?", options:["Barasingha","Tiger","Elephant","Leopard"], answer:0}
]

];

let currentSetIndex = 0;
let currentSet = [];
let current = 0;
let score = 0;

const quizDiv = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const nextFiveBtn = document.getElementById("nextFiveBtn");
const submitBtn = document.getElementById("submitBtn");
const nextSetBtn = document.getElementById("nextSetBtn");

function startQuiz(setIndex) {
  currentSetIndex = setIndex;
  currentSet = quizSets[setIndex];
  current = 0;
  score = 0;

  document.getElementById("setSelection").style.display = "none";
  nextBtn.style.display = "inline-block";
  nextFiveBtn.style.display = "none";
  submitBtn.style.display = "none";
  nextSetBtn.style.display = "none";

  loadQuestion();
}

function loadQuestion() {
  const q = currentSet[current];

  quizDiv.innerHTML = `
    <h3>Q${current + 1}: ${q.q}</h3>
    <div class="options">
      ${q.options.map((opt, i) => `
        <label class="option-item">
          <input type="radio" name="option" value="${i}"> ${opt}
        </label>
      `).join("")}
    </div>
  `;
}

function checkAnswer() {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert("Select an answer!");
    return false;
  }

  if (parseInt(selected.value) === currentSet[current].answer) {
    score++;
  }
  return true;
}

nextBtn.addEventListener("click", () => {
  if (!checkAnswer()) return;

  current++;

  if (current === 5) {
    nextBtn.style.display = "none";
    nextFiveBtn.style.display = "inline-block";
    quizDiv.innerHTML = "<h3>✅ First 5 Questions Completed</h3>";
    return;
  }

  if (current === 10) {
    nextBtn.style.display = "none";
    submitBtn.style.display = "inline-block";
    quizDiv.innerHTML = "<h3>🎯 All Questions Completed</h3>";
    return;
  }

  loadQuestion();
});

nextFiveBtn.addEventListener("click", () => {
  nextFiveBtn.style.display = "none";
  nextBtn.style.display = "inline-block";
  loadQuestion();
});

submitBtn.addEventListener("click", () => {
  document.getElementById("finalScore").innerText =
    `Your Score: ${score} / 10`;

  document.getElementById("popup").style.display = "flex";

  if (currentSetIndex < quizSets.length - 1) {
    nextSetBtn.style.display = "inline-block";
  }
});

nextSetBtn.addEventListener("click", () => {
  document.getElementById("popup").style.display = "none";
  startQuiz(currentSetIndex + 1);
});

function closePopup() {
  document.getElementById("popup").style.display = "none";
}