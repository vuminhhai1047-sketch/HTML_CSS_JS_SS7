


let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];





function getShortestPlayerName() {

    let shortest = players[0].split("-")[1];

    for (let i = 0 ; i < players.length ; i++ ) {

        let short = players[i].split("-")[1];

        if (shortest.length > short.length ) {
            shortest = short;
        }
    }

    return shortest;
}


console.log(getShortestPlayerName());


function countPlayersWithPositionLeng(length) {

    let count = 0;

    for (let j = 0 ; j < players.length ; j++ ) {
        let position = players[j].split("-")[2];

        if (position.length > length ) {
            count++;
        }
    }

    return count++;

}

console.log(countPlayersWithPositionLeng(7));


