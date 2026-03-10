
import React, {useEffect, useState} from "react";

export default function Usuarios(){

 const [usuarios,setUsuarios]=useState([]);
 const [nombre,setNombre]=useState("");
 const [email,setEmail]=useState("");
 const [rol,setRol]=useState("");

 const cargarUsuarios = async () => {
   const res = await fetch("http://localhost:3000/api/usuarios");
   const data = await res.json();
   setUsuarios(data);
 };

 useEffect(()=>{
   cargarUsuarios();
 },[]);

 const crearUsuario = async (e) =>{
   e.preventDefault();

   await fetch("http://localhost:3000/api/usuarios",{
     method:"POST",
     headers:{ "Content-Type":"application/json"},
     body:JSON.stringify({nombre,email,rol})
   });

   setNombre("");
   setEmail("");
   setRol("");
   cargarUsuarios();
 }

 return(
  <div>
   <h2>Usuarios</h2>

   <form onSubmit={crearUsuario}>
     <input placeholder="nombre" value={nombre} onChange={e=>setNombre(e.target.value)}/>
     <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)}/>
     <input placeholder="rol" value={rol} onChange={e=>setRol(e.target.value)}/>
     <button>Guardar</button>
   </form>

   <ul>
    {usuarios.map(u=>(
      <li key={u._id}>
        {u.nombre} - {u.email} - {u.rol}
      </li>
    ))}
   </ul>
  </div>
 )
}
