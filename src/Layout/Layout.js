import React from "react";
import { Outlet } from "react-router-dom";
import "./layout.css";
import { Navbar, Nav, NavDropdown } from "react-bootstrap";
import { FaFacebookSquare,FaInstagram,FaPhoneAlt } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";

class Layout extends React.Component {
  render() {
    return (
      <main >
        <div className="text-center t ">
            <img src="img/ustb1.png" alt="ustb" style={{width : "180px"}}/>
        </div>
        <div className="fw-bold  r">
          <Navbar   expand="lg">
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="mr-auto">
                <Nav.Link href="/" className="ar1">Home</Nav.Link>
                <Nav.Link href="/Profil" className="ar1">Profil</Nav.Link>
                <NavDropdown title="Fakultas"className="ar1">
                  <NavDropdown.Item href="/TIK">
                    FAKULTAS TEKNOLOGI DAN ILMU KOMPUTER
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="/EB">
                    FAKULTAS EKONOMI DAN BISNIS
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="/KS">
                    FAKULTAS KESEHATAN
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="/PK">
                    FAKULTAS PERTANIAN DAN KEHUTANAN
                  </NavDropdown.Item>
                </NavDropdown>
                <Nav.Link href="/Berita" className="ar1">Berita</Nav.Link>
                <Nav.Link href="/About" className="ar1">About us</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Navbar>
        </div>
        
        <Outlet />
        <div className=" f1 ">
          <div className="f2 row">
            <img src="img/f1.png" alt="f1" className="col-2 ps-5"/>
            <div className="col-3 pt-3">Mari menjadi bagian dari Universitas Satya Terra Bhinneka: Berkebhinekaan, Berkelanjutan.
              Alma mater generasi muda yang kritis, kompeten, berdaya saing, serta berkesadaran ekologis dan multikultural.<br/>
            </div>
            <div className="col-3 pt-3">
              <h3>Kontak</h3>
              Jl. Sunggal Gg. Bakul, Sunggal, Kec. Medan Sunggal, Kota Medan, Sumatera Utara 20128
              <br/>Telp : (061) 8457702
              <br/>Email : office@satyaterrabhinneka.ac.id
            </div>
          </div>
        </div>
        <footer className="footer  py-3">
          <div className="container d-flex justify-content-between align-items-center">
            <p className="mb-0">
              Copyright &copy; Universitas Satya Terra Bhinneka 2024
            </p>
            <b>
              Hubungi kami <FaFacebookSquare /> <FaInstagram /> <TfiEmail /> <FaPhoneAlt />
            </b>
          </div>
        </footer>
      </main>
    );
  }
}
export default Layout;
