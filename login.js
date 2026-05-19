let email = document.getElementById("inputEmail")
let password = document.getElementById("inputPassword")
let eyeIcon = document.querySelector(".fa-solid")



let dummyUsers = [

    {
        fullName : "Huzaifa kareem",
        email:"huzafa48@gmail.com",
        password : "12345678"
    },
    {
        fullName : "fayyan hussain",
        email:"fayyanhr@gmail.com",
        password : "qwertyuiop"
    },
    {
        fullName : "umair",
        email:"umair@gmail.com",
        password : "12345678"
    },


]

function loginHandler () {
    let isEmailExist = null;
    let currentUser = null;
    console.log("login handler chlaaa ==>")

    if(!email.value.trim() || !password.value.trim()){
        return sweety("error", "Oops", "Please fill all the fields")
    }

    for(let i = 0; i < dummyUsers.length; i++){
        if(dummyUsers[i].email == email.value){
            console.log(dummyUsers[i].email == email.value);
            isEmailExist = true

            if(isEmailExist && dummyUsers[i].password == password.value){
                currentUser = dummyUsers[i]
                console.log("current user -->",currentUser);
                
                break;
            }
        }
    }

    if(!isEmailExist || !currentUser){
        return sweety("error","Oops","Invalid Credentials!")
    }



     if(currentUser){
        console.log("Huzaifa kareem",currentUser);
         sweety("success", "Okay", "User logged in successfully!")

         setTimeout(() => {

             window.location.href = "../index.html"
         }, 1500)

      }
}

function sweety (icon,title,text) {
    return Swal.fire({
      icon,
      title,
      text,
    });
    }


    function toggleEye (){
        if(password.type == "password"){
            password.type = "text"
           eyeIcon.className = "fa-solid fa-eye-slash"
           return
        }

        if(password.type =="text"){
            password.type = "password"
           eyeIcon.className = "fa-solid fa-eye"
           return
        }
    }