const joinButton = document.getElementById("joinButton");
const message = document.getElementById("message");

joinButton.addEventListener("click", function () {
  message.textContent = "Great! Start with Day 1 and build one skill daily.";
  joinButton.textContent = "You are interested!";
});