var Name= document.getElementById("Name")
var email = document.getElementById("email")
var password = document.getElementById("password")
var confrompassword = document.getElementById("confrompassword")
var address = document.getElementById("address")
var contact = document.getElementById("contact")
var submitbtn = document.getElementById("submitbtn")

Name.addEventListener("keypress",function(e){
    console.log(Name.value)
    submitbtn.disabled=false
   if(e.keyCode==13){
        Submit()
    }
})
email.addEventListener("keypress",function(e){
    console.log(email.value)
    submitbtn.disabled=false
    if(e.keyCode==13){
        Submit()
    }
})
password.addEventListener("input", function() {
    if (password.value.length < 8) {
        console.log("Password too short");
    }
});
password.addEventListener("keypress",function(e){
    console.log(password.value)
    submitbtn.disabled=false
     if(e.keyCode==13){
        Submit()
    }
})

confrompassword.addEventListener("keypress",function(e){
    console.log(confrompassword.value)
    submitbtn.disabled=false
    if(e.keyCode==13){
        Submit()
    }
})
address.addEventListener("keypress",function(e){
    console.log(address.value)
    submitbtn.disabled=false
    if(e.keyCode==13){
        Submit()
    }
})
contact.addEventListener("input", function () {
    contact.value = contact.value.replace(/[^0-9]/g, '');
});
contact.addEventListener("keypress",function(e){
    console.log(contact.value)
    submitbtn.disabled=false
    // contact.value = contact.value.replace(/[^0-9]/, '');
     if(e.keyCode==13){
        Submit()
    }
})


function Submit() {
    console.log(submitbtn)
    submitbtn.disabled = true
    console.log(email.value)
       if (Name.value == ""&&email.value == "" &&password.value == "" &&contact.value == ""&&confrompassword.value ==""&&address.value == "") {

        Toastify({
            text: "Enter name email password contact number addrees",
            duration: 3000,
            // close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();


    }
        else if (email.value == "" &&password.value == "" &&contact.value == ""&&confrompassword.value ==""&&address.value == "") {

        Toastify({
            text: "Enter  Email password contact number addrees",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #7300ff, #c9883d)",
            },

        }).showToast();


    }
      else if (password.value == "" &&contact.value == ""&&confrompassword.value ==""&&address.value == "") {

        Toastify({
            text: "Enter  Password contact number addrees",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #7300ff, #c9883d)",
            },

        }).showToast();


    }
      else if (contact.value == ""&&confrompassword.value ==""&&address.value == "") {

        Toastify({
            text: "Enter  Contact confrompassword  addrees",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #7300ff, #c9883d)",
            },

        }).showToast();


    }
          else if (confrompassword.value ==""&&contact.value ==""&&address.value == "") {

        Toastify({
            text: "Enter   confrompasssword  contact addrees",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #7300ff, #c9883d)",
            },

        }).showToast();


    }
    else if (contact.value ==""&&address.value == "") {

        Toastify({
            text: "Enter   addrees contact ",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #7300ff, #c9883d)",
            },

        }).showToast();


    }
    
         else if (Name.value == "") {

        Toastify({
            text: "Enter name",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();
    }
     else if (email.value == "") {

        Toastify({
            text: "Enter your email",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();
    }
   
    else if (password.value == "") {

        Toastify({
            text: "Enter password",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();
    }
    else if (password.value.length < 8) {
        //   console.log("Length Check Working");

        Toastify({
            text: "Enter 8 chater",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();
    }
    else if (!(/\d.*\d/.test(password.value))) {

    Toastify({
        text: "Password must contain at least 2 numbers",
        duration: 3000,
    }).showToast();

}
else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password.value)) {

    Toastify({
        text: "Password must contain at least 1 special character",
        duration: 3000,
    }).showToast();

}
    else if (confrompassword.value == "") {

        Toastify({
            text: "Enter confrompassword",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();
    }
    else if (password.value !== confrompassword.value){

        Toastify({
            text: "Enter password confrom passrors must bi same",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();
    }
     else if (address.value == "") {

        Toastify({
            text: "Enter your addrees",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();
    }

    else if (contact.value == "") {

        Toastify({
            text: "Enter NUMBER",
            duration: 3000,
            close: true,
            //    destination: "https://youtube.com",
            //    newWindow: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },

        }).showToast();


    }
  
    setTimeout(() => {
        submitbtn.disabled = false
    }, 3000)
}


