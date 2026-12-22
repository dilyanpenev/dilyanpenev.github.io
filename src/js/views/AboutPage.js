import { useLanguage } from "../LanguageContext";
import { Link } from "react-router-dom";
import FlipButton from "../components/FlipButton";

function AboutPage(props) {
    const { t } = useLanguage();

    return (
        <div className="about-page">
            <section className="intro">
                <div>
                    <h2>{t('I build web and mobile apps, from first idea to release.', 'Създавам уеб и мобилни приложения – от идеята до публикуването.')}</h2>
                    <p>{t('Full-stack developer based in Bulgaria and Computer Science graduate from the University of Manchester.', 'Full-stack разработчик от България, завършил компютърни науки в Университета в Манчестър.')}</p>
                    <FlipButton title={t('Get in touch', 'Свържете се с мен')} link="mailto:dilyandpenev@gmail.com" />
                </div>
                <img src="/images/about/pa4ki.jpeg" alt="Dilyan Penev" />
            </section>
            <section className="areas">
                <Link to="/coding"><h3>{t('Coding', 'Програмиране')}</h3><p>{t('Mobile and web apps, games and tools.', 'Мобилни и уеб приложения, игри и инструменти.')}</p></Link>
                {/* <Link to="/renders"><h3>{t('Renders', 'Рендери')}</h3><p>{t('Furniture and objects modelled in Blender.', 'Мебели и предмети, моделирани в Blender.')}</p></Link>
                <a href="https://public.tableau.com/app/profile/dilyan.penev" target="_blank" rel="noreferrer"><h3>{t('Data visualisation', 'Визуализация на данни')}</h3><p>{t('Dashboards on Tableau Public.', 'Табла в Tableau Public.')}</p></a> */}
            </section>
        </div>
    );
}

export default AboutPage;