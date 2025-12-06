import { useState } from "react";
import styles from "./project1.module.css";
import Project1comp2 from "./project1comp2";

function Project1navbar() {
  let [click, setclick] = useState(true);
  function showmenus() {
    setclick(!click);
  }
  return (
    <div>
      <div className={styles.navdiv}>
        <div>
          <img
            className={styles.imagesize}
            src="https://img.freepik.com/premium-vector/design-vector-shoes-white-background_472355-877.jpg?semt=ais_hybrid&w=740&q=80"
            alt="shoeimage"
          />
        </div>
        <div onClick={showmenus} className={styles.menuicon}>
          Menu
        </div>
        <div className={click ? styles.menudiv : styles.clickdiv}>
          <div>Home</div>
          <div>Location</div>
          <div>About</div>
          <div>Contact</div>
        </div>
        <div className={styles.lgbutton}>
          <button>Login</button>
        </div>
      </div>
      <Project1comp2 />
    </div>
  );
}
export default Project1navbar;
