// Display current time in milliseconds
const timeElement = document.getElementById('time');
function updateTime() {
    const now = new Date();
    timeElement.textContent = now.getTime();
}
setInterval(updateTime, 1);
updateTime();