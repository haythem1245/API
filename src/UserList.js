import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
    const [listuser, setListuser] = useState([]);
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then(response => { setListuser(response.data)})
    
    .catch(error => {
        console.error('erreur lors du chargement des utilisateurs :',error)
    })
    },[]);
   return(
    <div>
      <h2>Liste des utilisateurs</h2>
      <ul>
        {listuser.map(user => (
          <li key={user.id}>{user.name} ({user.email})</li>
        ))}
      </ul>
    </div>
   ) 
}
export default UserList;