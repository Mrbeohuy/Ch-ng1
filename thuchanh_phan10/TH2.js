function nhapSo() {
    var so;
    do {
        so = parseInt(prompt("Nhập số từ 1 đến 10:"));
    } while (isNaN(so) || so < 1 || so > 10);

    alert("Bạn đã nhập đúng: " + so);
}