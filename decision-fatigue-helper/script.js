function suggest() {
  var state = document.getElementById("state").value;
  var result = document.getElementById("result");

  if (state === "tired") {
    result.innerText = "Take a 10-minute break. Don’t start anything new.";
  } 
  else if (state === "confused") {
    result.innerText = "Revise something you already know. Clarity comes later.";
  } 
  else if (state === "motivated") {
    result.innerText = "Start a small task and finish it completely.";
  } 
  else {
    result.innerText = "Please select how you feel first.";
  }
}
