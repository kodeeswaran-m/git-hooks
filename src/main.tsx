import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Auth0Provider } from "@auth0/auth0-react";
import { store } from "./redux/store.js";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Auth0Provider
      domain="dev-i48luausnu32bb7g.us.auth0.com"
      clientId="W8dWT3EXXPEHrP7xeYAz0mhApuiMLOFb"
      authorizationParams={{ redirect_uri: window.location.origin }}
    >

      <Provider store={store}><App/></Provider>
    </Auth0Provider>
  </StrictMode>,
);


// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.tsx";
// import { Provider } from "react-redux";
// import { store } from "./redux/store.ts";

// createRoot(document.getElementById("root")!).render(
//   <StrictMode>
//     <Provider store={store}>
//       <App />
//     </Provider>
//   </StrictMode>,
// );
