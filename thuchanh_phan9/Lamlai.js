function Check(){
    var month = parseInt(document.getElementById("month").value);
    switch(month){
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            document.getElementById("result").innerText = "This month has 31 days";
            break;
        case 4:
        case 6:
        case 9:
        case 11:
            document.getElementById("result").innerText = "This month has 30 days";
            break;
        default:
            document.getElementById("result").innerText = "This month has 28 days";
            break;
    }
}
