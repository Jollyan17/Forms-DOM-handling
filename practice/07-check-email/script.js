// Task 7: checkEmail (Medium)
// Validate an email address.
//
// - Empty: "Email is required".
// - No "@" or no ".": "Enter a valid email".
// - Correct: show "Subscribed" in #success and empty the form with reset().
//
// Expected result:
// "sara": "Enter a valid email".
// "sara@mail.com": "Subscribed" and an empty input.

// your code
const form=document.getElementById('form');
const error=document.getElementById('error');
const success =document.getElementById('success');
const input =document.getElementById('email');

form.addEventListener('submit', (event)=>{
    event.preventDefault();

const emalV=input.value.trim();

if (!emalV){
    success.textContent="";
    error.textContent="Email is required";
    return;
}


    if(!emalV.includes('@') || !emalV.includes('.' )) {
        error.textContent="Enter a valid email";
        success.textContent=" ";
        return;
    }
    error.textContent=" ";
    success.textContent='Subscribed';
    form.reset();
})