// "use client"

// import axios from "axios"
// import { useEffect, useState } from "react"

// function home(){

//   const[frm,setfrm]=useState([])
//   const[shw,setshw]=useState([])
//   const[edit,setedit]=useState([])


// function datainsert(e){

//   const{name,value}=e.target
//   setfrm({...frm,[name]:value})
  
// }

// function datasubmit(e){
  
//   // axios.post('http://localhost:3001/Practice',frm)
  
//   // axios.post(`https://cms.maitretech.com/chintu/items/Practice17?fields=*.*.*,`)
//   axios.post('https://cms.maitretech.com/chintu/items/practice17',frm)
  
//   .then(alert('data insert !!!'))
// }

// useEffect((e)=>{
  
//   // axios.get('http://localhost:3001/Practice')
 
//   axios.get('https://cms.maitretech.com/chintu/items/Practice17?fields=*.*.*')
 
//   .then(res=>{
//     setshw(res.data)

//   })

// })

// function del(id){
//   axios.delete(`http://localhost:3001/Practice/${id}`)
//   .then(alert("data deleted successfully"))
// }

// function dataedit(e){
//   const{name,value}=e.target
//   setedit({...edit,[name]:value})
// }
// function finalsubmit(id){
//   axios.put(`http://localhost:3001/Practice/${edit.id}`,edit)
//   .then(alert('data edit succ !!!'))
// }

//   return(<>
  
// <form onSubmit={datasubmit}>
// name: <input type="text" name="name"   onChange={datainsert}/>
// age: <input type="number" name="age"   onChange={datainsert}/>
// city: <input type="text" name="city"   onChange={datainsert}/>
// phone: <input type="number" name="phone"  onChange={datainsert}/>

// <input type="submit" value='submit'/>

// </form>

// <table className="border-2 borderCollapse-collapse mt-20">
//   <thead>
   
//     <tr>
      
//       <th className="p-10 border-1">ID</th>
//       <th className="p-10 border-1">NAME</th>
//       <th className="p-10 border-1">AGE</th>
//       <th className="p-10 border-1">CITY</th>
//       <th className="p-10 border-1">PHONE</th>
//       <th className="p-10 border-1">DELETE</th>
//       <th className="p-10 border-1">EDIT</th>

//     </tr>

//   </thead>

//   <tbody>
//     {shw.map((e) => {
//       return (

//         <tr key={e.id}>
//           <td className="p-10 border-1">{e.id}</td>
//           <td className="p-10 border-1">{e.name}</td>
//           <td className="p-10 border-1">{e.age}</td>
//            <td className="p-10 border-1">{e.city}</td>
//            <td className="p-10 border-1">{e.phone}</td>
          
//           <td className="p-10 border-1"><button onClick={()=>del(e.id)} >DELETE</button></td>
//           <td className="p-10 border-1"><button onClick={()=>setedit(e)} >EDIT</button></td>

//         </tr>

//       );
//     })}
  
//   </tbody>

// </table>

  
// <form onSubmit={finalsubmit}>
// name: <input type="text" name="name" value={edit.name} onChange={dataedit}/>
// age: <input type="number" name="age" value={edit.age}  onChange={dataedit}/>
// city: <input type="text" name="city" value={edit.city}  onChange={dataedit}/> 
// phone: <input type="number" name="phone" value={edit.phone}   onChange={dataedit}/>
// <input type="submit" value='submit'/>



// </form>

//   </>)
// }
// export default home




"use client";

import axios from "axios";
import { useEffect, useState } from "react";

function Home() {
  const [frm, setFrm] = useState([]);
  const [shw, setShw] = useState([]);
  const [edit, setEdit] = useState([]);

  // Form input handler
  function datainsert(e) {
    const { name, value } = e.target;
    setFrm({ ...frm, [name]: value });
  }

  // Submit new data to API
  function datasubmit(e) {
    e.preventDefault();
    axios
      .post("https://cms.maitretech.com/chintu/items/practice17", frm)
      .then(() => alert("Data inserted successfully!"))
      .catch((err) => console.log(err));
  }

  // Fetch data from CMS on component mount
  useEffect(() => {
    axios
      .get("https://cms.maitretech.com/chintu/items/practice17?fields=*.*")
      .then((res) => setShw(res.data.data)) // Ensure to access `data` object returned by Directus
      .catch((err) => console.log(err));
  }, []);

  // Delete data by ID
  function del(id) {
    axios
      .delete(`https://cms.maitretech.com/chintu/items/practice17/${id}`)
      .then(() => alert("Data deleted successfully!"))
      .catch((err) => console.log(err));
  }

  // Edit form input handler
  function dataedit(e) {
    const { name, value } = e.target;
    setEdit({ ...edit, [name]: value });
  }

  // Final submit to update data
  function finalsubmit(e) {
    e.preventDefault();
    axios
      .put(`https://cms.maitretech.com/chintu/items/practice17/${edit.id}`, edit)
      .then(() => alert("Data updated successfully!"))
      .catch((err) => console.log(err));
  }

  return (
    <>
      {/* Add Data Form */}
      <form onSubmit={datasubmit}>
        name: <input type="text" name="name" onChange={datainsert} />
        age: <input type="number" name="age" onChange={datainsert} />
        city: <input type="text" name="city" onChange={datainsert} />
        phone: <input type="number" name="phone" onChange={datainsert} />
        <input type="submit" value="submit" />
      </form>

      {/* Display Data Table */}
      <table className="border-2 borderCollapse-collapse mt-20">
        <thead>
          <tr>
            <th className="p-10 border-1">ID</th>
            <th className="p-10 border-1">NAME</th>
            <th className="p-10 border-1">AGE</th>
            <th className="p-10 border-1">CITY</th>
            <th className="p-10 border-1">PHONE</th>
            <th className="p-10 border-1">DELETE</th>
            <th className="p-10 border-1">EDIT</th>
          </tr>
        </thead>
        <tbody>
          {shw.map((e) => (
            <tr key={e.id}>
              <td className="p-10 border-1">{e.id}</td>
              <td className="p-10 border-1">{e.name}</td>
              <td className="p-10 border-1">{e.age}</td>
              <td className="p-10 border-1">{e.city}</td>
              <td className="p-10 border-1">{e.phone}</td>
              <td className="p-10 border-1">
                <button onClick={() => del(e.id)}>DELETE</button>
              </td>
              <td className="p-10 border-1">
                <button onClick={() => setEdit(e)}>EDIT</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Data Form */}
      <form onSubmit={finalsubmit}>
        name: <input type="text" name="name" value={edit.name} onChange={dataedit} />
        age: <input type="number" name="age" value={edit.age} onChange={dataedit} />
        city: <input type="text" name="city" value={edit.city} onChange={dataedit} />
        phone: <input type="number" name="phone" value={edit.phone} onChange={dataedit} />
        <input type="submit" value="submit" />
      </form>
    </>
  );
}

export default Home;
