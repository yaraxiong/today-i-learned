//console.log("Hello World!");
const initialFacts = [
  {
    id: 1,
    text: "React is being developed by Meta (formerly facebook)",
    source: "https://opensource.fb.com/",
    category: "technology",
    votesInteresting: 24,
    votesMindblowing: 9,
    votesFalse: 4,
    createdIn: 2021,
  },
  {
    id: 2,
    text: "Millennial dads spend 3 times as much time with their kids than their fathers spent with them. In 1982, 43% of fathers had never changed a diaper. Today, that number is down to 3%",
    source:
      "https://www.mother.ly/parenting/millennial-dads-spend-more-time-with-their-kids",
    category: "society",
    votesInteresting: 11,
    votesMindblowing: 2,
    votesFalse: 0,
    createdIn: 2019,
  },
  {
    id: 3,
    text: "Lisbon is the capital of Portugal",
    source: "https://en.wikipedia.org/wiki/Lisbon",
    category: "society",
    votesInteresting: 8,
    votesMindblowing: 3,
    votesFalse: 1,
    createdIn: 2015,
  },
];

function calcFactAge(year) {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  if (age >= 0) return age;
  else return `Impossible year.Year needs to  be less or equal ${currentYear}`;
}

const CATEGORIES = [
  { name: "technology", color: "#3b82f6" },
  { name: "science", color: "#16a34a" },
  { name: "finance", color: "#ef4444" },
  { name: "society", color: "#eab308" },
  { name: "entertainment", color: "#db2777" },
  { name: "health", color: "#14b8a6" },
  { name: "history", color: "#f97316" },
  { name: "news", color: "#8b5cf6" },
];

const btn = document.querySelector(".btn-open");
const form = document.querySelector(".fact-form");
const factsList = document.querySelector(".facts-list");

factsList.innerHTML = "";
//load data from Supabase
loadFacts();

async function loadFacts() {
  const res = await fetch(
    "https://njonadefrxrbamqcbynj.supabase.co/rest/v1/facts",
    {
      headers: {
        apikey:
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5qb25hZGVmcnhyYmFtcWNieW5qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1NTM4ODMsImV4cCI6MjA4OTEyOTg4M30.Kxzv0Y7iuZwJ3cwV8BcQP-BcVNZp0ZckIVlh-CPOjzg",
        authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5qb25hZGVmcnhyYmFtcWNieW5qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1NTM4ODMsImV4cCI6MjA4OTEyOTg4M30.Kxzv0Y7iuZwJ3cwV8BcQP-BcVNZp0ZckIVlh-CPOjzg",
      },
    },
  );
  const data = await res.json();
  console.log(data);
  const filteredData = data.filter((fact) => fact.category === "technology");

  createFactsList(filteredData);
}

function createFactsList(dataArray) {
  const htmlArr = dataArray.map(
    (fact) => `<li class="fact">${fact.text}
  <p>
              <a
                  class="source"
                  href="${fact.source}"
                  target="_blank"
                  >(Source)</a
                >
              </p>
              <span class="tag" style="background-color:${CATEGORIES.find((cat) => cat.name === fact.category).color}
                >"${fact.category}</span
              >
  </li>`,
  );

  //console.log(htmlArr);
  const html = htmlArr.join("");
  factsList.insertAdjacentHTML("afterbegin", html);
}
//factsList.insertAdjacentHTML("afterbegin", "<li>Jonas</li>");
//factsList.insertAdjacentHTML("afterbegin", "<li>Mike</li>");

btn.addEventListener("click", function () {
  if (form.classList.contains("hidden")) {
    form.classList.remove("hidden");
    btn.textContent = "close";
  } else {
    form.classList.add("hidden");
    btn.textContent = "share a fact";
  }
});
console.log([7, 64, 6, -23].filter((el) => el > 10));
/*
const text = "Lisbon"; 
let votesInteresting = 23;
let votesMindblowing = 5;

votesInteresting = votesInteresting + 1;
console.log(votesInteresting);*/

/*
function calcFactAge(year) {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  if (age >= 0) return age;
  else return `Impossible year.Year needs to  be less or equal ${currentYear}`;
}

const age1 = calcFactAge(2015);
console.log(age1);
console.log(calcFactAge(2020));
console.log(calcFactAge(2022));

const calcFactAge2 = (year) =>
  year <= new Date().getFullYear()
    ? new Date().getFullYear() - year
    : `Impossible year.Year needs to be less or equal ${new Date().getFullYear()}`;

    */

/*
const text = "Lisbon";
let votesInteresting = 23;
let votesMindblowing = 5;

const str = `The current fact is ${text}`;
console.log(str);
*/
/*
const fact = ["Lisbon", 2015, true];
console.log(fact);
console.log(fact[2]);
console.log(fact.length);
const [text, createdIn] = fact;
console.log(createdIn);

const newFact = [fact, "society"];
console.log(newFact);

const factobj = {
  text: "Lisbon",
  category: "society",
  createdIn: 2015,
  isCorrect: true,
  createSummary: function () {
    return `The fact "${
      this.text
    }"is from the category ${this.category.toUpperCase()}`;
  },
};

console.log(factobj.text);
console.log(factobj["text"]);

const { category, isCorrect } = factobj;
console.log(category);
console.log(factobj.createSummary());

[2, 4, 6, 8].forEach(function (el) {
  console.log(el);
});

// const times10 = [2, 4, 6, 8].map(function (el) {
//   return el * 10;
// });

const times10 = [2, 4, 6, 8].map((el) => el * 10);

console.log(times10);

const CATEGORIES = [
  { name: "technology", color: "#3b82f6" },
  { name: "science", color: "#16a34a" },
  { name: "finance", color: "#ef4444" },
  { name: "society", color: "#eab308" },
  { name: "entertainment", color: "#db2777" },
  { name: "health", color: "#14b8a6" },
  { name: "history", color: "#f97316" },
  { name: "news", color: "#8b5cf6" },
];

const allcategories = CATEGORIES.map((el) => el.color);
console.log(allcategories);

const initialFacts = [
  {
    id: 1,
    text: "React is being developed by Meta (formerly facebook)",
    source: "https://opensource.fb.com/",
    category: "technology",
    votesInteresting: 24,
    votesMindblowing: 9,
    votesFalse: 4,
    createdIn: 2021,
  },
  {
    id: 2,
    text: "Millennial dads spend 3 times as much time with their kids than their fathers spent with them. In 1982, 43% of fathers had never changed a diaper. Today, that number is down to 3%",
    source:
      "https://www.mother.ly/parenting/millennial-dads-spend-more-time-with-their-kids",
    category: "society",
    votesInteresting: 11,
    votesMindblowing: 2,
    votesFalse: 0,
    createdIn: 2019,
  },
  {
    id: 3,
    text: "Lisbon is the capital of Portugal",
    source: "https://en.wikipedia.org/wiki/Lisbon",
    category: "society",
    votesInteresting: 8,
    votesMindblowing: 3,
    votesFalse: 1,
    createdIn: 2015,
  },
];

function calcFactAge(year) {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  if (age >= 0) return age;
  else return `Impossible year.Year needs to  be less or equal ${currentYear}`;
}

const factAges = initialFacts.map((el) => calcFactAge(el.createdIn));
console.log(factAges);
console.log(factAges.join("-"));
*/
