
function ChangeMoney() {
    var input = parseFloat(document.getElementById("Amount").value);
    var fromCurrency = document.getElementById("From").value;
    var toCurrency = document.getElementById("To").value;
    var x
    if (fromCurrency=="USD" && toCurrency=="VND"){
         x=input*24000;
    } 
    else if(fromCurrency=="USD" && toCurrency=="USD"){
         x = input;

    }
    else if(fromCurrency=="VND" && toCurrency=="USD"){
         x = input*(1/24000);

    }else{
         x =input;
    }
    document.getElementById("Result").value = x.toFixed(2); 
} 
 

