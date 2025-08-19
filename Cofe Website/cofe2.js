//right click//
document.oncontextmenu = () =>{
    alert("don't try right click")
    return false
}

//f2//
// document.onkeydown = e =>{
//     if(e.key == "f12"){
//         alert("hiii baby")
//         return false
//     }
//     //showing page//
//     if(e.ctrlkey && e.key == "u"){
//         alert("hiii baby")
//         return false
//     }
//     //copying anything//
//     if(e.ctrlkey && e.key == "c"){
//         alert("hiii baby")
//         return false
//     }
//     //paste anything from sc//
//     if(e.ctrlkey && e.key == "v"){
//         alert("hiii baby")
//         return false
//     }
// }