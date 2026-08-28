let count = 0;

function increase() {
    count++;
    document.getElementById("count").textContent = count;
}

function decrease() {
    count--;
    document.getElementById("count").textContent = count;
}

function resetCounter() {
    count = 0;
    document.getElementById("count").textContent = count;
}