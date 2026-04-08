var body = document.body;
var card = document.getElementById("toggleCard");
var bulbIcon = document.getElementById("bulbIcon");
var statusText = document.getElementById("statusText");
var toggleBtn = document.getElementById("toggleBtn");

var isOn = false;

body.classList.remove("is-on");
card.classList.remove("is-on");
card.classList.add("is-off");
bulbIcon.classList.remove("ri-lightbulb-flash-fill");
bulbIcon.classList.add("ri-lightbulb-line");
toggleBtn.textContent = "Turn ON";

toggleBtn.addEventListener("click", () => {
    isOn = !isOn;
    bulbIcon.classList.remove("bounce");
    void bulbIcon.offsetWidth;
    bulbIcon.classList.add("bounce");

    if (isOn) {
        body.classList.add("is-on");
        card.classList.add("is-on");
        card.classList.remove("is-off");
        bulbIcon.classList.remove("ri-lightbulb-line");
        bulbIcon.classList.add("ri-lightbulb-flash-fill");
        toggleBtn.textContent = "Turn OFF";
    } else {
        body.classList.remove("is-on");
        card.classList.remove("is-on");
        card.classList.add("is-off");
        bulbIcon.classList.remove("ri-lightbulb-flash-fill");
        bulbIcon.classList.add("ri-lightbulb-line");
        toggleBtn.textContent = "Turn ON";
    }
});
