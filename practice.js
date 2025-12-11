homeEl=document.getElementById("home-el")
guestEl=document.getElementById("guest-el")
let score1=0
let score2=0

function SAdd1() {
    score1=score1+1
   homeEl.textContent=score1
}

function SAdd2() {
    score1=score1+2
    homeEl.textContent=score1
}

function SAdd3() {
    score1=score1+3
    homeEl.textContent=score1
}

function GAdd1() {
    score2=score2+1
    guestEl.textContent=score2
}
function GAdd2() {
    score2=score2+2
    guestEl.textContent=score2
}

function GAdd3() {
    score2=score2+3
    guestEl.textContent=score2
}


function reset1() {
        homeEl.textContent=0    
    }

function reset2() {
    guestEl.textContent=0
}