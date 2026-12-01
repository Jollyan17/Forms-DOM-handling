// Task 8: contactForm (Medium)
// Validate two fields, each with its own error.
//
// - Empty name: "Name is required" in #name-error.
// - Message shorter than 10 characters: "Message is too short" in #message-error.
// - Check both fields on every submit.
// - Both correct: show "Message sent" in #success and reset the form.
//
// Expected result:
// Submit empty: two errors.
// Correct data: no errors, "Message sent", empty fields.

// your code
const form=document.getElementById('form');
const input =document.getElementById('name');
const textarea =document.getElementById('text');
const nameError=document.getElementById('name-error');
const textError =document.getElementById('message-error');
const success =document.getElementById('success');

form.addEventListener('submit', (event)=>{
    event.preventDefault();
    let isValid=true;
    const nameVal=input.value.trim();
    const textMsg=textarea.value.trim();

    nameError.textContent='';
    textError.textContent='';
    success.textContent='';

    if(!nameVal){
        nameError.textContent='Name is required';
        isValid=false;
    }
    if(textMsg.length<10){
        textError.textContent='Message is too short';
        isValid=false;
    }
    if(isValid){
        success.textContent='Message sent';
        form.reset();
    }
})

