var inputtag = document.getElementById("display")
var numbers = document.querySelectorAll(".num")
var operator = document.querySelectorAll(".opr")
const clrs = document.querySelector(".clear")
const eql = document.querySelector(".equal")

numbers.forEach(nums => {
    nums.addEventListener("click", () => {
        inputtag.value += nums.textContent;
    })
});
operator.forEach(optr => {
    optr.addEventListener("click", () => {
        inputtag.value += optr.textContent;
    })
});
clrs.addEventListener("click", () => {
    inputtag.value = '';
})
eql.addEventListener("click", () => {
    try {
        inputtag.value = eval(inputtag.value)
    }
    catch (err) {
        inputtag.value = "Error";
    }
})