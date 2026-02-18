let depts=document.getElementById("depts")


const api="http://213.230.108.224:49304"

function getDepts(){
    axios.get(api + "/api/v1/debts", {
        headers: {
            Authorization: "Bearer " + localStorage.getItem("access_token")
        }
    })

.then((response) =>{
    console.log(response.data);
    depts.innerHTML=""
    response.data.forEach(element => {
        let rang="bg-yellow-500"
        if(element.soldo==element.amount){
            rang="bg-green-500"
        }
        if(element.soldo==0){
            rang="bg-red-500"
        }
        depts.innerHTML+=`
        <tr>           
                        
                        <td class="border-2 p-2  ${rang}">${element.clients.name}</td>
                        <td class="border-2 p-2  ${rang}">${element.amount}</td>
                        <td class="border-2 p-2  ${rang}">${element.description}</td>
                        <td class="border-2 p-2  ${rang}">${element.soldo}</td>
                        <td class="border-2 p-2  ${rang}">${element.status?"To'lanmagan":"To'lagan"}</td>
                        <td class="border-2 p-2  ${rang}">${element.user.phone}</td>
                    </tr>
        `
        
    });
    
})
.catch((error) =>{
    console.log(error);
    
})
}
getDepts()
