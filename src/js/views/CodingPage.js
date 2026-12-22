import { useLanguage } from "../LanguageContext";
import { SectionData } from "../../assets/texts/coding_sections";
import TagList from "../components/TagList"

function CodingPage(props) {
    const { t } = useLanguage();

    return (
        <div className="renders-page">
            <section className="hero-section">
                <div className="hero-wrapper">
                    <h1 className="hero-title">
                        {t('Coding Projects', 'Проекти по програмиране')}
                    </h1>
                </div>
            </section>
            {SectionData.map(section => {
                return CodingPageSection({
                    id: section.id,
                    title: t(section.title, section.title_bg || section.title),
                    description: t(section.description, section.description_bg),
                    more: t('View project', 'Към проекта'),
                    tags: section.tags,
                    image_path: section.image_paths[0],
                    website_link: section.website_link,
                })
            })}
        </div>
    );
}

function CodingPageSection(props) {
    return (
        <section key={props.id} className={`renders-page__section`}>
            <div className="section-text">
                <h2 className="section-text__title">{props.title}</h2>
                <TagList tags={props.tags} />
                <p className="section-text__description">{props.description}</p>
                <div className="section-text__more">
                    <a href={props.website_link} target="_blank" rel="noreferrer">
                        <div className="more-button">
                            {props.more}
                        </div>
                    </a>
                </div>
            </div>
            <div className="section-image"><img src={props.image_path} alt={props.title} /></div>
        </section>
    );
}

export default CodingPage;