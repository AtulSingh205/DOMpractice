let a=document.querySelectorAll(".box");
let idx=1
for(div of a){
    div.innerText=`new unique value ${idx}`;
    idx++
}
// a[0].innerText="4star"
// a[1].innerText="4star"
// a[2].innerText="5star"