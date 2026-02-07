const interviewContainer = document.getElementById("interview-container");

// Full 2026-ready Q&A data
const interview2026 = [
  {
    question: "What is JavaScript?",
    content:
      "JavaScript is a high‑level, interpreted, dynamic programming language used to make web pages interactive. It runs in browsers and on servers (via Node.js). It supports things like DOM manipulation, event handling, async programming, and much more.\n\nNote: Originally created in 1995 by Brendan Eich in 10 days. Not related to Java — the name was for marketing.\n\nExample:\nconsole.log('Hello World');",
  },
  {
    question: "Difference Between Java and JavaScript",
    content: `Feature\tJava\tJavaScript
Type\tCompiled\tInterpreted
Use\tApps, software\tWeb pages, servers
Typing\tStrong static\tDynamic weak
Runs in\tJVM\tBrowser/Node

Note: JavaScript runs directly in browsers and doesn’t require a virtual machine like Java.`,
  },
  {
    question: "var vs let vs const",
    content:
      "var — function‑scoped, can be redeclared.\nlet — block‑scoped, updated but not redeclared.\nconst — block‑scoped, cannot be reassigned.\n\nExample:\nvar x = 10;\nlet y = 20;\nconst z = 30;\n\nNote: Prefer let and const. Avoid var in modern JS.",
  },
  {
    question: "Data Types in JavaScript",
    content:
      "Primitive: string, number, boolean, null, undefined, symbol.\nNon‑primitive: object, array, function.\n\nExample:\nlet name = 'Rahul';\nlet age = 22;\nlet isPassed = true;\n\nNote: Arrays and functions are objects in JavaScript.",
  },
  {
    question: "Difference Between == and ===",
    content:
      "== compares value (type coercion allowed).\n=== compares value + type (strict).\n\nExample:\n5 == '5';  // true\n5 === '5'; // false\n\nNote: Always prefer === for accuracy.",
  },
  {
    question: "What is NaN, null, undefined?",
    content:
      "NaN: Not a Number (invalid numeric computation).\nnull: intentionally no value.\nundefined: variable declared but not assigned.\n\nExample:\nlet a;\nconsole.log(a); // undefined",
  },
  {
    question: "What are Functions?",
    content:
      "Functions are reusable blocks of code that perform tasks or return values.\n\nExample:\nfunction add(a,b){ return a+b; }\n\nNote: Functions help modularize and reuse logic.",
  },
  {
    question: "Function Declaration vs Function Expression",
    content:
      "Declaration: Named function always hoisted.\nfunction foo() {}\n\nExpression: Function stored in variable.\nconst foo = function() {};\n\nNote: Expressions are not hoisted the same way declarations are.",
  },
  {
    question: "What is Arrow Function?",
    content:
      "Shorter function syntax that inherits this from parent scope.\n\nExample:\nconst add = (a,b) => a+b;\n\nNote: Arrow functions do NOT have their own this.",
  },
  {
    question: "What is Closure?",
    content:
      "Closure is a function that remembers variables from its outer function even after that function has finished.\n\nExample:\nfunction outer() {\n  let count = 0;\n  return function(){\n    count++;\n    console.log(count);\n  }\n}",
  },
  {
    question: "What is this Keyword?",
    content:
      "this refers to the object that calls the function.\n\nExample:\nconst user = { name: 'Rahul', show(){ console.log(this.name); } };\n\nNote: In arrow functions, this is inherited from parent.",
  },
  {
    question: "call(), apply(), bind()",
    content:
      "call() — pass arguments one by one.\napply() — pass arguments as array.\nbind() — returns a bound function.\n\nExample:\ngreet.call(user, 'Mumbai');\ngreet.apply(user, ['Delhi']);\nconst f = greet.bind(user);",
  },
  {
    question: "What is Hoisting?",
    content:
      "Hoisting moves variable/function declarations to the top before execution.\n\nExample:\nconsole.log(a); // undefined\nvar a = 10;\n\nNote: let and const are hoisted but not initialized.",
  },
  {
    question: "What is Scope?",
    content:
      "Global Scope: Accessible anywhere.\nFunction Scope: var inside function.\nBlock Scope: let/const inside {}.",
  },
  {
    question: "Event Loop",
    content:
      "JS handles asynchronous code (promises, timers) using an event loop that processes tasks after the call stack clears.\n\nExample:\nconsole.log('Start');\nsetTimeout(()=>console.log('End'),0);\nconsole.log('Continue');",
  },
  {
    question: "What are Promises?",
    content:
      "Promise represents future result of async operation.\n\nExample:\nlet p = new Promise((resolve, reject)=>resolve('Done'));\n\nNote: Use .then() and .catch() to handle.",
  },
  {
    question: "async / await",
    content:
      "Simplifies promise syntax.\n\nExample:\nasync function getData(){\n  let res = await fetch(url);\n  let data = await res.json();\n}",
  },
  {
    question: "What is DOM?",
    content:
      "Document Object Model — tree‑like representation of HTML.\n\nExample:\ndocument.getElementById('btn').addEventListener('click', ()=>{});",
  },
  {
    question: "getElementById vs querySelector",
    content:
      "getElementById — selects by ID.\nquerySelector — selects first matching CSS selector.",
  },
  {
    question: "Event Bubbling vs Delegation",
    content:
      "Bubbling: Event propagates up from child → parent.\nDelegation: Attach listener to parent for many child elements.",
  },
  {
    question: "LocalStorage vs SessionStorage",
    content:
      "LocalStorage — persists until manually deleted.\nSessionStorage — lasts only for browser/tab session.",
  },
  {
    question: "What is JSON?",
    content:
      "JSON (JavaScript Object Notation) is a lightweight format to store/share data.\n\nExample:\n{'name':'Rahul','age':22}",
  },
  {
    question: "Arrow Function vs Normal Function",
    content: "Feature\tArrow\tNormal\nthis\tInherited\tOwn\narguments\tNo\tYes",
  },
  {
    question: "What is Callback?",
    content: "Function passed as argument to another function.",
  },
  {
    question: "What is REST API?",
    content:
      "A style to communicate between client and server using HTTP requests.",
  },
  {
    question: "Practical: Remove duplicates from array",
    content: "let unique = [...new Set(arr)];",
  },
  {
    question: "Practical: Fetch API data",
    content:
      "fetch(url)\n  .then(res => res.json())\n  .then(data => console.log(data));",
  },
  {
    question: "Practical: event.preventDefault()",
    content: "Stops a default action (e.g., form submit or link click).",
  },
];

// Render all Q&A dynamically in accordion style
interview2026.forEach((q, index) => {
  const div = document.createElement("div");
  div.classList.add("chapter");

  // Title button
  const btn = document.createElement("button");
  btn.classList.add("chapter-title");
  btn.textContent = `Q${index + 1}: ${q.question}`;

  // Content div
  const content = document.createElement("div");
  content.classList.add("chapter-content");
  content.style.display = "none"; // collapsed by default

  // Convert newlines to <br> or <pre> for code
  const contentHTML = q.content
    .split("\n")
    .map((line) => {
      if (
        line.includes("console.") ||
        line.includes("function") ||
        line.includes("let ") ||
        line.includes("return") ||
        line.includes("fetch") ||
        line.includes("{") ||
        line.includes("}")
      ) {
        return `<pre><code>${line}</code></pre>`;
      } else {
        return `<p>${line}</p>`;
      }
    })
    .join("");

  content.innerHTML = contentHTML;
  div.appendChild(btn);
  div.appendChild(content);
  interviewContainer.appendChild(div);
});

// Accordion toggle
document.querySelectorAll(".chapter-title").forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    content.style.display =
      content.style.display === "block" ? "none" : "block";
  });
});
