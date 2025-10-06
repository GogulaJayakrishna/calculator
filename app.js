 
//calculator program





const disp=document.getElementById("display")

function appendToDisplay(input){
    disp.value+=input;

}
function clearDisplay(){
    disp.value="";
}
function calculate(){
    try{
        disp.value=eval(display.value)
    }
    catch(e){
        disp.value="error";
    }
}