import { useState, useEffect } from "react";
import "./App.css";

function App() {

  // -------------------------
  // ESTADOS USUARIOS
  // -------------------------

  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [rol, setRol] = useState("");
  const [idUsuario, setIdUsuario] = useState(null);


  // -------------------------
  // ESTADOS PRODUCTOS
  // -------------------------

  const [productos, setProductos] = useState([]);
  const [nombreProducto, setNombreProducto] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [idProducto, setIdProducto] = useState(null);


  // -------------------------
  // CARGAR DATOS
  // -------------------------

  useEffect(() => {
    obtenerUsuarios();
    obtenerProductos();
  }, []);


  // -------------------------
  // USUARIOS
  // -------------------------

  const obtenerUsuarios = async () => {

    const res = await fetch("http://localhost:3000/api/usuarios");
    const data = await res.json();

    setUsuarios(data);
  };


  const guardarUsuario = async () => {

    if (idUsuario) {

      await fetch(`http://localhost:3000/api/usuarios/${idUsuario}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, rol })
      });

    } else {

      await fetch("http://localhost:3000/api/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, rol })
      });

    }

    limpiarUsuario();
    obtenerUsuarios();
  };


  const editarUsuario = (u) => {

    setNombre(u.nombre);
    setEmail(u.email);
    setRol(u.rol);
    setIdUsuario(u._id);
  };


  const eliminarUsuario = async (id) => {

    await fetch(`http://localhost:3000/api/usuarios/${id}`, {
      method: "DELETE"
    });

    obtenerUsuarios();
  };


  const limpiarUsuario = () => {

    setNombre("");
    setEmail("");
    setRol("");
    setIdUsuario(null);
  };



  // -------------------------
  // PRODUCTOS
  // -------------------------

  const obtenerProductos = async () => {

    const res = await fetch("http://localhost:3000/api/productos");
    const data = await res.json();

    setProductos(data);
  };


  const guardarProducto = async () => {

    if (idProducto) {

      await fetch(`http://localhost:3000/api/productos/${idProducto}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreProducto,
          precio,
          categoria
        })
      });

    } else {

      await fetch("http://localhost:3000/api/productos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreProducto,
          precio,
          categoria
        })
      });

    }

    limpiarProducto();
    obtenerProductos();
  };


  const editarProducto = (p) => {

    setNombreProducto(p.nombre);
    setPrecio(p.precio);
    setCategoria(p.categoria);
    setIdProducto(p._id);
  };


  const eliminarProducto = async (id) => {

    await fetch(`http://localhost:3000/api/productos/${id}`, {
      method: "DELETE"
    });

    obtenerProductos();
  };


  const limpiarProducto = () => {

    setNombreProducto("");
    setPrecio("");
    setCategoria("");
    setIdProducto(null);
  };


  // -------------------------
  // VISTA
  // -------------------------

  return (
    <div className="container">

      <h1>Aplicación Gestión</h1>

      <h2>Usuarios</h2>

      <input
        placeholder="nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="rol"
        value={rol}
        onChange={(e) => setRol(e.target.value)}
      />

      <button onClick={guardarUsuario}>
        Guardar
      </button>

      <ul>
        {usuarios.map((u) => (
          <li key={u._id}>
            {u.nombre} - {u.email} - {u.rol}

            <button onClick={() => editarUsuario(u)}>
              Editar
            </button>

            <button onClick={() => eliminarUsuario(u._id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>


      <hr />


      <h2>Productos</h2>

      <input
        placeholder="nombre"
        value={nombreProducto}
        onChange={(e) => setNombreProducto(e.target.value)}
      />

      <input
        placeholder="precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <input
        placeholder="categoria"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      />

      <button onClick={guardarProducto}>
        Guardar
      </button>

      <ul>
        {productos.map((p) => (
          <li key={p._id}>
            {p.nombre} - ${p.precio} - {p.categoria}

            <button onClick={() => editarProducto(p)}>
              Editar
            </button>

            <button onClick={() => eliminarProducto(p._id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;