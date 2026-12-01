// Task 1: readName (Easy)
// Greet the user with the name from the input.
//
// - Read the value inside the click listener.
// - The message is "Hello, " and the name.
//
// Expected result:
// Type "Aisha" and click: "Hello, Aisha".

// your code
const btn=document.getElementById('greet');
const input=document.getElementById('name');
const msg =document.getElementById('message');
btn.addEventListener('click', ()=>{
    btn.textContent = 'Greet again ';
    msg.textContent=`Hello,${input.value}`;
})