console.log("Durak League game loaded!");

const players = ["Саят", "Бот1", "Бот2", "Бот3", "Бот4", "Бот5"];
let scores = {};
let medals = {};
let cups = {};
players.forEach(p => { 
    scores[p] = 0; 
    medals[p] = {gold:0, silver:0, bronze:0}; 
    cups[p] = 0;
});

// Очки за место
const points = [5,4,3,2,1,0];

function medalIcon(type) {
    if (type === "gold") return '<img src="images/medals/gold_medal.png" width="24">';
    if (type === "silver") return '<img src="images/medals/silver_medal.png" width="24">';
    if (type === "bronze") return '<img src="images/medals/bronze_medal.png" width="24">';
    if (type === "cup") return '<img src="images/medals/champion_cup.png" width="28">';
    return "";
}

function playLeague() {
    // Лига = 12 игр
    for (let g=0; g<12; g++) {
        const shuffled = players.slice().sort(() => Math.random() - 0.5);
        for (let i = 0; i < shuffled.length; i++) {
            scores[shuffled[i]] += points[i];
            if (i === 0) medals[shuffled[i]].gold++;
            else if (i === 1) medals[shuffled[i]].silver++;
            else if (i === 2) medals[shuffled[i]].bronze++;
        }
    }
    return showTable();
}

function playCup() {
    // Берём топ-4 из таблицы
    const ranking = Object.entries(scores).sort((a,b) => b[1]-a[1]);
    const semi1 = [ranking[0][0], ranking[3][0]];
    const semi2 = [ranking[1][0], ranking[2][0]];
    
    const win1 = semi1[Math.floor(Math.random()*2)];
    const win2 = semi2[Math.floor(Math.random()*2)];
    const champion = [win1, win2][Math.floor(Math.random()*2)];
    
    cups[champion]++;
    
    return `<h2>🏆 Кубок: Чемпион — ${champion}</h2>` + showTable();
}

function showTable() {
    let html = "<h3>🏅 Таблица медалей и кубков</h3><table border='1' style='margin:auto;'>";
    html += "<tr><th>Игрок</th><th>Очки</th><th>Медали</th><th>Кубки</th></tr>";
    for (let p of players) {
        html += `<tr><td>${p}</td><td>${scores[p]}</td><td>`;
        html += medalIcon("gold")+" x"+medals[p].gold+" ";
        html += medalIcon("silver")+" x"+medals[p].silver+" ";
        html += medalIcon("bronze")+" x"+medals[p].bronze;
        html += `</td><td>${medalIcon("cup")} x${cups[p]}</td></tr>`;
    }
    html += "</table>";
    return html;
}

const container = document.getElementById("game-container");

const btnLeague = document.createElement("button");
btnLeague.textContent = "🎮 Сыграть Лигу (12 игр)";
btnLeague.onclick = () => {
    container.innerHTML = playLeague();
};
container.appendChild(btnLeague);

const btnCup = document.createElement("button");
btnCup.textContent = "🏆 Сыграть Кубок";
btnCup.onclick = () => {
    container.innerHTML = playCup();
};
container.appendChild(btnCup);
