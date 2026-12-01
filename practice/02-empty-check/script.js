// Task 2: emptyCheck (Easy)
// Greet the user, or ask for the name when the input is empty.
//
// - Use trim() on the value.
// - Empty value: "Please type your name".
// - Otherwise: "Hello, " and the name.
//
// Expected result:
// Only spaces and click: "Please type your name".
// "  Omar  " and click: "Hello, Omar".

// your code
const btn=document.getElementById('greet');
const input=document.getElementById('name');
const msg =document.getElementById('message');

btn.addEventListener('click', ()=>{

    if (!input.value.trim()){
        msg.textContent= 'Please type your name';
        msg.classList.add('error');
        msg.classList.remove('success');
        return;
    }
    msg.textContent=`Hello,${input.value}`;
    msg.classList.add('success');
        msg.classList.remove('error');
})