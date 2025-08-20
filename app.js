const abttn = document.getElementById("clickFind");
const breturnbttn = document.getElementById("clickReset");
const cinputtxt = document.getElementById("txtareabox");
const dcopy = document.getElementById("copynumber");
const eresult = document.getElementById("result");
const fresultbox = document.getElementById("resultbox");

abttn.addEventListener("click",function(){
const copies = parseInt(dcopy.value);

if(cinputtxt.value != ""){
    let finaloutput = "";
    for(let i=0; i<copies; i++){
        finaloutput += cinputtxt.value +"<br><br>";
    }
    eresult.innerHTML = finaloutput;
    fresultbox.style.display ="flex";
}else{
    alert("please enter your text");
}

});


breturnbttn.addEventListener("click",function(){
 cinputtxt.value = "";
 fresultbox.style.display ="none";
 dcopy.value = 1;
});