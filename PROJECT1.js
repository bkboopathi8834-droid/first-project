const form=document.getElementById("fullform")
const username=document.getElementById("one")
const useremail=document.getElementById("two")
const firstpassword=document.getElementById("three")
const secondpassword=document.getElementById("four")


form.addEventListener("submit",(Event)=>{
    validate();
    Event.preventDefault();
})

function validate(){
    const nameval= username.value.trim()
    const emailval=useremail.value.trim()
    const pass1=firstpassword.value.trim()
    const pass2=secondpassword.value.trim()

    if(nameval === ""){
        seterror(username,"Username is required!")
    }
    else{
        setsuccess(username)
    }

    if(emailval===""){
        seterror(useremail,"Email is required")
    }
    else if(!validateemail(emailval)){
        seterror(useremail,"Please enter valid email")
    }
    else{
        setsuccess(useremail)
    }
    if(pass1===""){
        seterror(firstpassword,"Password is required")
    }
    else if(pass1.length <=8){
        seterror(firstpassword,"Password must be atleast 8 character")
    }
    else{
        setsuccess(firstpassword)
    }

    if(pass2===""){
        seterror(secondpassword,"Confirm password is required")
    }
    else if(pass2!==pass1){
        seterror(secondpassword,"Password is not match")
    }
    else{
        setsuccess(secondpassword)
    }
}

function seterror(element,message){
    const par =element.parentElement;
    const showerror =par.querySelector(".error");

    showerror.innerText=message;
    par.classList.add('error')
    par.classList.remove('success')
}
function setsuccess(element){
    const par=element.parentElement;
    const showerror=par.querySelector(".error")

    showerror.innerText="";
    par.classList.add('success')
    par.classList.remove('error')
}
const validateemail=(useremail)=>{
    return String(useremail)
    .toLowerCase()
    .match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)
}
