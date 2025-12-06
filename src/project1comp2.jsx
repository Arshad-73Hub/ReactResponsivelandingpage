import styles from "./project1.module.css";
function Project1comp2() {
  return (
    <div>
      <div className={styles.container2}>
        <div>
          <div className={styles.heading2}>
            <h1>THE QUALITY OF PRODUCT IS BEST. TRY IT OUT!</h1>
          </div>
          <div className={styles.para1}>
            <p>
              The quality is best.There are lots of variety of shoes available
              so check it out yourself and we have variety of collection of
              sports shoes.
            </p>
          </div>
          <div className={styles.divbtn}>
            <button className={styles.shopbtn}>Shop Now</button>
            <button className={styles.categbtn}>Category</button>
          </div>
        </div>
        <div>
          <img
            className={styles.image2}
            src="https://w7.pngwing.com/pngs/323/773/png-transparent-sneakers-basketball-shoe-sportswear-nike-shoe-outdoor-shoe-running-sneakers-thumbnail.png"
            alt=""
          />
        </div>
      </div>
      <div className={styles.sites}>
        <div className={styles.paradiv1}>
          <p className={styles.para2}>Also Available on </p>
        </div>
        <div className={styles.logodiv}>
          <img
            className={styles.amazimg}
            src="https://pngimg.com/uploads/amazon/amazon_PNG5.png"
            alt="amazon"
          />
          <img
            className={styles.flipimg}
            src="https://www.freepnglogos.com/uploads/flipkart-logo-png/flipkart-logo-transparent-png-download-0.png"
            alt="flipkart"
          />
        </div>
      </div>
    </div>
  );
}
export default Project1comp2;
