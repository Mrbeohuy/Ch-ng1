function Calculate_weight_index(){
    var weight = parseFloat(document.getElementById("text1").value);
    var height = parseFloat(document.getElementById("text2").value);
    var bmi = weight/(height*height)
    if (bmi < 18.5) {
        document.getElementById("result").innerText = "Underweight";
    } else if (18.5 <= bmi && bmi < 25) {
        document.getElementById("result").innerText = "Normal";
    } else if (25 <= bmi && bmi < 30) {
        document.getElementById("result").innerText = "Overweight";
    } else {
        document.getElementById("result").innerText = "Obese";
    }
    
    document.getElementById("bmi").innerText = "Chỉ số BMI là: " + bmi.toFixed(4);


    
}
// học thêm về document.write và .innerText


