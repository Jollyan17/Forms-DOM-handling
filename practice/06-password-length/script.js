// Task 6: passwordLength (Medium)
// Check that the password is long enough.
//
// - Empty: "Password is required".
// - Shorter than 8 characters: "Use at least 8 characters".
// - Wrong password: add the class "invalid" to the input. Correct: remove it.
// - Correct: show "Password accepted" in #success.
//
// Expected result:
// "cat": red message and red input border.
// "sunflower1": only "Password accepted".

// your code
const form=document.getElementById('form');
const error=document.getElementById('error');
const success =document.getElementById('success');
const input =document.getElementById('password');

form.addEventListener('submit', (event)=>{
    event.preventDefault();

    const value=input.value.trim();

    if (!value){
        error.textContent='Password is required';
        success.textContent="";
        input.classList.add('invalid');
    }
    else if (value.length < 8){
        error.textContent='Use at least 8 characters';
        success.textContent="";
        input.classList.add('invalid');
    }
    else{
        error.textContent="";
        success.textContent='Password accepted';
        input.classList.remove('invalid');
    }
})