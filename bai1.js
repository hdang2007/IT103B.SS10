const player={
    Name: "Messi",

    Positon: "Forward",

    Age : 36,

    Goals: 25,

    assits: 15,
};

function showPlayerinfor(player) {
    console.log("Tên: " + player.Name)
    console.log("Vị trí: " + player.Positon)
    console.log("Tuổi: " + player.Age)
    console.log("Bàn thắng mùa này: " + player.Goals)
    console.log("Kiến tạo mùa này: " + player.assits)
    console.log("Tổng đóng góp: " + (player.Goals + player.assits))
}

showPlayerinfor(player);