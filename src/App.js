import React, { Fragment } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./page/Home";
import TIK from "./page/TIK";
import EB from "./page/EB";
import KS from "./page/KS";
import PK from "./page/PK";
import Berita from "./page/Berita";
import Profil from "./page/Profil"
import About from "./page/About us";
import Beritaitem from "./page/Beritaitem";


class App extends React.Component {
  render() {
    return (
      <Fragment>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="TIK" element={<TIK />} />
            <Route path="EB" element={<EB/>} />
            <Route path="KS" element={<KS/>} />
            <Route path="PK" element={<PK/>} />
            <Route path="Profil" element={<Profil/>} />
            <Route path="Berita" element={<Berita/>} />
            <Route path="About" element={<About/>} />
            <Route path="Beritaitem" element={<Beritaitem/>} />
          </Route>
        </Routes>
      </Fragment>
    );
  }
}

export default App;
