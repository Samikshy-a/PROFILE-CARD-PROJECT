import classes from "./Footer.module.css";
function Footer(){
    const date=new Date();
    const currentYear=date.getFullYear();
    // const copyrightYear=copyrightYear;
    return <footer classname={classes.footer}>Copyright {copyrightYear}</footer>;
}

export default Footer;

