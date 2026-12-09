// =========================================================
// Travel Guide - JavaScript
// Final Exam Project
// This file has 4 small functions.
// Each function runs when a button with onclick="..." is clicked.
// =========================================================


// ---------- Phone menu (all pages) ----------
// On a small screen, this shows or hides the menu links.
function toggleMenu() {
  let menu = document.getElementById("menu");   // find the menu
  menu.classList.toggle("open");                // add or remove the class "open"
}


// ---------- Random city (destinations page) ----------
// A list of cities
let cities = ["Beijing", "Shanghai", "Chengdu", "Xi'an"];

function pickRandomCity() {
  // Pick a random number: 0, 1, 2 or 3
  let number = Math.floor(Math.random() * 4);

  // Show the city with that number on the page
  document.getElementById("random-result").textContent = "Your next trip: " + cities[number];
}


// ---------- Travel fun fact (travel tips page) ----------
// A list of fun facts
let facts = [
  "The Forbidden City in Beijing has about 9,000 rooms!",
  "Shanghai Tower is the tallest building in China.",
  "Chengdu is the home of the giant panda.",
  "There are more than 8,000 Terracotta Warriors in Xi'an."
];

function showFact() {
  // Pick a random number: 0, 1, 2 or 3
  let number = Math.floor(Math.random() * 4);

  // Show the fact with that number on the page
  document.getElementById("fact-result").textContent = facts[number];
}


// ---------- Contact form (contact page) ----------
function sendMessage() {
  // Get what the user typed in the name box
  let name = document.getElementById("name").value;

  // If the name box is empty, ask for a name
  if (name == "") {
    alert("Please write your name.");
  } else {
    alert("Thank you, " + name + "! We got your message.");
  }
}
