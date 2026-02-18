let payments=document.getElementById("payments")


const api="http://213.230.108.224:49304"

function getPayments(){
     axios.get(api+"/api/v1/payment")
.then((response) =>{
    console.log(response.data);
    payments.innerHTML=""
    response.data.forEach(element => {
        payments.innerHTML+=`
        <tr>
                        <td class="border-2 p-2 text-blue-800">${element.id}</td>
                        <td class="border-2 p-2 text-blue-800">${element.clients.name}</td>
                        <td class="border-2 p-2 text-blue-800">${element.amount}</td>
                        <td class="border-2 p-2 text-blue-800">${element.createdAt}</td>
                        <td class="border-2 p-2 text-blue-800">${element.description}</td>
                        <td class="border-2 p-2 text-blue-800">${element.user.name}</td>
                    </tr>
        `
        
    });
    
})
.catch((error) =>{
    console.log(error);
    
})
}
getPayments()
