import React from "react";
import { Alert } from "react-bootstrap";

// React 19 ne gère plus defaultProps sur les composants fonction :
// la valeur par défaut est donnée directement dans les paramètres.
const Message = ({ variant = "info", children }) => {
  return <Alert variant={variant}>{children}</Alert>;
};

export default Message;
