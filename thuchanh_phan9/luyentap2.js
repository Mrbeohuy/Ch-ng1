function kiemTra(){
    var tienDien = parseFloat(document.getElementById("tienDien").value);
    var tong;
    if (tienDien <= 50){
        tong = tienDien*1.893;

    }
    else if(tienDien <= 100){
        tong = 50*1.893 + ((tienDien-50)*1.956);
    }
    else if (tienDien <= 200){
        tong = 50*1.893 + 50*1.956 + ((tienDien-100)*2.271);
    }
    else if(tienDien<=300){
        tong = 50*1.893 + 50*1.956 +100*2.271+((tienDien-200)*2.860);
    }
    else if(tienDien<=400){
        tong = 50*1.893 + 50*1.956 +100*2.271 + 100*2.860 + ((tienDien-300)*3.197);
    }
    else{
        tong = 50*1.893 + 50*1.956 +100*2.271 + 100*2.860 + 100*3.197 +((tienDien-400)*3.302);
    }
    document.getElementById("ketQua1").innerText = tong.toFixed(4);

}



function chuyenDoi(){
    var doC = parseFloat(document.getElementById("doC").value);
    var ketQua = (doC*(9/5)) + 32;
    document.getElementById("ketQua2").innerText = ketQua.toFixed(2);
}

function Chuyen(){
    var met = parseFloat(document.getElementById("met").value);
    var ketQua3 = met *  3.2808;
    document.getElementById("ketQua3").innerText = ketQua3.toFixed(2);
}

function pt2(){
    var a =parseFloat(document.getElementById("soA").value);
    var b =parseFloat(document.getElementById("soB").value);
    var c =parseFloat(document.getElementById("soC").value);
    var delta = (b*b)-(4*a*c);
    if (a != 0){
        if(delta<0){
            document.getElementById("ketQua4").innerText = "vô nghiệm";
        }else if(delta ==0){
            let x =-b/(2*a);
            document.getElementById("ketQua4").innerText = "phuong trình có nghiệm kép là: "+ x;
        }else{
            let x1 = (-b + Math.sqrt(delta)) / (2*a);
            let x2 = (-b - Math.sqrt(delta)) / (2*a);
            document.getElementById("nghiem1").innerText = "Phương trình có nghiệm x1 = " +x1;
            document.getElementById("nghiem2").innerText = "Phương trình có nghiệm x2 = " +x2;

        }

    } else{
        document.getElementById("ketQua4").innerText = "a phải khác 0" ;
    }
    
}