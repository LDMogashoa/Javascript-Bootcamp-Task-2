// script.js
// Lethabo David Mogashoa
// CodeTribe Bootcamp - JavaScript Task 2

// select elements from the DOM
var submitBtn = document.getElementById("submitBtn");
var nameInput = document.getElementById("studentName");
var markInput = document.getElementById("studentMark");
var resultArea = document.getElementById("resultArea");
var resultText = document.getElementById("resultText");
var studentList = document.getElementById("studentList");

// listen for button click
submitBtn.addEventListener("click", function() {

  // read values from the form
  var name = nameInput.value;
  var mark = parseInt(markInput.value);

  // remove old result classes
  resultArea.classList.remove("pass", "fail", "error", "hidden");

  // validate input - name cant be empty
  if (name === "" || name === null) {
    resultArea.classList.add("error");
    resultText.textContent = "Please enter the student name.";
    return;
  }

  // validate mark - must be a number between 0 and 100
  if (isNaN(mark) || mark < 0 || mark > 100) {
    resultArea.classList.add("error");
    resultText.textContent = "Please enter a valid mark between 0 and 100.";
    return;
  }

  // check the grade using if else if
  var grade;
  var status;

  if (mark >= 80 && mark <= 100) {
    grade = "Distinction";
    status = "PASS";
  } else if (mark >= 65 && mark <= 79) {
    grade = "Merit";
    status = "PASS";
  } else if (mark >= 50 && mark <= 64) {
    grade = "Pass";
    status = "PASS";
  } else {
    grade = "Fail";
    status = "FAIL";
  }

  // show result on the page
  if (status === "PASS") {
    resultArea.classList.add("pass");
    resultText.textContent = name + " scored " + mark + "% — " + status + " (" + grade + ")";
  } else {
    resultArea.classList.add("fail");
    resultText.textContent = name + " scored " + mark + "% — " + status + " (" + grade + ")";
  }

  // add student to the list
  var listItem = document.createElement("li");
  listItem.classList.add(status === "PASS" ? "pass" : "fail");

  var nameSpan = document.createElement("span");
  nameSpan.textContent = name + " — " + mark + "%";

  var badge = document.createElement("span");
  badge.classList.add("badge");
  badge.textContent = status + " | " + grade;

  listItem.appendChild(nameSpan);
  listItem.appendChild(badge);
  studentList.appendChild(listItem);

  // clear the inputs
  nameInput.value = "";
  markInput.value = "";
});
