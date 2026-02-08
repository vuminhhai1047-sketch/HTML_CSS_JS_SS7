


let players = [];
let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];


let howMany = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

for (let i = 0 ; i < howMany ; i++ ) {

    let id; 
    let isDuplicate;
    do {
        isDuplicate = false;
        id = prompt("Nhập mã cầu thủ:");

        for (let j = 0; j < players.length; j++) {
            let parts = players[j].split("-");
            if (parts[0] === id) {
                isDuplicate = true;
                alert("Mã cầu thủ đã tồn tại, vui lòng nhập lại!");
                break;
            }
        }
    } while (isDuplicate);

    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
    } while (name.trim() === "");

    let positionPick;
    do {
        positionPick = Number(
            prompt("Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):")
        );
    } while (positionPick < 1 || positionPick > 4);

    let position = positions[positionPick - 1];

    players.push(`${id}-${name}-${position}`);

}

function printTeamRoster() {
    console.log("\nDanh sách đội bóng:");
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(
            `${i + 1}. Mã: ${parts[0]} - Tên: ${parts[1]} - Vị trí: ${parts[2]}`
        );
    }
}

printTeamRoster();