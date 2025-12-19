let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let homescore = 0
let guestscore = 0


function add1() {
    homescore = homescore + 1
    homeScore.textContent = homescore
}

function add2() {
    homescore = homescore + 2
    homeScore.textContent = homescore
}
   
function add3() {
    homescore = homescore + 3
    homeScore.textContent = homescore
}

function add1g() {
    guestscore = guestscore + 1
    guestScore.textContent = guestscore
}

function add2g() {
    guestscore = guestscore + 2
    guestScore.textContent = guestscore
}
   
function add3g() {
    guestscore = guestscore + 3
    guestScore.textContent = guestscore
}