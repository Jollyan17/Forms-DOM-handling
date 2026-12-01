// Task 3: addNumbers (Easy)
// Show the sum of two inputs.
//
// - Convert both values with Number().
//
// Expected result:
// 5 and 10, then click: "Total: 15".

// your code
const first=document.getElementById('first');
const second=document.getElementById('second');
const btn=document.getElementById('add');
const p=document.getElementById('p');

btn.addEventListener("click", ()=>{
    p.textContent =`Total: ${Number(first.value) + Number(second.value)}`;
})