
import React,{useEffect,useState} from "react";

export default function Productos(){

 const [productos,setProductos]=useState([]);
 const [nombre,setNombre]=useState("");
 const [precio,setPrecio]=useState("");
 const [categoria,setCategoria]=useState("");

 const cargarProductos = async ()=>{
   const res = await fetch("http://localhost:3000/api/productos");
   const data = await res.json();
   setProductos(data);
 }

 useEffect(()=>{
  cargarProductos();
 },[])

 const crearProducto = async (e)=>{
  e.preventDefault();

  await fetch("http://localhost:3000/api/productos",{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body:JSON.stringify({
      nombre,
      precio:Number(precio),
      categoria
    })
  })

  setNombre("");
  setPrecio("");
  setCategoria("");
  cargarProductos();
 }

 return(
  <div>
   <h2>Productos</h2>

   <form onSubmit={crearProducto}>
     <input placeholder="nombre" value={nombre} onChange={e=>setNombre(e.target.value)}/>
     <input placeholder="precio" value={precio} onChange={e=>setPrecio(e.target.value)}/>
     <input placeholder="categoria" value={categoria} onChange={e=>setCategoria(e.target.value)}/>
     <button>Guardar</button>
   </form>

   <ul>
    {productos.map(p=>(
      <li key={p._id}>
        {p.nombre} - ${p.precio} - {p.categoria}
      </li>
    ))}
   </ul>
  </div>
 )
}
