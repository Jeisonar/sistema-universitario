import logo from '../../assets/logo.svg';

export function Marca() {
  return (
    <span className="marca">
      <img className="marca-icono" src={logo} alt="" />
      <span>
        campus<small>GESTIÓN UNIVERSITARIA</small>
      </span>
    </span>
  );
}
