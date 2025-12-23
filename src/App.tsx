import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Layout from "./Layout.tsx";
import { ThemeProvider } from "./context/theme-provider.tsx";
import Weatherdashboard from "./pages/Weatherdashboard.tsx";
import Citypages from "./pages/Citypages.tsx";

const App = () => {
  return (
    <BrowserRouter>
    <ThemeProvider defaultTheme="dark">
      <Layout>
        <Routes>
          <Route path="/" element ={<Weatherdashboard></Weatherdashboard>}/>
          <Route path="/" element ={<Citypages></Citypages>}/>

        </Routes>
      </Layout>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
