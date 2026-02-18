let clients=document.getElementById("client")

const api="http://213.230.108.224:49304"

let admin=null

let addClientBtn = document.getElementById("addClientBtn");
let dialog= document.getElementById("dialog");
let closeModal = document.getElementById("closeModal");

addClientBtn.addEventListener("click", () => {
    dialog.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
    dialog.classList.add("hidden");
     
});


function getAdmin(){
    let token =localStorage.getItem("access_token")
    axios({
        url:api+"/api/v1/auth/decode",
        method:"GET",
        headers:{Authorization:token}
    })
    .then((res) =>{
admin=res.data

    })
    .catch((error) =>{
        console.log(error);
        window.location.replace("../login/login.html")
    })
}
getAdmin()



function handleSaveClient(){
    if(admin==null){
        alert("siz admin emassiz")
        window.location.replace("../login/login.html")
        return
    }
    let clientName = document.getElementById("clientName").value.trim();
    let clientPhone = document.getElementById("clientPhone").value.trim();
    let clientDept = document.getElementById("clientDept").value.trim();
    let clientPayment = document.getElementById("clientPayment").value.trim();


    if(clientName === ""){
        alert("Iltimos,  ismni kiriting");
        return;
    }
    if(clientPhone === "" || clientPhone.length != 9){
        alert("Iltimos, telefon raqamni kiriting");
        return;
    }
    
    if(clientDept === ""){
        alert("Iltimos, qarz summasini kiriting");
        return;
    }
   
    if(clientPayment === ""){
        alert("Iltimos, to‘lov summasini kiriting");
        return;
    }
  

let obj={
    userId:admin.id,
    name:clientName,
    phone:clientPhone,
    dept:clientDept,
    payment:clientPayment
}

axios.post(api+"/api/v1/client", obj)
.then((res) =>{
    console.log(res.data);
    getClients()
    dialog.classList.add("hidden");

    document.getElementById("clientName").value=""
    document.getElementById("clientPhone").value=""
    document.getElementById("clientDept").value=""
    document.getElementById("clientPayment").value=""
})
.catch((err)=>{
    console.log("klient saqlanmadi");
    
})
}

// let inputSearch= document.getElementById("inputSearch")

// inputSearch.addEventListener("keyup", (e) =>{
//    getClients(e.target.value)
    
// })


let searchClient = document.getElementById("searchClient")
searchClient.addEventListener("keyup",  (e)=> {
    // document.getElementById("input").value.toLowerCase()
    // element.name.toLowerCase().includes(input) 
  
    getClients(e.target.value)

})



function getClients(search){
console.log();

      axios.get(api+"/api/v1/client")
.then((response) =>{
    console.log(response.data);
    clients.innerHTML=""
 
    response.data.forEach((element, index) => {
        
        clients.innerHTML+=`
        <tr>
                        <td class="border-2 p-2">${index+1}</td>
                        <td class="border-2 p-2">${element.id}</td>
                        <td class="border-2 p-2">${element.name}</td>
                        <td class="border-2 p-2">${element.phone}</td>
                        <td class="border-2 p-2">${element.createdAt}</td>
                        <td class="border-2 p-2">${element.lastChangedAt}</td>
                        <td class="border-2 flex p-2 gap-2">
                        <button onclick="deleteClient('${element.id}')" class="bg-red-500 text-black p-2 h-[60px] rounded-xl text-sm">Delete</button>
                        <button  onclick="openDeptModal('${element.name}','${element.id}')" class="bg-green-500 text-black p-2 rounded-xl text-sm">Give a depts</button>
                        <button onclick="openModalPayment('${element.name}' , '${element.id}')" class="bg-yellow-500 text-black p-2 rounded-xl text-sm">Make a payment</button>
                        </td>
                    </tr>
        
                    `
     
       
    });
    
})
.catch((error) =>{
    console.log(error);
    
})

}
getClients("")



function deleteClient(clientId){
axios({
    url:api+`/api/v1/client/${clientId}`,
    method:"DELETE"
})

   

    .then((res) =>{
        alert("delete")
        getClients()
    })
    .catch("xato ")
}

let modalDept=document.getElementById("modalDept")
let clientAmount=document.getElementById("clientAmount")
let clientDescription=document.getElementById("clientDescription")



function hideModalDept(){
    modalDept.classList.add("hidden")
    document.getElementById("clientAmount").value=0
document.getElementById("clientDescription").value=""
clientId=""
}

let clientId=""

function openDeptModal(clientName,clientDeptId){
   document.getElementById("clientDeptName").innerHTML=clientName+"ga qarz berish"
    modalDept.classList.remove("hidden")
    clientId=clientDeptId
}

function handleSaveDept(){
    let clientAmount=document.getElementById("clientAmount").value
let clientDescription=document.getElementById("clientDescription").value
modalDept.classList.add("hidden")

if(clientAmount===""){
    alert("Amount bo'sh")
    return
}
if(clientDescription===""){
    alert("description bo'sh")
    return
}

let obj={
    attachmentId:null,
    userId:admin.id,
    clientId:clientId, 
    amount:clientAmount,
    description:clientDescription
}

axios ({
    url:api+"/api/v1/debts",
    method:"POST",
    data:obj
})
.then((res)=>{
   alert("qarz berildi")
      document.getElementById("clientAmount").value=""
     document.getElementById("clientDescription").value=""
   hideModalDept()
  
} )
.catch((error) =>{
    alert("xato" )
})
}

let modalPayment=document.getElementById("modalPayment")
let paymentAmount=document.getElementById("paymentAmount")
let paymentDescription=document.getElementById("paymentDescription")

function openModalPayment(name, id){
    clientId=id
    let text = document.getElementById("clientPaymentName")
    text.innerHTML=name
    modalPayment.classList.remove("hidden")
}

function hideModalPayment(){
         clientId=""
    let text = document.getElementById("clientPaymentName").innerHTML=clientPaymentName+"dan qarz olindi"
    text.innerHTML=""
     modalPayment.classList.add("hidden")
}

function handleSavePayment(){
    let paymentAmount=document.getElementById("paymentAmount").value
let paymentDescription=document.getElementById("paymentDescription").value


let obj={
    clientId:clientId,
    userId:admin.id,
    amount:paymentAmount,
    description:paymentDescription
}
//   document.getElementById("paymentAmount").value=""
//   document.getElementById("paymentDescription").value=""

let res=axios({
    url:api+"/api/v1/payment",
    method:"POST",
    data:obj
})


.then(res=>{
    console.log(res);
    
    alert("Qarz to'landi")
        document.getElementById("paymentAmount").value = ""
        document.getElementById("paymentDescription").value = ""

        hideModalPayment()
        getClients()
})
.catch(err=>{
    console.log(err);
    
    alert("xato ")
})
}