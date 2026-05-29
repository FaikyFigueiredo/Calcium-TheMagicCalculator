const input = document.getElementById("stringCalculus");

input.addEventListener("keydown", function(event){
    if(event.key != "Enter"){
        return;
    }
    const display = document.getElementById("result");
    const list = document.getElementById("listHistory");
    const string = input.value;
    const result = calculate();
    input.value = "";
    if(string.trim() == "" || Number.isNaN(result)){
        return;
    }
    if(display.textContent != ""){
        const newCalculus = document.createElement("li");
        newCalculus.textContent = display.textContent;
        list.appendChild(newCalculus);
        if(list.children.length > 5){
            list.removeChild(list.children[0]);
        }
    }
    display.textContent = string + " = " + result;
});
function calculate(){
    const string = input.value.trim();
    let values = [];
    let tempValue = 0;
    let operations = [];
    const signs = ['-','+','*','/'];
    for(let letter of string){
        try{
            if(signs.includes(letter)){
                operations.push(letter);
                values.push(tempValue);
                tempValue=0;
            }else if(!Number.isNaN(Number(letter)) && letter != ' '){
                tempValue *= 10;
                tempValue += Number(letter);
            }
        }catch{
            alert("YOUR CALCULUS IS INVALID!");
        }
    }
    values.push(tempValue);
    let result = values[0];
    for(let i = 0; i < operations.length; i++){
        const operator = operations[i];
        switch(operator){
            case '-':
                result -= values[i+1];
                break;
            case '+':
                result += values[i+1];
                break;
            case '*':
                result*=values[i+1];
                break;
            case '/':
                result/=values[i+1];
        }
    }
    return result;
}
