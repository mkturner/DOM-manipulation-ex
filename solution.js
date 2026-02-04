// task 1
// Change the text of the element with id "task1" to "Completed."
// Use `getElementById` to select the element
// https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById
// Use `innerText` to set the text content of the element
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/innerText
document.getElementById("task1").innerText = "Completed.";

// task 2
// Add a submit button inside the appropriate element
// Use `getElementById` to select the element with id "task2"
// innerHTML allows you to set or get the HTML content of an element
// https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML
document.getElementById("task2").innerHTML += "<button action='submit'>Submit</button>";

// task 3
// Change the background color of the body to #232323
// Use `querySelector` to select on any valid css delector, first result returned
// https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
document.querySelector("body").innerHTML += "<style>body { background-color: #232323; }</style>";

// task 4
// Select all elements with class "item" and change their border style
// `querySelectorAll` will select all matching elements and return a NodeList
// https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll
const task4Elements = document.querySelectorAll(".item");
// Use .forEach to iterate over each element in the NodeList and set the border style
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
task4Elements.forEach(element => {
    element.style.border = "1px solid #4A7CDE";
});

// task 5
// Change the href attribute of the anchor tag with id "task5"
// Since this is an anchor tag, we can directly set the href property
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLAnchorElement/href
document.getElementById("task5").href = 'https://www.springboard.com/';

// task 6
// Change the placeholder text value
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLTextAreaElement/value
document.getElementById("task6").value = "DOM Master";

// task 7
// Use ClassList to add a class 'new-class' to the element.
// https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
document.getElementById("task7").classList.add("new-class");

// task 8
// Create a new button under the element with id "task8"
const button = document.createElement("button");
button.textContent = "Click Me";
// https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild
document.getElementById("task8").appendChild(button);
 
// task 9
// Remove the element with id "task9" from the DOM
// https://developer.mozilla.org/en-US/docs/Web/API/Element/remove
document.getElementById("task9").remove();
