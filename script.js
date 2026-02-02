// Task 1: getElementById
var heading = document.getElementById("studentHeading");
console.log(heading);
heading.innerText = "DOM Element Selected by ID";

// Task 2: getElementsByTagName
var paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
paragraphs[0].innerText = "First paragraph updated";

// Task 3: getElementsByClassName
var buttons = document.getElementsByClassName("actionBtn");
console.log(buttons);
buttons[1].innerText = "Click Me";

// Task 4: querySelector
var mainHeading = document.querySelector(".mainHeading");
console.log(mainHeading);
mainHeading.style.color = "blue";

// Task 5: querySelectorAll
var listItems = document.querySelectorAll("li");
console.log(listItems);

for (var i = 0; i < listItems.length; i++) {
  listItems[i].style.color = "green";
}

// Task 6: Change Style
var styledPara = document.querySelector(".stylePara");
console.log(styledPara);

styledPara.style.fontSize = "20px";
styledPara.style.color = "white";
styledPara.style.backgroundColor = "black";
