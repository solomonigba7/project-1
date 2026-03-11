let count = 0;

const decrementbtn = document.querySelector(".btn3");
const clearbtn = document.querySelector(".btn4")
const incrementbtn = document.querySelector(".btn1");
const savebtn = document.querySelector(".btn2");
const result = document.querySelector(".result");
const previous = document.querySelector(".pp");


incrementbtn.addEventListener("click",  () => {
    count++;
    result.textContent = count;
});


savebtn.addEventListener("click",  () => {
    previous.textContent +=  " " + count +  " " + "~" 
    result.textContent = 0;
    count = 0;


})

decrementbtn.addEventListener("click", () => {
    count--
    result.textContent = count;
})

clearbtn.addEventListener("click", () => {
   result.textContent = 0;
    count = 0;
    previous.textContent = "previous count:";

})