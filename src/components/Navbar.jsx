import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { getTotalItems } = useContext(CartContext);

  return (
    <nav className="navbar navbar-expand bg-dark navbar-dark px-3">
      <Link to="/" className="navbar-brand">Sahumos Bastian</Link>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <NavLink to="/category/sahumerios" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Sahumerios</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/category/difusores" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Difusores</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/category/esencias" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Esencias</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/category/ofertas" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Ofertas</NavLink>
          </li>
           <li className="nav-item">
            <NavLink to="/category/portasahumerios" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Portasahumerios</NavLink>
          </li>
         <li className="nav-item">
            <NavLink to="/category/hornillos" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Hornillos</NavLink>
          </li>
           <li className="nav-item">
            <NavLink to="/category/accesorios" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Accesorios</NavLink>
          </li>
</ul>
        <ul className="navbar-nav">
          <li className="nav-item">
            {/* Elimino NavLink exterior */}
            <CartWidget count={getTotalItems()} />
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
