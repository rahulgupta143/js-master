const mcqContainer = document.getElementById("mcq-container");

const mcqs = [
  {
    question: "JavaScript was created in which year?",
    options: ["1990", "1995", "2000", "2005"],
    answer: "1995",
  },
  {
    question: "JavaScript is ______ language?",
    options: ["Compiled", "Interpreted", "Assembly", "None"],
    answer: "Interpreted",
  },
  {
    question: "Who is the creator of JavaScript?",
    options: [
      "James Gosling",
      "Brendan Eich",
      "Bjarne Stroustrup",
      "Linus Torvalds",
    ],
    answer: "Brendan Eich",
  },
  {
    question: "`var` is ______ scoped.",
    options: ["Block", "Function", "Global only", "Local"],
    answer: "Function",
  },
  {
    question: "`let` is ______ scoped.",
    options: ["Block", "Function", "Global", "None"],
    answer: "Block",
  },
  {
    question: "`const` variable can be reassigned?",
    options: ["Yes", "No", "Sometimes", "Only in functions"],
    answer: "No",
  },
  {
    question: "Primitive data types include ______.",
    options: ["Array", "Object", "Number, String, Boolean", "Function"],
    answer: "Number, String, Boolean",
  },
  {
    question: "Non-primitive data types include ______.",
    options: ["Number", "Object and Array", "Boolean", "Null"],
    answer: "Object and Array",
  },
  {
    question: "Difference between `==` and `===`?",
    options: [
      "Both same",
      "`==` compares value only, `===` compares value and type",
      "`===` is faster only",
      "None",
    ],
    answer: "`==` compares value only, `===` compares value and type",
  },
  {
    question: "What is `NaN`?",
    options: ["Not a Number", "Null", "Not Assigned", "None"],
    answer: "Not a Number",
  },
  {
    question: "Normal function has its own ______.",
    options: ["this", "arguments", "variables", "None"],
    answer: "this",
  },
  {
    question: "Arrow function inherits ______.",
    options: ["this", "arguments", "scope", "None"],
    answer: "this",
  },
  {
    question: "Function declaration syntax?",
    options: [
      "function fn(){}",
      "const fn = function(){}",
      "fn:function(){}",
      "None",
    ],
    answer: "function fn(){}",
  },
  {
    question: "Function expression syntax?",
    options: [
      "function fn(){}",
      "const fn = function(){}",
      "fn:function(){}",
      "None",
    ],
    answer: "const fn = function(){}",
  },
  {
    question: "Closure is used to ______.",
    options: [
      "Remember outer function variables",
      "Global variables",
      "Block variables",
      "None",
    ],
    answer: "Remember outer function variables",
  },
  {
    question: "IIFE is executed ______.",
    options: ["Immediately", "Later", "Never", "Optional"],
    answer: "Immediately",
  },
  {
    question: "Return statement is used to ______.",
    options: ["Exit function", "Start function", "Loop", "None"],
    answer: "Exit function",
  },
  {
    question: "Arguments object is available in ______.",
    options: ["Arrow function", "Normal function", "Global scope", "None"],
    answer: "Normal function",
  },
  {
    question: "Arrow functions cannot be used as ______.",
    options: ["Callbacks", "Constructors", "Event handlers", "Array methods"],
    answer: "Constructors",
  },
  {
    question: "Lexical scoping means ______.",
    options: [
      "Variables determined by code location",
      "Variables determined by runtime",
      "Dynamic variables",
      "None",
    ],
    answer: "Variables determined by code location",
  },
  {
    question: "Object in JS is defined using ______.",
    options: ["[]", "{}", "{}", "()"],
    answer: "{}",
  },
  {
    question: "Object properties are ______.",
    options: ["Functions", "Data values", "Arrays", "Events"],
    answer: "Data values",
  },
  {
    question: "Object methods are ______.",
    options: ["Functions inside object", "Data", "Variables", "Arrays"],
    answer: "Functions inside object",
  },
  {
    question: "Array method `push()` adds element at ______.",
    options: ["Start", "End", "Middle", "None"],
    answer: "End",
  },
  {
    question: "Array method `pop()` removes element from ______.",
    options: ["Start", "End", "Middle", "None"],
    answer: "End",
  },
  {
    question: "Array method `shift()` removes element from ______.",
    options: ["Start", "End", "Middle", "None"],
    answer: "Start",
  },
  {
    question: "Array method `unshift()` adds element at ______.",
    options: ["Start", "End", "Middle", "None"],
    answer: "Start",
  },
  {
    question: "Array method `map()` is used for ______.",
    options: ["Iteration", "Filtering", "Transformation", "Sorting"],
    answer: "Transformation",
  },
  {
    question: "Array method `filter()` is used to ______.",
    options: [
      "Remove elements not matching condition",
      "Add elements",
      "Change array length",
      "None",
    ],
    answer: "Remove elements not matching condition",
  },
  {
    question: "Array method `reduce()` is used to ______.",
    options: [
      "Sum/aggregate array values",
      "Transform array",
      "Filter array",
      "None",
    ],
    answer: "Sum/aggregate array values",
  },
  {
    question: "Destructuring can be done on ______.",
    options: ["Array", "Object", "String", "None"],
    answer: "Array",
  },
  {
    question: "Spread operator is represented by ______.",
    options: ["&", "...", "*", "None"],
    answer: "...",
  },
  {
    question: "Rest parameter is used to ______.",
    options: [
      "Expand array",
      "Collect arguments into array",
      "Reduce array",
      "None",
    ],
    answer: "Collect arguments into array",
  },
  {
    question: "Object destructuring is used to extract ______.",
    options: ["Keys", "Values", "Both", "None"],
    answer: "Both",
  },
  {
    question: "Array destructuring assigns values to ______.",
    options: ["Variables", "Functions", "Objects", "None"],
    answer: "Variables",
  },
  {
    question: "Objects are mutable in JS?",
    options: ["Yes", "No", "Sometimes", "None"],
    answer: "Yes",
  },
  {
    question: "Arrays are mutable in JS?",
    options: ["Yes", "No", "Only const arrays", "None"],
    answer: "Yes",
  },
  {
    question: "Object.keys(obj) returns ______.",
    options: ["Array of values", "Array of keys", "Object itself", "None"],
    answer: "Array of keys",
  },
  {
    question: "Object.values(obj) returns ______.",
    options: ["Array of values", "Array of keys", "Object", "None"],
    answer: "Array of values",
  },
  {
    question: "Object.entries(obj) returns ______.",
    options: ["Key-value pairs as array", "Keys only", "Values only", "None"],
    answer: "Key-value pairs as array",
  },
  {
    question: "`var` variables are hoisted as ______.",
    options: ["undefined", "0", "null", "Error"],
    answer: "undefined",
  },
  {
    question: "`let` and `const` are hoisted but in ______.",
    options: [
      "Global scope",
      "Temporal Dead Zone",
      "Function scope",
      "Block scope",
    ],
    answer: "Temporal Dead Zone",
  },
  {
    question: "Lexical scope refers to ______.",
    options: [
      "Variables determined at runtime",
      "Variables determined by code location",
      "Dynamic variables",
      "Global variables",
    ],
    answer: "Variables determined by code location",
  },
  {
    question: "`this` keyword refers to ______.",
    options: [
      "Global object",
      "Object calling the function",
      "Parent function",
      "All of these",
    ],
    answer: "Object calling the function",
  },
  {
    question: "call() method is used to ______.",
    options: [
      "Call a function with a specific `this`",
      "Create a new object",
      "Bind variables",
      "None",
    ],
    answer: "Call a function with a specific `this`",
  },
  {
    question: "apply() method differs from call() in ______.",
    options: [
      "Arguments passed as array",
      "Arguments passed individually",
      "No difference",
      "Both create new function",
    ],
    answer: "Arguments passed as array",
  },
  {
    question: "bind() method ______.",
    options: [
      "Returns a new function with bound `this`",
      "Calls function immediately",
      "Executes asynchronously",
      "None",
    ],
    answer: "Returns a new function with bound `this`",
  },
  {
    question: "Event bubbling means ______.",
    options: [
      "Event moves from parent to child",
      "Event moves from child to parent",
      "Event captured only once",
      "None",
    ],
    answer: "Event moves from child to parent",
  },
  {
    question: "Event delegation is useful for ______.",
    options: [
      "Attaching listener to multiple children",
      "Removing events",
      "Styling DOM elements",
      "None",
    ],
    answer: "Attaching listener to multiple children",
  },
  {
    question: "setTimeout() executes code ______.",
    options: ["After specified delay", "Immediately", "Repeatedly", "Never"],
    answer: "After specified delay",
  },
  {
    question: "setInterval() executes code ______.",
    options: ["Once", "Repeatedly at intervals", "Never", "Immediately"],
    answer: "Repeatedly at intervals",
  },
  {
    question: "clearInterval() is used to ______.",
    options: [
      "Stop setInterval",
      "Stop setTimeout",
      "Start interval",
      "Pause function",
    ],
    answer: "Stop setInterval",
  },
  {
    question: "clearTimeout() is used to ______.",
    options: [
      "Stop setInterval",
      "Stop setTimeout",
      "Start timeout",
      "Pause function",
    ],
    answer: "Stop setTimeout",
  },
  {
    question: "Promise represents ______.",
    options: [
      "Pending asynchronous operation",
      "Synchronous function",
      "Event listener",
      "Variable",
    ],
    answer: "Pending asynchronous operation",
  },
  {
    question: "Promise has how many states?",
    options: ["1", "2", "3", "4"],
    answer: "3",
  },
  {
    question: "The three states of Promise are ______.",
    options: [
      "Pending, Resolved, Rejected",
      "Start, Done, Fail",
      "Init, Success, Error",
      "None",
    ],
    answer: "Pending, Resolved, Rejected",
  },
  {
    question: "async/await is used to ______.",
    options: [
      "Write asynchronous code like synchronous",
      "Make function synchronous",
      "Stop execution",
      "Bind `this`",
    ],
    answer: "Write asynchronous code like synchronous",
  },
  {
    question: "fetch() is used for ______.",
    options: [
      "API calls",
      "DOM manipulation",
      "Styling",
      "Variable declaration",
    ],
    answer: "API calls",
  },
  {
    question: "JSON.parse() is used to ______.",
    options: [
      "Convert string to object",
      "Convert object to string",
      "Create new object",
      "None",
    ],
    answer: "Convert string to object",
  },
  {
    question: "JSON.stringify() is used to ______.",
    options: [
      "Convert object to string",
      "Convert string to object",
      "Create new object",
      "None",
    ],
    answer: "Convert object to string",
  },
  {
    question: "DOM stands for ______.",
    options: [
      "Document Object Model",
      "Data Object Model",
      "Document Option Method",
      "None",
    ],
    answer: "Document Object Model",
  },
  {
    question: "getElementById() returns ______.",
    options: [
      "Single element by ID",
      "Multiple elements",
      "All child elements",
      "None",
    ],
    answer: "Single element by ID",
  },
  {
    question: "querySelector() returns ______.",
    options: [
      "Single element matching selector",
      "All elements",
      "Parent element",
      "None",
    ],
    answer: "Single element matching selector",
  },
  {
    question: "querySelectorAll() returns ______.",
    options: ["NodeList of elements", "Single element", "Object", "Array"],
    answer: "NodeList of elements",
  },
  {
    question: "innerHTML is used to ______.",
    options: ["Get/Set HTML content", "Change style", "Create element", "None"],
    answer: "Get/Set HTML content",
  },
  {
    question: "textContent is used to ______.",
    options: ["Get/Set text content", "HTML content", "Attributes", "None"],
    answer: "Get/Set text content",
  },
  {
    question: "addEventListener() is used to ______.",
    options: [
      "Attach event handler",
      "Remove event handler",
      "Create element",
      "None",
    ],
    answer: "Attach event handler",
  },
  {
    question: "removeEventListener() is used to ______.",
    options: [
      "Remove event handler",
      "Attach event handler",
      "Add element",
      "None",
    ],
    answer: "Remove event handler",
  },
  {
    question: "Module in JS is used to ______.",
    options: ["Organize code", "Bind variables", "Attach events", "None"],
    answer: "Organize code",
  },
  {
    question: "export keyword is used to ______.",
    options: [
      "Export functions/variables",
      "Import modules",
      "Create objects",
      "None",
    ],
    answer: "Export functions/variables",
  },
  {
    question: "import keyword is used to ______.",
    options: ["Import modules", "Export functions", "Declare variable", "None"],
    answer: "Import modules",
  },
  {
    question: "Try-catch-finally is used for ______.",
    options: [
      "Error handling",
      "DOM manipulation",
      "Variable declaration",
      "Function definition",
    ],
    answer: "Error handling",
  },
  {
    question: "typeof operator returns ______.",
    options: ["Type of value", "Value itself", "Reference", "None"],
    answer: "Type of value",
  },
  {
    question: "instanceof operator checks ______.",
    options: ["Object type", "Primitive type", "Array only", "Function only"],
    answer: "Object type",
  },
  {
    question: "delete operator is used to ______.",
    options: [
      "Remove object property",
      "Delete variable",
      "Clear array",
      "None",
    ],
    answer: "Remove object property",
  },
  {
    question: "typeof null returns ______.",
    options: ["object", "null", "undefined", "number"],
    answer: "object",
  },
  {
    question: "typeof undefined returns ______.",
    options: ["undefined", "object", "null", "NaN"],
    answer: "undefined",
  },
  {
    question: "Template literals use ______.",
    options: ["Backticks `", "Quotes ''", 'Double quotes ""', "None"],
    answer: "Backticks `",
  },
  {
    question: "String interpolation uses ______.",
    options: ["${}", "#{}", "{}", "[]"],
    answer: "${}",
  },
  {
    question: "Arrow function syntax is ______.",
    options: [
      "const fn = () => {}",
      "function fn(){}",
      "fn:function(){}",
      "None",
    ],
    answer: "const fn = () => {}",
  },
  {
    question: "How to remove duplicates from array?",
    options: ["Set", "Map", "Filter only", "Reduce only"],
    answer: "Set",
  },
  {
    question: "localStorage persists ______.",
    options: ["Until cleared", "Until browser closed", "Session only", "None"],
    answer: "Until cleared",
  },
  {
    question: "sessionStorage persists ______.",
    options: ["Until cleared", "Until browser closed", "Forever", "None"],
    answer: "Until browser closed",
  },
  {
    question: "Dynamically create element using ______.",
    options: [
      "document.createElement()",
      "appendChild()",
      "innerHTML",
      "querySelector()",
    ],
    answer: "document.createElement()",
  },
  {
    question: "Remove element from DOM using ______.",
    options: ["removeChild()", "createElement()", "appendChild()", "innerHTML"],
    answer: "removeChild()",
  },
  {
    question: "Fetch API returns ______.",
    options: ["Promise", "Array", "Object", "String"],
    answer: "Promise",
  },
  {
    question: "How to convert JS object to JSON string?",
    options: ["JSON.stringify()", "JSON.parse()", "toString()", "toJSON()"],
    answer: "JSON.stringify()",
  },
  {
    question: "How to convert JSON string to object?",
    options: ["JSON.parse()", "JSON.stringify()", "Object()", "None"],
    answer: "JSON.parse()",
  },
  {
    question: "Which method removes last element of array?",
    options: ["pop()", "push()", "shift()", "unshift()"],
    answer: "pop()",
  },
  {
    question: "Which method adds element at start of array?",
    options: ["unshift()", "push()", "shift()", "pop()"],
    answer: "unshift()",
  },
  {
    question: "Which method removes first element of array?",
    options: ["shift()", "pop()", "unshift()", "push()"],
    answer: "shift()",
  },
  {
    question:
      "Which array method transforms each element and returns new array?",
    options: ["map()", "filter()", "reduce()", "forEach()"],
    answer: "map()",
  },
  {
    question: "Which array method filters elements based on condition?",
    options: ["filter()", "map()", "reduce()", "forEach()"],
    answer: "filter()",
  },
  {
    question: "Which array method aggregates array values?",
    options: ["reduce()", "map()", "filter()", "forEach()"],
    answer: "reduce()",
  },
  {
    question: "What is IIFE in JS?",
    options: [
      "Immediately Invoked Function Expression",
      "Arrow Function",
      "Normal Function",
      "Callback",
    ],
    answer: "Immediately Invoked Function Expression",
  },
  {
    question: "Which is mutable in JS?",
    options: ["Primitive", "Object", "String", "Number"],
    answer: "Object",
  },
  {
    question: "JS can run on ______.",
    options: ["Browser", "Node.js", "Both", "None"],
    answer: "Both",
  },
  {
    question: "Which of the following is correct way to declare variable?",
    options: ["var a", "let a", "const a", "All ✅"],
    answer: "All ✅",
  },
  {
    question: "Which method converts string to number?",
    options: ["parseInt()", "parseFloat()", "Number()", "All ✅"],
    answer: "All ✅",
  },
  {
    question: "Which keyword prevents object mutation?",
    options: ["Object.freeze()", "const", "let", "None"],
    answer: "Object.freeze()",
  },
  {
    question: "Which method merges arrays?",
    options: ["concat()", "push()", "pop()", "slice()"],
    answer: "concat()",
  },
  {
    question: "Which method adds/removes elements at any position?",
    options: ["splice()", "slice()", "push()", "pop()"],
    answer: "splice()",
  },
  {
    question: "Which method returns portion of array?",
    options: ["slice()", "splice()", "push()", "pop()"],
    answer: "slice()",
  },
  {
    question: "Which method checks if array includes element?",
    options: ["includes()", "indexOf()", "find()", "filter()"],
    answer: "includes()",
  },
  {
    question: "Which method generates a random number between 0 and 1?",
    options: ["Math.floor()", "Math.random() ✅", "Math.ceil()", "Math.max()"],
    answer: "Math.random() ✅",
  },
  {
    question: "Which method rounds a number down to the nearest integer?",
    options: ["Math.ceil()", "Math.floor() ✅", "Math.round()", "Math.trunc()"],
    answer: "Math.floor() ✅",
  },
  {
    question: "Which method rounds a number to the nearest integer?",
    options: ["Math.floor()", "Math.round() ✅", "Math.ceil()", "Math.trunc()"],
    answer: "Math.round() ✅",
  },
  {
    question: "How to get current year from Date object?",
    options: ["getDate()", "getFullYear() ✅", "getMonth()", "getTime()"],
    answer: "getFullYear() ✅",
  },
  {
    question: "Which method splits a string into an array?",
    options: ["split() ✅", "slice()", "substring()", "substr()"],
    answer: "split() ✅",
  },
  {
    question: "Which method removes whitespace from both ends of a string?",
    options: ["trim() ✅", "replace()", "slice()", "substr()"],
    answer: "trim() ✅",
  },
  {
    question: "Which method checks if a string includes a substring?",
    options: ["startsWith()", "endsWith()", "includes() ✅", "indexOf()"],
    answer: "includes() ✅",
  },
  {
    question: "Which symbol is used for optional chaining?",
    options: ["??", "?. ✅", "&&", "||"],
    answer: "?. ✅",
  },
  {
    question: "What does ?? operator do in JavaScript?",
    options: [
      "Logical OR",
      "Nullish coalescing ✅",
      "Optional chaining",
      "Strict equality",
    ],
    answer: "Nullish coalescing ✅",
  },
  {
    question: "Which method tests a regular expression on a string?",
    options: ["match()", "replace()", "test() ✅", "search()"],
    answer: "test() ✅",
  },
  {
    question: "Which method replaces text in a string using regex?",
    options: ["replace() ✅", "match()", "test()", "search()"],
    answer: "replace() ✅",
  },
  {
    question: "ReferenceError occurs when?",
    options: [
      "Invalid number operation",
      "Accessing undeclared variable ✅",
      "Invalid type conversion",
      "Syntax mistake",
    ],
    answer: "Accessing undeclared variable ✅",
  },
  {
    question: "TypeError occurs when?",
    options: [
      "Using wrong data type ✅",
      "Invalid syntax",
      "Variable not defined",
      "Divide by zero",
    ],
    answer: "Using wrong data type ✅",
  },
  {
    question: "SyntaxError occurs when?",
    options: [
      "Using wrong syntax ✅",
      "Null reference",
      "Type mismatch",
      "Accessing undeclared variable",
    ],
    answer: "Using wrong syntax ✅",
  },
  {
    question: "Which object stores unique values?",
    options: ["Array", "Set ✅", "Map", "Object"],
    answer: "Set ✅",
  },
  {
    question: "Which object stores key-value pairs?",
    options: ["Set", "Map ✅", "Array", "Object"],
    answer: "Map ✅",
  },
  {
    question: "WeakMap differs from Map because?",
    options: [
      "Keys are weakly referenced ✅",
      "Values are immutable",
      "Cannot delete keys",
      "No iteration possible",
    ],
    answer: "Keys are weakly referenced ✅",
  },
  {
    question: "WeakSet differs from Set because?",
    options: [
      "Values are objects only ✅",
      "Values are primitive only",
      "Values are immutable",
      "Cannot delete values",
    ],
    answer: "Values are objects only ✅",
  },
  {
    question:
      "Which event property gives the element that triggered the event?",
    options: [
      "event.target ✅",
      "event.currentTarget",
      "event.type",
      "event.srcElement",
    ],
    answer: "event.target ✅",
  },
  {
    question: "Which event method prevents default behavior?",
    options: [
      "event.preventDefault() ✅",
      "event.stopPropagation()",
      "event.stopImmediatePropagation()",
      "event.cancel()",
    ],
    answer: "event.preventDefault() ✅",
  },
  {
    question: "Which event method stops event from bubbling?",
    options: [
      "event.preventDefault()",
      "event.stopPropagation() ✅",
      "event.stopImmediatePropagation()",
      "event.cancel()",
    ],
    answer: "event.stopPropagation() ✅",
  },
  {
    question: "What is a common pitfall of local vs global scope?",
    options: [
      "Variables conflict ✅",
      "Block scoped variables",
      "Temporal dead zone",
      "Hoisting issues",
    ],
    answer: "Variables conflict ✅",
  },
  {
    question: "Memory leak occurs due to?",
    options: [
      "Unused references ✅",
      "let variable",
      "var variable",
      "const variable",
    ],
    answer: "Unused references ✅",
  },
  {
    question: "ES6 class extends keyword is used for?",
    options: [
      "Inheritance ✅",
      "Object creation",
      "Function call",
      "Array method",
    ],
    answer: "Inheritance ✅",
  },
  {
    question: "ES6 super keyword is used to?",
    options: [
      "Call parent constructor ✅",
      "Create new object",
      "Call child function",
      "Access global object",
    ],
    answer: "Call parent constructor ✅",
  },
  {
    question: "Default parameters in function are used to?",
    options: [
      "Set default value ✅",
      "Make function async",
      "Bind this",
      "None",
    ],
    answer: "Set default value ✅",
  },
  {
    question: "Error handling in async function can be done using?",
    options: ["try/catch ✅", ".catch() ✅", "finally", "Both ✅"],
    answer: "Both ✅",
  },
  {
    question: "Which method returns keys of Map object?",
    options: [".values()", ".keys() ✅", ".entries()", ".forEach()"],
    answer: ".keys() ✅",
  },
  {
    question: "Which method clears all values in Set object?",
    options: [".delete()", ".clear() ✅", ".remove()", ".pop()"],
    answer: ".clear() ✅",
  },
];

// Render MCQs
mcqs.forEach((q, index) => {
  const div = document.createElement("div");
  div.classList.add("chapter");

  const btn = document.createElement("button");
  btn.classList.add("chapter-title");
  btn.textContent = `Q${index + 1}: ${q.question}`;

  const content = document.createElement("div");
  content.classList.add("chapter-content");

  q.options.forEach((option) => {
    const opt = document.createElement("div");
    opt.innerHTML = `<input type="radio" name="q${index}" value="${option}"> ${option}`;
    content.appendChild(opt);
  });

  const checkBtn = document.createElement("button");
  checkBtn.textContent = "Check Answer";
  checkBtn.onclick = () => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected) {
      if (selected.value === q.answer) {
        alert("✅ Correct!");
      } else {
        alert(`❌ Wrong! Correct answer: ${q.answer}`);
      }
    } else {
      alert("Select an answer first!");
    }
  };

  content.appendChild(checkBtn);
  div.appendChild(btn);
  div.appendChild(content);
  mcqContainer.appendChild(div);
});
