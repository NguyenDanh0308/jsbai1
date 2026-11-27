function getUserName() {
    let userName = prompt("Bạn tên là gì?");
    return userName;
}
function getHour() {
    let currentHour = new Date().getHours();
    return currentHour;
}
function getGreetingMessage(userName, currentHour) {
    if (currentHour >= 5 && currentHour <= 11) {
        return "Good Morning " + userName + "!";
    } else if (currentHour >= 12 && currentHour <= 16) {
        return "Good Afternoon " + userName + "!";
    } else if (currentHour >= 17 && currentHour <= 20) {
        return "Good Evening " + userName + "!";
    } else {
        return "Good Night " + userName + "!";
    }
}

function displayGreeting(greetingMessage) {
    let greetingTitle = document.querySelector(".greeting-card__title");
    greetingTitle.textContent = greetingMessage;
}
function handleGreeting() {
    let userName = getUserName();
    if (userName === null || userName === "") {
        return;
    }
    let currentHour = getHour();
    let greetingMessage = getGreetingMessage(userName, currentHour);
    displayGreeting(greetingMessage);
}