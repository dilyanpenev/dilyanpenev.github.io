import { useLanguage } from "../LanguageContext";
import { Link } from "react-router-dom";
import Navigation from "./Navigation";

function Header(props) {
    const { t } = useLanguage();
    return (
        <div className="header" >
            <Link to="/">
                <div className="animation-wrapper title-wrapper">
                    <h1>{t('Dilyan Penev', 'Дилян Пенев')}</h1>
                </div>
            </Link>
            <Navigation />
        </div >
    );
}

export default Header;