import React, { Component } from 'react';
import './App.css';

const API = 'http://127.0.0.1:8010/api/producto/';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = { productos: [], recuperado: false, error: '' };
  }

  componentDidMount() {
    this.cargarProductos();
  }

  componentWillUnmount() {
    this.peticion?.abort();
  }

  cargarProductos = async () => {
    this.peticion = new AbortController();
    this.setState({ recuperado: false, error: '' });
    try {
      const respuesta = await fetch(API, { signal: this.peticion.signal });
      if (!respuesta.ok) throw new Error('HTTP ' + respuesta.status);
      const datos = await respuesta.json();
      if (!Array.isArray(datos)) throw new Error('Formato inesperado');
      this.setState({ productos: datos, recuperado: true });
    } catch (error) {
      if (error.name !== 'AbortError') {
        this.setState({ error: 'No se pudo cargar el catálogo. Comprueba que Django esté iniciado.' });
      }
    }
  };

  mostrarTabla() {
    return (
      <table>
        <thead><tr><th>Código</th><th>Descripción</th><th>Precio</th></tr></thead>
        <tbody>
          {this.state.productos.map(({ codigo, descripcion, precio }) => (
            <tr key={codigo}><td>{codigo}</td><td>{descripcion}</td><td>S/ {precio.toFixed(2)}</td></tr>
          ))}
        </tbody>
      </table>
    );
  }

  render() {
    const { recuperado, error } = this.state;
    return (
      <main>
        <span className="origen">Django · React</span>
        <h1>Catálogo del servicio web</h1>
        <p>Consulta de productos desde la API local.</p>
        {error
          ? <div className="aviso" role="alert">{error} <button onClick={this.cargarProductos}>Reintentar</button></div>
          : recuperado
            ? this.mostrarTabla()
            : <p className="aviso" role="status">Recuperando datos…</p>}
      </main>
    );
  }
}
