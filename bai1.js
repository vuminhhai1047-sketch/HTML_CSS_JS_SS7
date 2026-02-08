

let playerIds = [];
let playerPositions = [];
let positions = ["Thủ môn" , "Hậu vệ" , "Tiền vệ" , "Tiền đạo"];

let howMany = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

for( let i = 0 ; i < howMany ; i++ ) {
    console.log(`Nhập cầu thủ ${i + 1 } : `);


    let id;
    do {
        id = prompt("Mã cầu thủ: ");
        if (playerIds.includes(id)) {
            alert("Mã cầu thủ đã tồn tại , vui lòng nhập lại!");
        }
    } while (playerIds.includes(id));

    let positionPick;
    do {
        positionPick = prompt("Vị trị (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo) : ");

    } while ( positionPick < 1 || positionPick > 4 );


    playerIds.push(id);
    playerPositions.push(positions[positionPick - 1 ]);

}


function printTeamRoster() {
    console.log(`\nĐội bóng hiện tại (${playerIds.length} cầu thủ):`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
    }
}

function findPlayersByPosition(position) {
    let indexes = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            indexes.push(i);
        }
    }
    return indexes;
}




let count = Number(prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn , 2: Hậu vệ , 3: Tiền vệ , 4: Tiền đạo)"));
let selectionPosition = positions[count - 1 ];


printTeamRoster();

let result = findPlayersByPosition(selectionPosition);
console.log(`\nSố cầu thủ ở vị trí ${selectionPosition}: ${result.length}`);
console.log(`Các chỉ số cầu thủ ở vị trí ${selectionPosition}: ${result.join(", ")}`);











