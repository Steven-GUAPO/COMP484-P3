// Task 1: Verification Log
console.log("Status Manager Started");

// Global variable setup (required for Task 10 using setInterval/clearInterval)
let intervalId = null;

// Use const to target required elements for easier access later in the script
// We use querySelector or getElementById to retrieve specific DOM nodes [3].
const mainTitle = document.querySelector("#main-title");
const toggleButton = document.getElementById("toggle-button");
const statusOutput = document.querySelector("#status-output");
const timerButton = document.getElementById("timer-button");
const controlPanel = document.getElementById("control-panel");
const itemList = document.getElementById("item-list");

/* ======================================= */
// --- Task 3: Selecting and Changing Inner HTML ---
// Write the code here to select the mainTitle and update its innerHTML:
// Example: mainTitle.innerHTML = "New Title";
mainTitle.innerHTML = "DOM Project: Ready!";
/* ======================================= */
// --- Task 4: Attribute Modification ---
// Write the code here to use setAttribute() on the toggleButton element
// to add the required 'data-action' attribute.
toggleButton.setAttribute("data-action", "status-toggle");
/* ======================================= */
// --- Task 9: Looping and Applying Changes ---
// Define and call the highlightListItems() function here so it runs on load.
// You will need to use document.querySelectorAll('li') and a loop structure
// (like a 'for' loop or 'forEach') to iterate over all list items [3-5].
function highlightListItems() {
  // Select every <li> in the document
  const listItems = document.querySelectorAll("li");
 
  // forEach iterates over each node in the NodeList
  listItems.forEach(function (item) {
    item.style.color = "blue";
  });
}
 
// Run immediately on page load
highlightListItems();

// Task 8: Dynamic Element Creation — helper function
// createTimestamp() builds a new <span> containing the current
// time, then appends it to the status-output div.
//
// document.createElement(tag) creates a new element node that
// exists in memory but is not yet in the DOM.
// appendChild(node) inserts it as the last child of the target.
// ============================================================
function createTimestamp() {
  // Create a brand-new <span> element
  const stamp = document.createElement("span");
 
  // Set its content to the current local time string
  stamp.innerHTML = " ⏱ Last updated: " + new Date().toLocaleTimeString();
 
  // Style it slightly so it stands out from the paragraph above
  stamp.style.display    = "block";
  stamp.style.fontSize   = "0.85rem";
  stamp.style.marginTop  = "6px";
  stamp.style.color      = "#00695c";
  stamp.style.fontFamily = "monospace";
 
  // Append the new span inside the status-output div
  statusOutput.appendChild(stamp);
}
/* ======================================= */
// --- Tasks 5, 6, 7 & 8: Toggle Functionality ---
// Define the functions (e.g., toggleStatus, createTimestamp) and event listeners
// here to handle the click event on the toggleButton [6, 7].
// ============================================================
function toggleStatus(e) {
  // Task 6: Prevent the anchor from jumping to "#"
  e.preventDefault();
 
  // Task 5: Toggle the .hidden class on the status div
  statusOutput.classList.toggle("hidden");
 
  // Task 7: Check visibility and update title background
  const isVisible = !statusOutput.classList.contains("hidden");
 
  if (isVisible) {
    // Status panel is now showing — highlight the title
    mainTitle.style.backgroundColor = "yellow";
 
    // Task 8: Append a new timestamp every time it becomes visible
    createTimestamp();
  } else {
    // Status panel is now hidden — clear the highlight
    mainTitle.style.backgroundColor = "";
  }
}
 
// Task 5: Attach the click event listener to the toggle button
toggleButton.addEventListener("click", toggleStatus);

/* ======================================= */
// --- Task 10: Timed Animation ---
// Define the startFlashing() and stopFlashing() functions using
// setInterval() and clearInterval() [8, 9], and bind them to the
// timerButton using addEventListener for 'click' and 'dblclick' [10].

function startFlashing() {
  // Prevent stacking multiple intervals if clicked repeatedly
  if (intervalId !== null) {
    clearInterval(intervalId);
  }
 
  // setInterval runs the callback every 500 milliseconds
  intervalId = setInterval(function () {
    controlPanel.classList.toggle("hidden");
  }, 500);
}
 
function stopFlashing() {
  // clearInterval cancels the interval identified by intervalId
  clearInterval(intervalId);
  intervalId = null;
 
  // Make sure the control panel is visible after stopping
  controlPanel.classList.remove("hidden");
}
 
// Bind startFlashing to a single click on the timer button
timerButton.addEventListener("click", startFlashing);
 
// Bind stopFlashing to a double-click on the timer button
timerButton.addEventListener("dblclick", stopFlashing);