let users = document.getElementById("user")



const api = "http://213.230.108.224:49304"

function getUsers(){
     axios.get(api+"/api/v1/admin")
.then((response) =>{
    console.log(response.data);
    users.innerHTML=""
    response.data.forEach((element, index )=> {
        users.innerHTML+=`
                     <tr>
                     <td class="border-2 p-2">${index+1}</td>
                        <td class="border-2 p-2">${element.id} </td>
                         <td class="border-2 p-2">${element.username} </td>
                        <td class="border-2 p-2">${element.phone} </td>
                        <td class="border-2 p-2">${element.password} </td>
                         
                    </tr>`
    });
    
})
.catch((error) =>{
    console.log(error);
    
})
}
getUsers()
