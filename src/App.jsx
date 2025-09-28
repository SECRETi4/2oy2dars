import { useTranslation } from "react-i18next";
import "./App.css";
import i18n from "./i18n";


function App() {
  const {t, i18n}=useTranslation()
  return (
    <div className="body">
      <div className="container">
        <header>
          <div className="logo">
            <img src="./a.png" alt="" />
          </div>
          <div className="btndiv">
            <select className="til"onChange={(e) => i18n.changeLanguage(e.target.value)} value={i18n.language}>
              <option value="en">English</option>
              <option value="ru">Русский</option>
              <option value="uz">O'zbekcha</option>  
              <option value="tr">Turkiye</option>  
              <option value="ko">한국인</option>  
              <option value="es">Español</option>  
            </select>
            <p className="btn2">{t("a1")}</p>
            <button className="btn">Login</button>
          </div>
        </header>
      </div>
      <main>
        <section className="hero">
          <div className="container">
            <div className="otahero">
              <div className="hero-text">
                <h1 className="are">{t("a2")}</h1>
                <p className="with">
                  {t("a3")}
                </p>
                <div className="search-box">
                  <div className="options">
                    <button className="btn3">{t("a4")}</button>
                    <button className="btn4">{t("a5")}</button>
                  </div>
                  <input
                    type="text"
                    placeholder={t("a6")}
                    className="input"
                  />
                  <button className="btn5">{t("a7")}</button>
                </div>
              </div>
              <div className="hero-img">
                <img src="./b.png" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="hero2">
          <div className="cardota">
            <div className="card">
              <img src="./e.png" alt="" className="imga" />
              <p className="gre">Greys Vage</p>
              <button className="btn6">{t("a8")}</button>
            </div>
            <div className="card">
              <img src="./e.png" alt="" className="imga" />
              <p className="gre">Greys Vage</p>
              <button className="btn6">{t("a8")}</button>
            </div><div className="card">
              <img src="./e.png" alt="" className="imga" />
              <p className="gre">Greys Vage</p>
              <button className="btn6">{t("a8")}</button>
            </div><div className="card">
              <img src="./e.png" alt="" className="imga" />
              <p className="gre">Greys Vage</p>
              <button className="btn6">{t("a8")}</button>
            </div>
          </div>
        </section>
        <section className="hero3">
          <h1 className="how">{t("a9")}</h1>
          <div className="cardota2">
            <div className="card2">
              <img src="./f.png" alt="" />
              <h4 className="sel">{t("a10")}</h4>
              <p className="chos">{t("b1")}</p>
            </div>
            
            <div className="card2">
              <img src="./f.png" alt="" />
              <h4 className="sel">{t("a10")}</h4>
              <p className="chos">{t("b1")}</p>
            </div>
            
            <div className="card2">
              <img src="./f.png" alt="" />
              <h4 className="sel">{t("a10")}</h4>
              <p className="chos">{t("b1")}</p>
            </div>
            
            <div className="card2">
              <img src="./f.png" alt="" />
              <h4 className="sel">{t("a10")}</h4>
              <p className="chos">{t("b1")}</p>
            </div>
            
          </div>
        </section>
        <section className="hero4">

          <h2 className="po">{t("b2")}</h2>
          <div className="cardota3">
            <div className="card3">
              <img src="./g.png" alt="" className="gpng" />
              <h4 className="che">Cheese Burger</h4>
              <p className="bu">Burger Arena</p>
              <p className="price">$3.88</p>
              <button className="btn7">{t("b3")}</button>
            </div>
           
            <div className="card3">
              <img src="./g.png" alt="" className="gpng" />
              <h4 className="che">Cheese Burger</h4>
              <p className="bu">Burger Arena</p>
              <p className="price">$3.88</p>
              <button className="btn7">{t("b3")}</button>
            </div>
           
            <div className="card3">
              <img src="./g.png" alt="" className="gpng" />
              <h4 className="che">Cheese Burger</h4>
              <p className="bu">Burger Arena</p>
              <p className="price">$3.88</p>
              <button className="btn7">{t("b3")}</button>
            </div>
           
            <div className="card3">
              <img src="./g.png" alt="" className="gpng" />
              <h4 className="che">Cheese Burger</h4>
              <p className="bu">Burger Arena</p>
              <p className="price">$3.88</p>
              <button className="btn7">{t("b3")}</button>
            </div>
           
            <div className="card3">
              <img src="./g.png" alt="" className="gpng" />
              <h4 className="che">Cheese Burger</h4>
              <p className="bu">Burger Arena</p>
              <p className="price">$3.88</p>
              <button className="btn7">{t("b3")}</button>
            </div>
           
          </div>
        </section>
        <section className="hero5">
          <div className="cotainer">
            <h1 className="se">{t("b4")}</h1>
            <div className="cardota4">
              <div className="card4">
                <img src="./j.png" alt="" />
                <p className="pi">Pizza</p>
              </div>
              <div className="card4">
                <img src="./j.png" alt="" />
                <p className="pi">Pizza</p>
              </div>
              <div className="card4">
                <img src="./j.png" alt="" />
                <p className="pi">Pizza</p>
              </div>
              <div className="card4">
                <img src="./j.png" alt="" />
                <p className="pi">Pizza</p>
              </div>
              <div className="card4">
                <img src="./j.png" alt="" />
                <p className="pi">Pizza</p>
              </div>
              <div className="card4">
                <img src="./j.png" alt="" />
                <p className="pi">Pizza</p>
              </div>
            </div>
          </div>
        </section>
        <section className="hero6">
          <img src="./aa.png" alt="" className="aa" />
        </section>
        <section className="hero7">
          <div className="ota7">
          <div className="hero7text">
            <h1 className="bes">
              Best deals <span className="cri">{t("b5")}</span>
            </h1>
            <p className="en">
              {t("b6")}
            </p>
            <button className="btn8">{t("b7")}</button>
          </div>
            <div className="img">
              <img src="./bb.png" alt=""  className="bb"/>
            </div>
          </div>
          <div className="ota8">
            <div className="img">
              <img src="./bb.png" alt=""  className="b"/>
            </div>
            <div className="hero7text">
            <h1 className="bes">
              Best deals <span className="cri">{t("b5")}</span>
            </h1>
            <p className="en">
              {t("b6")}
            </p>
            <button className="btn8">{t("b7")}</button>
          </div>
          </div>

        </section>
      </main>
      <footer>
        <div className="footerota">

        <div className="menuota">
          <nav>
            <ul>
              <p className="co">{t("b8")}</p>
              <li><a href="#">{t("b9")}</a></li>
              <li><a href="#">{t("b10")}</a></li>
              <li><a href="#">{t("d1")}</a></li>
              <li><a href="#">{t("d2")}</a></li>
            </ul>
          </nav>
          <nav>
            <ul>
              <p className="co">{t("b8")}</p>
              <li><a href="#">{t("b9")}</a></li>
              <li><a href="#">{t("b10")}</a></li>
              <li><a href="#">{t("d1")}</a></li>
              <li><a href="#">{t("d2")}</a></li>
            </ul>
          </nav><nav>
            <ul>
              <p className="co">{t("b8")}</p>
              <li><a href="#">{t("b9")}</a></li>
              <li><a href="#">{t("b10")}</a></li>
              <li><a href="#">{t("d1")}</a></li>
              <li><a href="#">{t("d2")}</a></li>
            </ul>
          </nav>
        <div className="rightfooter">
          <p className="fol">{t("d3")}</p>
          <img src="./cc.png" alt="" />
          <p className="re">{t("d4")}</p>
        <button className="btn9">{t("d5")}</button>
        <button className="btn10">{t("d6")}</button>
        </div>
        </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
