

let playerIds = ["P001", "P002", "P003" , "P004" , "P005"];
let playerNames = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê văn C",
    "Phạm Văn D",
    "Hoàng Thị E",
];

let playerJerseyNumbers = [10 , 7, 8, 9, 11];

let id = prompt("Nhập mã cầu thủ muốn cập nhật: ");

let index = playerIds.indexOf(id);

if (index !== -1 ) {
    let newName = prompt("Nhập tên mới cho cầu thủ: ");

    let newNumber;
    do {
        newNumber = Number(prompt("Nhập số áo mới cho cầu thủ: "));
    } while (newNumber < 1 || newNumber > 99 );

    playerNames[index] = newName;
    playerJerseyNumbers[index] = newNumber;

    printPlayers();
} else {
    alert("Không tìm thấy cầu thủ với mã này!");
}

function printPlayers() {
    console.log("Danh sách cầu thủ hiện tại:");
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            `${i + 1}. ${playerIds[i]} - ${playerNames[i]} - Số áo: ${playerJerseyNumbers[i]}`
        );
    }
}

