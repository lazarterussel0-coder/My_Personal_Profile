function showMessage() {
  alert("Welcome to my personal profile!");
}

const colors = ["#f5c1a3", "#bbf3e0", "#c7adf1", "#b9cef5"];
let colorIndex = -1;

function changeBackground() {
  colorIndex = (colorIndex + 1) % colors.length;
  document.body.style.backgroundColor = colors[colorIndex];
}