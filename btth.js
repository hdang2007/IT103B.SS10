let squad = [
    { id: 1, name: "CR7", goals: 10, position: "FW" },
    { id: 2, name: "M10", goals: 5,  position: "MF" },
    { id: 3, name: "C9",   goals: 0,  position: "DF" },
    { id: 4, name: "MBP", goals: 12, position: "FW" },
    { id: 5, name: "DEGEA", goals: 0,  position: "GK" }
];

function showSquad() {
    console.log("=> DANH SÁCH:");
    squad.forEach(player => {
        console.log(
            `Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`
        );
    });
}

function addPlayer() {
    let name = prompt("Nhập tên cầu thủ:");
    let goals = Number(prompt("Nhập số bàn thắng:"));
    let position = prompt("Nhập vị trí (FW/MF/DF/GK):");

    let newPlayer = {
        id: squad.length + 1,
        name: name,
        goals: goals,
        position: position
    };

    squad.push(newPlayer);
    alert("Đã thêm cầu thủ mới!");
}

function findPlayerById() {
    let id = Number(prompt("Nhập ID cầu thủ cần tìm:"));
    let player = squad.find(p => p.id === id);

    if (player) {
        console.log(player);
    } else {
        alert("Không tìm thấy cầu thủ!");
    }
}

function updateGoals() {
    let id = Number(prompt("Nhập ID cầu thủ vừa ghi bàn:"));
    let player = squad.find(p => p.id === id);

    if (player) {
        player.goals += 3;
        alert(`Đã cập nhật: ${player.name} hiện có ${player.goals} bàn thắng.`);
    } else {
        alert("Không tìm thấy cầu thủ!");
    }
}

function deletePlayer() {
    let id = Number(prompt("Nhập ID cầu thủ cần chuyển nhượng:"));
    let index = squad.findIndex(p => p.id === id);

    if (index !== -1) {
        squad.splice(index, 1);
        alert("Đã xóa cầu thủ khỏi đội!");
    } else {
        alert("Không tìm thấy cầu thủ!");
    }
}
let choice;

do {
    choice = prompt(
        "--- FOOTBALL MANAGER PRO ---\n" +
        "1. Xem đội hình\n" +
        "2. Thêm cầu thủ\n" +
        "3. Tìm kiếm (theo ID)\n" +
        "4. Cập nhật bàn thắng\n" +
        "5. Xóa cầu thủ (Chuyển nhượng)\n" +
        "0. Thoát\n\n" +
        "Bạn chọn:"
    );

    if (choice === "1") showSquad();
    else if (choice === "2") addPlayer();
    else if (choice === "3") findPlayerById();
    else if (choice === "4") updateGoals();
    else if (choice === "5") deletePlayer();
    else if (choice === "0") alert("Đã thoát chương trình!");
    else alert("Lựa chọn không hợp lệ!");

} while (choice !== "0");


