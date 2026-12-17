"use strict";

const currentDateTimeElement = document.getElementById("current-date-time");

function updateCurrentDateTime() {
    const now = new Date();
    currentDateTimeElement.textContent = now.toLocaleString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit"
    });
    currentDateTimeElement.dateTime = now.toISOString();
}

function getNextChristmasDate(dayOfMonth) {
    const now = new Date();
    const target = new Date(now.getFullYear(), 11, dayOfMonth);

    if (now > target && now.getDate() !== dayOfMonth) {
        target.setFullYear(target.getFullYear() + 1);
    }

    return target;
}

function startCountdown(prefix, dayOfMonth, finishedMessage) {
    const daysElement = document.getElementById(`${prefix}-days`);
    const hoursElement = document.getElementById(`${prefix}-hours`);
    const minutesElement = document.getElementById(`${prefix}-minutes`);
    const secondsElement = document.getElementById(`${prefix}-seconds`);
    const captionElement = document.getElementById(`${prefix}-caption`);
    const target = getNextChristmasDate(dayOfMonth);

    function updateCountdown() {
        const timeLeft = target.getTime() - new Date().getTime();

        if (timeLeft <= 0) {
            daysElement.textContent = "0";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";
            captionElement.textContent = finishedMessage;
            clearInterval(countdownInterval);
            return;
        }

        const secondsLeft = Math.floor(timeLeft / 1000);
        daysElement.textContent = Math.floor(secondsLeft / 86400);
        hoursElement.textContent = Math.floor((secondsLeft % 86400) / 3600)
            .toString()
            .padStart(2, "0");
        minutesElement.textContent = Math.floor((secondsLeft % 3600) / 60)
            .toString()
            .padStart(2, "0");
        secondsElement.textContent = (secondsLeft % 60).toString().padStart(2, "0");
    }

    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();
}

updateCurrentDateTime();
setInterval(updateCurrentDateTime, 1000);

startCountdown("christmas", 25, "Merry Christmas!");
startCountdown("eve", 24, "Merry Christmas Eve!");
