import React from "react";
import ReactDOM from "react-dom";
import singleSpaReact from "single-spa-react";
import Root from "./App";

/**
 * Cargamos los estilos globales.
 */

import 'bootstrap/dist/css/bootstrap.min.css';

/**
 * Cargamos las traducciones
 */
import "./lang/i18n";

/**
 * Inicializamos el ciclo de vida del singleSpaReact
 */
const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: Root,
  errorBoundary(err, info, props) {
    console.error(err, info, props);
    return null;
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
