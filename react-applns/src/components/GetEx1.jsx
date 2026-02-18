import axios from "axios";
import { useEffect,useState } from "react";

const GetEx1 = ()=>{
    const [user,setUser] = useState([]);
    const get_users =  async ()=>{
       const {data} =  await axios.get(`https://jsonplaceholder.typicode.com/users`);
        console.log(data);  //list of Objects
        setUser(data);
    }

    useEffect(()=>{
        get_users();
    })

    return(
        <>
        <table border={1}
              align="center"
              cellPadding={10}
              cellSpacing={10}>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>email</th>
                        <th>name</th>
                        <th>phone</th>
                        <th>username</th>
                        <th>website</th>
                        <th>address</th>
                        <th>company</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        user.map((element,index)=>{
                            return (<tr key={index}>
                                
                                <td>{element.id}</td>
                                <td>
  <a href={`mailto:${element.email}`}>
    {element.email}
  </a>
</td>

                                <td>{element.name}</td>
                                <td>
                                     <a href={`tel:${element.phone}`}>
                                        {element.phone}
                                     </a>
                                </td>

                                <td>{element.username}</td>
                                <td>{element.website}</td>
                               <td>
  <b>City:</b> {element.address.city} <br />
  <b>Street:</b> {element.address.street} <br />
  <b>Suite:</b> {element.address.suite} <br />

  <b>Location:</b>
  <a
    href={`https://www.google.com/maps?q=${element.address.geo.lat},${element.address.geo.lng}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    {element.address.geo.lat}, {element.address.geo.lng}
  </a>
</td>

                                <td>
                                 <b>Bs:</b>    {element.company.bs}
                                <b>CatchPhrase:</b> {element.company.catchPhrase}
                                <b>name:</b>        {element.company.name}
                                </td>
                                 </tr>)
                        })
                    }
                </tbody>
                <tfoot></tfoot>
             
        </table>
        </>
    )

  

}
export default GetEx1;


