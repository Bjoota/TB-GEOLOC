import React, { createContext, useContext, useState } from "react";

const UsuariosContext = createContext();

export function UsuariosProvider({ children }) {
  const [usuarios, setUsuarios] = useState([]);

  function adicionarUsuario(usuario) {
    setUsuarios((prev) => [...prev, { ...usuario, id: Date.now() }]);
  }

  return (
    <UsuariosContext.Provider value={{ usuarios, adicionarUsuario }}>
      {children}
    </UsuariosContext.Provider>
  );
}

export function useUsuarios() {
  return useContext(UsuariosContext);
}