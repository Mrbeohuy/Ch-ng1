function inSo() {
    var nhapSo = parseInt(document.getElementById("so").value);
    var output = ""; // Chuỗi lưu kết quả

    for (var i = 0; i <= nhapSo; i++) {
        output += i + " "; // Nối số vào chuỗi kết quả
        console.log(i); // Hiển thị trên console
    }

    document.getElementById("kq").innerText = output; // Hiển thị trên giao diện
}
