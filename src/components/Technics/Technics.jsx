import './Technics.scss';
import Section from "@/layouts/Section";
import CategoryCard from "@/components/CategoryCard";
import {categoryItems} from "./categoryItems";
import CategoryCardForm from "@/components/CategoryCardForm";

const Technics = () => {
    return (
        <Section
            className="technics technics-page"
            title="Наш парк спецтехники"
            titleId="categories-title"
            description=" "
            subtitle="В нашем распоряжении — собственный парк специальной техники, включающий 5 современных машин типа манипулятор, готовых к выезду в любую точку Москвы и области. Мы работаем без посредников, что позволяет предлагать выгодные условия аренды и оперативно решать логистические задачи клиентов. Спецтехника проходит регулярное техобслуживание и полностью готова к эксплуатации даже на сложных строительных площадках."
            isActionsHiddenOnMobile
        >
            <ul className="technics-page technics-list">
                {categoryItems.map((categoryItem, index) => (
                    <li className="technics-item" key={index}>
                        <CategoryCard
                            {...categoryItem}
                            key={index}
                        />
                    </li>
                ))}
                <li className="technics-item technics-item-form">
                    <CategoryCardForm/>
                </li>
            </ul>
        </Section>
    )
}

export default Technics;
