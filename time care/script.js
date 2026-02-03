// Task List Logic
function addTask() {
    const taskName = document.getElementById('task-name').value;
    const taskTime = document.getElementById('task-time').value;

    if (taskName === "" || taskTime === "") {
        alert("Please enter both task name and time.");
        return;
    }

    const list = document.getElementById('task-list');
    const listItem = document.createElement('li');
    listItem.textContent = `${taskTime} - ${taskName}`;
    list.appendChild(listItem);

    // Clear inputs
    document.getElementById('task-name').value = "";
    document.getElementById('task-time').value = "";
}

// Global variable to store active reminders
let namazReminderTime = null;
let alarmTime = null;
let billChecks = [];

// Namaz Reminder Logic
function setNamazReminder() {
    const time = document.getElementById('namaz-time').value;
    if (time === "") {
        alert("Please select a time.");
        return;
    }
    namazReminderTime = time;
    document.getElementById('namaz-status').textContent = `Reminder set for ${time}`;
    alert("Namaz reminder set!");
}

// Alarm Logic
function setAlarm() {
    const time = document.getElementById('alarm-time').value;
    if (time === "") {
        alert("Please select a time.");
        return;
    }
    alarmTime = time;
    document.getElementById('alarm-status').textContent = `Alarm set for ${time}`;
    alert("Alarm set!");
}

// Bill Reminder Logic
function setBillReminder() {
    const name = document.getElementById('bill-name').value;
    const date = document.getElementById('bill-date').value;

    if (name === "" || date === "") {
        alert("Please enter bill name and date.");
        return;
    }

    billChecks.push({ name: name, date: date });
    document.getElementById('bill-status').textContent = `Reminder added for ${name} on ${date}`;

    // Check immediately if it's today
    const today = new Date().toISOString().split('T')[0];
    if (date === today) {
        alert(`Bill Due Today: ${name}!`);
    } else {
        alert("Bill reminder saved.");
    }
}

// Check time every second for alarms/reminders
setInterval(function () {
    const now = new Date();
    // Format current time as HH:MM (24-hour format)
    let hours = now.getHours();
    let minutes = now.getMinutes();

    // Add leading zero if needed
    if (hours < 10) hours = "0" + hours;
    if (minutes < 10) minutes = "0" + minutes;

    const currentTime = `${hours}:${minutes}`;

    // Check Namaz Reminder
    if (namazReminderTime === currentTime) {
        alert("Time for Namaz!");
        namazReminderTime = null; // Reset after alerting
        document.getElementById('namaz-status').textContent = "Reminder completed.";
    }

    // Check Alarm
    if (alarmTime === currentTime) {
        alert("ALARM! Time is up!");
        alarmTime = null; // Reset
        document.getElementById('alarm-status').textContent = "Alarm rang.";
    }

    // Check Scheduler Items (Simple Minute-by-Minute check)
    // Format now as YYYY-MM-DDTHH:MM for input match
    const nowISO = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);

    scheduleItems.forEach((item, index) => {
        if (!item.alerted && item.deadline <= nowISO) {
            alert(`REMINDER: ${item.type} - ${item.subject} is DUE!`);
            item.alerted = true; // Mark as alerted so we don't spam
            // Visually mark
            const listItems = document.querySelectorAll('#schedule-list li');
            if (listItems[index]) {
                listItems[index].style.textDecoration = "line-through";
                listItems[index].style.opacity = "0.6";
            }
        }
    });

}, 1000); // Run every 1000ms (1 second)

// Scheduler Logic
let scheduleItems = [];

function addSchedulerItem() {
    const type = document.getElementById('schedule-type').value;
    const subject = document.getElementById('schedule-subject').value;
    const deadline = document.getElementById('schedule-deadline').value;

    if (subject === "" || deadline === "") {
        alert("Please enter subject and deadline.");
        return;
    }

    scheduleItems.push({
        type: type,
        subject: subject,
        deadline: deadline,
        alerted: false
    });

    const list = document.getElementById('schedule-list');
    const listItem = document.createElement('li');

    // Add CSS class for styling
    if (type === 'Assignment') listItem.classList.add('assignment-item');
    if (type === 'Email') listItem.classList.add('email-item');

    // Format display slightly nicer
    const displayDate = new Date(deadline).toLocaleString();

    listItem.innerHTML = `<strong>${type}:</strong> ${subject} <br> <span style='font-size:0.85em; color:#666;'>Due: ${displayDate}</span>`;
    list.appendChild(listItem);

    // Clear inputs
    document.getElementById('schedule-subject').value = "";
    document.getElementById('schedule-deadline').value = "";
    alert(`${type} Scheduled!`);
}

// Dynamic Year for Footer
document.addEventListener('DOMContentLoaded', (event) => {
    document.getElementById('year').textContent = new Date().getFullYear();
});
