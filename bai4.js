


let player = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];

function printTeamRoster() {
    for ( let i = 0; i < player.length ; i++ ) {
        let part = player[i].split("-");
        console.log(`
            STT${i + 1}: Mã: ${part[0]} | Tên: ${part[1]} | Vị trí: ${part[2]}
            `);
    }
}

function countPlayerByPosition() {
    let result = [];
    for ( let j = 0 ; j < player.length ; j++ ) {
        let count = player[j].split("-")[2];
        
        if (result[count]) {
            result[count]++;
        } else {
            result[count] = 1;
        }
    }

    return result;
}

function hasGoalKeeper() {
    for (let i = 0; i < player.length; i++) {
        let position = player[i].split("-")[2];
        if (position === "Thủ môn") {
            return true;
        }
    }
    return false;
}



printTeamRoster();
console.log(countPlayerByPosition(player));
console.log(hasGoalKeeper());