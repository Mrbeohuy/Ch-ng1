function Check5(){
    var sales = parseFloat(document.getElementById("sales").value);
    var commission ;
    if(sales > 20 ){
        commission = sales * 0.15;
        document.getElementById("result5") = commission.toFixed(4);

    }else if (sales > 10){
        commission = sales * 0.1;
        document.getElementById("result5") = commission.toFixed(4);
    }else if(sales > 5){
        commission = sales * 0.07;
        document.getElementById("result5") = commission.toFixed(4);
    }else{
        commission = sales * 0.05;
        document.getElementById("result5") = commission.toFixed(4);
    }
    fori
}