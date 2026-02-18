
const api="http://213.230.108.224:49304"

function login(){
    console.log("salom");
    
    let loginbtn=document.getElementById("loginbtn")
    let password=document.getElementById("password")

    let obj={
        phone:loginbtn.value,
        password:password.value,
        rememberMe:false
    }
   axios.post(api+"/api/v1/auth/login", obj)
   .then((response) =>{
    console.log(response.data.access_token);
    localStorage.setItem("access_token", response.data.access_token)

    window.location.replace("../admins/admins.html")
    
   })
   .catch((error) =>{
    alert("login yoki parol notog'ri ⛔ Iltimos qaytadan kiriting")
    
   })
  
}
