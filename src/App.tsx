//okta

import { useAuth0 } from "@auth0/auth0-react";

function App() {
  const {
    isLoading, // Loading state, the SDK needs to reach Auth0 on load
    isAuthenticated,
    error,
    loginWithRedirect: login, // Starts the login flow
    logout: auth0Logout, // Starts the logout flow
    user, // User profile
  } = useAuth0();

  const signup = () =>
    login({ authorizationParams: { screen_hint: "signup" } });

  const logout = () =>
    auth0Logout({ logoutParams: { returnTo: window.location.origin } });

  if (isLoading) return "Loading...";

  return isAuthenticated ? (
    <>
      <p>Logged in as {user?.email}</p>

      <h1>User Profile</h1>

      <pre>{JSON.stringify(user, null, 2)}</pre>

      <button onClick={logout}>Logout</button>
    </>
  ) : (
    <>
      {error && <p>Error: {error.message}</p>}

      <button onClick={signup}>Signup</button>

      <button onClick={()=>login}>Login</button>
    </>
  );
}

export default App;




// Line chart 
// import LineChart from "./d3/LineChart";

// const lineData = [
//   { date: "Jan", value: 120 },
//   { date: "Feb", value: 180 },
//   { date: "Mar", value: 90 },
//   { date: "Apr", value: 220 },
//   { date: "May", value: 160 },
// ];

// const App = () => {
//   return (
//     <div style={{ padding: 30 }}>
//       <h2>Sales Trend</h2>
//       <LineChart data={lineData} />
//     </div>
//   );
// };

// export default App;



// Product Bar chart

// import { useEffect, useState } from "react";
// import ProductBarChart from "./d3/ProductBarChart";
// import BarChart from "./d3/BarChart";

// type Product = {
//   title: string;
//   price: number;
// };

// const App = () => {
//   const [data, setData] = useState<Product[]>([]);

//   useEffect(() => {
//     fetch("https://dummyjson.com/products?limit=6")
//       .then((res) => res.json())
//       .then((json) => {
//         setData(
//           json.products.map((p: Product) => ({
//             title: p.title,
//             price: p.price,
//           }))
//         );
//       });
//   }, []);
//   const data1 = [30, 80, 45, 60, 20, 90];

//   return (
//     <div style={{ padding: 30 }}>
//       <h2>D3 + React + TypeScript (Advanced Bar Chart)</h2>
//       <ProductBarChart data={data} />
//       <BarChart data={data1} />
//     </div>
//   );
// };

// export default App;



//d3 bar chart

// import BarChart from "./d3/BarChart";

// const App = () => {
//   const data = [30, 80, 45, 60, 20, 90];

//   return (
//     <div style={{ padding: 40 }}>
//       <h2>D3 + React + TypeScript Bar Chart</h2>
//       <BarChart data={data} />
//     </div>
//   );
// };

// export default App;



//d3 line plot

// import * as d3 from "d3";
// import React, { useState } from "react";
// import "./App.css";
// import LinePlot from "./d3/LinePlot";

// export default function App() {
//   const [data, setData] = useState(() => d3.ticks(-2, 2, 200).map(Math.sin));

//   function onMouseMove(event:React.MouseEvent<HTMLDivElement>) {
//     const [x, y] = d3.pointer(event);
//     setData(data.slice(-200).concat(Math.atan2(x, y)));
//   }

//   return (
//     <div className=".plot-container" onMouseMove={onMouseMove}>
//       <LinePlot data={data} />
//     </div>
//   );
// }



// svg

// import HoverCircle from "./svg/HoverCircle";
// import Icon from "./svg/Icon";

// const App = () => {
//   return (
//     <div>
//       {/* svg */}
//       <Icon color={"yellow"} />
//       <HoverCircle/>
//     </div>
//   );
// };

// export default App;

// redux

// import { useDispatch, useSelector } from "react-redux";
// import { fetchUsersRequest } from "./redux/users.actions";
// import { type RootState } from "./redux/store";

// const Loader = () => (
//   <div
//     role="status"
//     aria-label="Loading"
//     style={{ display: "inline-flex", alignItems: "center", padding: "8px 0" }}
//   >
//     <svg
//       width="24"
//       height="24"
//       viewBox="0 0 50 50"
//       aria-hidden="true"
//       focusable="false"
//     >
//       <circle
//         cx="25"
//         cy="25"
//         r="20"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="4"
//         strokeLinecap="round"
//         strokeDasharray="31.4 31.4"
//       >
//         <animateTransform
//           attributeName="transform"
//           type="rotate"
//           from="0 25 25"
//           to="360 25 25"
//           dur="0.9s"
//           repeatCount="indefinite"
//         />
//       </circle>
//     </svg>
//   </div>
// );

// const App = () => {
//   const dispatch = useDispatch();
//   const { users, loading, error } = useSelector(
//     (state: RootState) => state
//   );

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Redux-Saga + TypeScript Demo</h2>

//       <button onClick={() => dispatch(fetchUsersRequest())}>
//         Fetch Users
//       </button>

//       {loading && <Loader />}
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <ul>
//         {users.map((u) => (
//           <li key={u.id}>
//             {u.firstName} {u.lastName}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default App;
