let list = document.querySelector(".list");
let resultBtn = document.querySelector(".resultBtn");
let select = document.getElementById("select");
let course = document.querySelector(".course");

function add() {
  // create a new li
  let li = document.createElement("li");

  // create input for course
  let newCourse = document.createElement("input");
  newCourse.type = "text";
  newCourse.name = "courses";
  newCourse.placeholder = "Add the name of the Course";
  newCourse.className = "course";

  // create input for unit
  let newUnit = document.createElement("input");
  newUnit.type = "number";
  newUnit.name = "unit";
  newUnit.placeholder = "Add the course Unit";
  newUnit.className = "unit";

  // create select for grade

  let newSelect = select.cloneNode(true);

  let selectResult = select.value;
  let newSelectResult = newSelect.value;
  // if ((selectResult = select.value)) {
  //   console.log(selectResult);
  // }
  // if ((newSelectResult = newSelect.value)) {
  //   console.log(newSelectResult);
  // } else {
  //   console.log(newSelect.value);
  // }

  //  Delete Button
  let span = document.createElement("span");
  span.innerHTML = "\u00d7";

  // put them inside li
  li.appendChild(newCourse);
  li.appendChild(newUnit);
  li.appendChild(newSelect);
  li.appendChild(span);

  // append li to the ul
  list.appendChild(li);

  list.addEventListener("click", function (e) {
    if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
    }
  });
}

resultBtn.addEventListener("click", function () {
let select = document.querySelectorAll("#select");
  let unit = document.querySelectorAll(".unit");
  let message = document.getElementById("message")

if(unit=== " "){
  alert("Please input the course unit")
}else {
  let totalUnits = 0;
  let totalPoints = 0;
  
  
  let s = select
  
  for (let i = 0; i < unit.length; i++) {
    let unitValue = parseInt(unit[i].value);
     let selectValue = parseInt(select[i].value);
    totalUnits += unitValue;
    totalPoints+= unitValue*selectValue
  }
  
  gPA = totalPoints/totalUnits 
  // console.log(gPA.toFixed(2))
  // gPA.style.textDecoration = "underline"
  // gPA.classList.toggle("#message")
  message.textContent = `Scholar🙌, Your GPA is ${gPA.toFixed(2)} `

}


});
