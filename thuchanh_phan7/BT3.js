function add(){
    let number1=parseFloat(document.getElementById("text1").value);
    let number2=parseFloat(document.getElementById("text2").value);
    let Result=number1+number2;

    
    document.getElementById("Result").value = Result; 
}
function minus(){
    let number1=parseFloat(document.getElementById("text1").value);
    let number2=parseFloat(document.getElementById("text2").value);
    let Result=number1-number2;

    
    document.getElementById("Result").value = Result; 
}
function multiply(){
    let number1=parseFloat(document.getElementById("text1").value);
    let number2=parseFloat(document.getElementById("text2").value);
    let Result=number1*number2;

    
    document.getElementById("Result").value = Result; 
}
function divide(){
    let number1=parseFloat(document.getElementById("text1").value);
    let number2=parseFloat(document.getElementById("text2").value);
    let Result=number1/number2;

    if(number2!=0){
    document.getElementById("Result").value = Result.toFixed(2); 
    }
}