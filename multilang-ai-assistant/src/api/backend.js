const API_URL = "http://localhost:8080/api/users"

export async function createUser(name){

  const response = await fetch(API_URL,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({name})
  })

  return await response.json()
}

export async function getUsers(){

  const response = await fetch(API_URL)

  return await response.json()
}

export async function deleteUser(id){

  const response = await fetch(`${API_URL}/${id}`,{
    method:"DELETE"
  })

  return response.ok
}