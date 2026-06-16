const matches =
document.querySelectorAll(
".match"
);

const champion =
document.querySelector(
".champion"
);

let winners=[];

matches.forEach(
(match,index)=>{

const players =
match.querySelectorAll(
".player"
);

players.forEach(
(player)=>{

player.addEventListener(
"click",

()=>{

players.forEach(
p=>
p.classList.remove(
"winner"
)
);

player.classList.add(
"winner"
);

winners[index]=
player.textContent;

updateChampion();

}

);

}

);

}

);

function updateChampion(){

const selected =

document.querySelectorAll(
".winner"
);

if(
selected.length
){

champion.textContent =

"🏆 " +

selected[
selected.length-1
].textContent;

}

}

function resetFixture(){

document
.querySelectorAll(
".winner"
)

.forEach(
el=>
el.classList.remove(
"winner"
)
);

champion.textContent =

"Elegí ganadores";

winners=[];

}

const reset =

document.createElement(
"button"
);

reset.textContent =

"Reiniciar";

reset.className =

"reset-btn";

document.body.append(
reset
);

reset.addEventListener(
"click",
resetFixture
);
