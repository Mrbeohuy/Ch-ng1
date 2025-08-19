function Check1(){
    var a = parseInt(document.getElementById("number1").value);
    var b = parseInt(document.getElementById("number2").value);
    if (a%b == 0){
        document.getElementById("result1").innerText = "Yes";
    }else{
        document.getElementById("result1").innerText = "No";
    }

}
function Check2(){
    var age = parseInt(document.getElementById("age").value);
    if(age>= 15){
        document.getElementById("result2").innerText = "old enough to go to school";
    }else{
        document.getElementById("result2").innerText = "underage to go to school";
    }
}
function Check3(){
    let number = parseFloat(document.getElementById("zero").value)
    if (number == 0){
        document.getElementById("result3").innerText = "equal 0";
    }else if( number > 0){
        document.getElementById("result3").innerText = "greater than 0";
    }else{
        document.getElementById("result3").innerText = "less than 0";
    }

}
function Check4(){
    var score1 = parseFloat(document.getElementById("score1").value);
    var score2 = parseFloat(document.getElementById("score2").value);
    var score3 = parseFloat(document.getElementById("score3").value);
    var total = ((score1 + (score2*2) + (score3*3))/6);
    if (total >= 8.5){
        document.getElementById("result4").innerText = "Excellent";
    }else if(total >=6.5){
        document.getElementById("result4").innerText = "Good";
    }else if(total >=5 ){
        document.getElementById("result4").innerText = "Average";
    }else{
        document.getElementById("result4").innerText = "Weak";
    }
    document.getElementById("final_result").innerText = total.toFixed(2);
}

function Check5(){
    var sales = parseFloat(document.getElementById("sales").value);
    var commission ;
    if(sales > 20 ){
        commission = sales * 0.15;
        document.getElementById("result5").innerText = commission.toFixed(4);

    }else if (sales > 10){
        commission = sales * 0.1;
        document.getElementById("result5").innerText = commission.toFixed(4);
    }else if(sales > 5){
        commission = sales * 0.07;
        document.getElementById("result5").innerText = commission.toFixed(4);
    }else{
        commission = sales * 0.05;
        document.getElementById("result5").innerText = commission.toFixed(4);
    }
}