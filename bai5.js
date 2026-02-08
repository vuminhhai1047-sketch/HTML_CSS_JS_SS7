



let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];


function getAllPositions () {

    let result = [];

    for (let i = 0 ; i < players.length ; i++ ) {
        
        let count = players[i].split("-")[2];
         if (!result.includes(count)) {
             result.push(count);
        }
    }

    return result;
}


console.log(getAllPositions());

function findPlayersWithLongestName() {

    let longest = [];

    for ( let j = 0 ; j < players.length ; j++ ) {

        let long = players[j].split("-")[1];
        if ( longest.length < long.length ) {
            longest = long;
        }

    }

    return longest;
}


console.log(findPlayersWithLongestName());

function countPlayersStartingWithLetter(letter) {

    let count = 0;
    let lowerLetter = letter.toLowerCase();

    for ( let k = 0 ; k < players.length ; k++ ) {

        let name = players[k].split("-")[1];

        if (name[0].toLowerCase() === lowerLetter ) {
            count++;
        }
    }

    return count;
}

console.log(countPlayersStartingWithLetter("n"));



