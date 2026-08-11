function selectEvent(eventName) {
    document.getElementById("event").value = eventName;

    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let selectedEvent = document.getElementById("event").value;

    let message = document.getElementById("message");

    message.innerHTML =
        "✅ Registration successful! " +
        name +
        ", you have registered for " +
        selectedEvent +
        ".";

    document.getElementById("registrationForm").reset();
});