const objects = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
const bubbler1 = document.getElementById("bubbler1");
const bubbler2 = document.getElementById("bubbler2");
const bubbler3 = document.getElementById("bubbler3");
const bubbler4 = document.getElementById("bubbler4");

// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    //alert(event.key);
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;

    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // c. limit: don't let them leave the desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    stage.className = "stage";
    for (const object of objects) {
        if (x === object.offsetLeft && y === object.offsetTop) {
            object.classList.add("big");
            stage.classList.add("open-" + object.id);
        } else {
            object.classList.remove("big");
        }
    }
};

setInterval(() => {
    const bubble1 = document.createElement('div');
    const size1 = 6 + Math.random() * 12;
    bubble1.className = 'bubble1';
    bubble1.style.width = bubble1.style.height = size1 + 'px';
    bubble1.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
    bubbler1.appendChild(bubble1);
    bubble1.addEventListener('animationend', () => bubble1.remove());

    const bubble2 = document.createElement('div');
    const size2 = 6 + Math.random() * 12;
    bubble2.className = 'bubble2';
    bubble2.style.width = bubble2.style.height = size2 + 'px';
    bubble2.style.setProperty('--drift', (Math.random() * 40 - 20) + 'px');
    bubbler2.appendChild(bubble2);
    bubble2.addEventListener('animationend', () => bubble2.remove());

    const bubble3 = document.createElement('div');
    const size3 = 6 + Math.random() * 12;
    bubble3.className = 'bubble3';
    bubble3.style.width = bubble3.style.height = size3 + 'px';
    bubble3.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
    bubbler3.appendChild(bubble3);
    bubble3.addEventListener('animationend', () => bubble3.remove());

    const bubble4 = document.createElement('div');
    const size4 = 6 + Math.random() * 12;
    bubble4.className = 'bubble4';
    bubble4.style.width = bubble4.style.height = size4 + 'px';
    bubble4.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
    bubbler4.appendChild(bubble4);
    bubble4.addEventListener('animationend', () => bubble4.remove());
}, 300);