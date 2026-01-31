// Task 1 Start
let headingElement = document.getElementById("heading")
// headingElement.innerText = "DOM Element Selected by ID" // Uncomnet to see the result
// Task 1 End

// Task 2 Start
let paraElement = document.getElementsByTagName("p")
paraElement[0].innerText = "First paragraph updated"
// Task 2 End

// Task 3 Start
let btns = document.getElementsByClassName("btn")
btns[1].innerText = "Click Me"
// Task 3 End

// Task 4 Start
let heading2 = document.querySelector("#heading2")
heading2.style.color = "blue"
// Task 4 End

// Task 5 Start
let listedItems = document.querySelectorAll("li")
listedItems[0].style.color = "green"
listedItems[1].style.color = "green"
listedItems[2].style.color = "green"
listedItems[3].style.color = "green"
// Task 5 Start

// Task 6 Start
let styledPara = document.querySelector("#para")
styledPara.style.fontSize = "25px"
styledPara.style.color = "blue"
styledPara.style.backgroundColor = "aqua"
// Task 6 End