function checkLeapYear(){
    var result;
    var checkleap = parseInt(document.getElementById("yearInput").value);
    if(checkleap%4==0 && checkleap%100 != 0){
        result=document.write(""+ checkleap     +" la Nam nhuan");

    } if(checkleap%400==0 && checkleap%100==0){
        result=document.write(""+ checkleap     +" la Nam nhuan");

    }else{
        result=document.write(""+ checkleap     +" khong la Nam nhuan");
    }
    document.getElementById("result").value = result;



}