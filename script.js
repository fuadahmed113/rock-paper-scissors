const user = document.querySelector(".user");
const cpu = document.querySelector(".cpu");
const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissors = document.querySelector(".scissors");
const statusQ = document.querySelector(".status");

const cpuChoice = () => {
    random = Math.floor(Math.random() * 3) + 1;
    return random;
}

rock.addEventListener("click", () => {
    cpuChoice();
    window.requestAnimationFrame(() => {
        statusQ.innerText = "Wait"
        user.classList.add('user-side');
        cpu.classList.add('cpu-side');
    });
    if (random === 1) {
        
    }

})