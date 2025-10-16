import Hero from "@/sections/Hero";
import Principle from "@/sections/Principle";
import Section from "@/layouts/Section";
import Slider from "@/components/Slider";
import {categoryItems} from "@/sections/Categories/categoryItems";
import CategoryCard from "@/components/CategoryCard";
import Grid from "@/components/Grid";
import TwoColumnsCard from "@/components/TwoColumnsCard";
import Callback from "@/components/Callback";
import Clients from "@/components/Clients";
import Button from "@/components/Button";

export const metadata = {
    title: 'Услуги и цены',
}


export default function () {

    const bgUrl = "linear-gradient(0deg, rgba(255, 104, 3, 0.09) 34.6%, rgba(255, 254, 252, 0.21) 76.78%), linear-gradient(180deg, rgba(255, 198, 140, 0.00) 3.79%, rgba(203, 119, 35, 0.17) 17.7%, rgba(107, 54, 0, 0.41) 39.42%), url(\"./src/assets/images/hero/services.png\") lightgray 50% / cover no-repeat;"
    const categoriesSliderParams = {
        slidesPerView: 2,
        slidesPerGroup: 1,
        spaceBetween: 0,
        allowTouchMove: true,
        loop: true,
        breakpoints: {
            300: {
                slidesPerView: 1.10,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: true,
            },

            580: {
                slidesPerView: 1.15,
                spaceBetween: 20,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            676: {
                slidesPerView: 1.35,
                spaceBetween: 20,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            768: {
                slidesPerView: 1.35,
                spaceBetween: 20,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            900: {
                slidesPerView: 1.75,
                spaceBetween: 20,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            1024: {
                slidesPerView: 2,
                slidesPerGroup: 1,
                spaceBetween: 20,
                allowTouchMove: false,
            },
            1200: {
                slidesPerView: 2.35,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1390: {
                slidesPerView: 2.75,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1541: {
                slidesPerView: 3,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1725: {
                slidesPerView: 3.47,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
        }
    }
    const imagesArr = [
        {
            src: "/src/assets/images/about/3.png",
            alt: "about",
            width: "450",
            height: "202",
        }
    ]
    const thStyle = {
        border: '1px solid #ddd',
        padding: '10px',
    };
    const tdStyle = {
        border: '1px solid #ddd',
        padding: '8px'
    };
    const priceItems = [
        {
            title: 'Foton стрела Tadano z300',
            bort: '4,2 м.',
            strela: '8 м.',
            weight: '2 т.',
            price: 'от 10 000 р',
            priceMKAD: '40 р / км',
        },
        {
            title: 'Foton стрела Tadano z300',
            bort: '4,2 м.',
            strela: '8 м.',
            weight: '2 т.',
            price: 'от 10 000 р',
            priceMKAD: '40 р / км',
        },
        {
            title: 'Foton стрела Tadano z300',
            bort: '4,2 м.',
            strela: '8 м.',
            weight: '2 т.',
            price: 'от 10 000 р',
            priceMKAD: '40 р / км',
        },
        {
            title: 'Foton стрела Tadano z300',
            bort: '4,2 м.',
            strela: '8 м.',
            weight: '2 т.',
            price: 'от 10 000 р',
            priceMKAD: '40 р / км',
        },
        {
            title: 'Foton стрела Tadano z300',
            bort: '4,2 м.',
            strela: '8 м.',
            weight: '2 т.',
            price: 'от 10 000 р',
            priceMKAD: '40 р / км',
        },
        {
            title: 'Foton стрела Tadano z300',
            bort: '4,2 м.',
            strela: '8 м.',
            weight: '2 т.',
            price: 'от 10 000 р',
            priceMKAD: '40 р / км',
        },
    ];
    const clientsSliderParams = {
        slidesPerView: 1,
        slidesPerGroup: 1,
        allowTouchMove: true,
        loop: true,
        breakpoints: {
            400: {
                slidesPerView: 1
            },
            600: {
                slidesPerView: 3
            },
            1022: {
                slidesPerView: 4
            },
            1080: {
                slidesPerView: 5
            },
            1400: {
                slidesPerView: 6
            }
        }
    }
    const clientsItems = [
        {
            title: 'Индиго-м',
            image: '/src/assets/images/clients/1.png',
        },
        {
            title: 'Петрович',
            image: '/src/assets/images/clients/2.png',
        },
        {
            title: 'стройка+',
            image: '/src/assets/images/clients/3.png',
        },
        {
            title: 'Мегастрой',
            image: '/src/assets/images/clients/4.png',
        },
        {
            title: 'МскСервис Строй',
            image: '/src/assets/images/clients/5.png',
        },
        {
            title: 'Постфактум',
            image: '/src/assets/images/clients/6.png',
        },
    ]
    return (
        <>
            <Hero
                title="Услуги и цены"
                subtitle="Выбор манипулятора под ваши задачи"
                className="services"
                bgUrl={bgUrl}
                button
            />

            <Section
                className="categories"
                title="Услуги манипулятора различного тоннажа"
                titleId="categories-title"
                subtitle="Компания vorovaika предлагает выгодные условия на услуги манипулятора в Москве и Московской области. Наша техника востребована как для частных, так и для коммерческих задач: от перевозки строительных материалов до перемещения крупногабаритного оборудования. Благодаря высокой грузоподъёмности и мобильности, манипулятор оптимален в условиях плотной городской застройки, где недоступна традиционная спецтехника."

                isActionsHiddenOnMobile
            >
                <Slider
                    sliderParams={categoriesSliderParams}
                    /*navigationTargetElementId={sliderNavigationId}*/
                    isBeyondTheViewportOnMobileS
                >
                    {categoryItems.map((categoryItem, index) => (
                        <CategoryCard
                            {...categoryItem}
                            key={index}
                        />
                    ))}
                </Slider>
            </Section>

            <Section
                className="principle progress-six"
                title="Наши клиенты выбирают нас за:"
                titleId="principle-title"
            >
                <Principle
                    principleItems={[
                        {
                            index: 1,
                            title: 'большой парк современной техники',
                        },
                        {
                            index: 2,
                            title: 'возможность заказать манипулятор в любое удобное время',
                        },
                        {
                            index: 3,
                            title: 'опытных водителей-операторов',
                        },
                        {
                            index: 4,
                            title: 'оформление всех необходимых документов',
                        },
                        {
                            index: 5,
                            title: 'точные расчеты стоимости и честную ценовую политику',
                        },
                        {
                            index: 6,
                            title: 'доступность услуги по всей территории Москвы и области',
                        }
                    ]}/>

            </Section>

            <Section
                className='special offers-page'
                images={imagesArr}
                subtitle='Чтобы заказать услугу перевозки или подъема груза, достаточно связаться с нашим диспетчером. Мы оперативно оформим заявку и направим технику на ваш объект. Минимальные сроки подачи, прозрачная цена, работа по договору и страхование — все это гарантирует надежность сотрудничества с нами.'
            >
            </Section>

            <Section className="services two-columns">
                <Grid columns={2}>
                    <div className="left">
                        <TwoColumnsCard
                            title='Основное преимущество аренды манипулятора — это универсальность.'
                            description='Одно транспортное средство совмещает функции грузовика и подъемного крана, позволяя не только перевозить, но и производить загрузку и разгрузку. Это особенно актуально при доставке и установке строительных бытовок, контейнеров, станков и других крупногабаритных объектов. Также манипуляторы часто используют при благоустройстве территорий, ландшафтных работах и в частном строительстве.'
                        />
                    </div>
                    <div className="right">
                        <TwoColumnsCard
                            title='Если вам необходима услуга перевозки грузов в пределах Москвы или Московской области'
                            description='Аренда манипулятора станет разумным и экономичным решением. Мы предлагаем доступный прайс, быстрый выезд на объект и точное соблюдение сроков. Независимо от сложности задачи, вы получите профессиональное обслуживание и надежную технику, соответствующую стандартам безопасности и техническому регламенту.'
                            sectionClassName='dark'
                        />
                    </div>
                </Grid>
            </Section>

            <Section
                className="services services__price"
                title="Техника и цены"
                subtitle="Сфера применения манипуляторов охватывает как бытовые, так и промышленные задачи. Мы работаем со строительными компаниями, магазинами стройматериалов, частными лицами и производственными предприятиями. Вы можете заказывать доставку и установку генераторов, вагончиков, киосков, пиломатериалов и других грузов. Для удобства клиентов на сайте представлен актуальный прайс, позволяющий заранее рассчитать стоимость работ. Также возможна аренда техники с почасовой или сменной оплатой."
            >
                <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    border: '2px solid var(--color-light)'
                }}>
                    <thead>
                    <tr style={{backgroundColor: 'var(--color-bg-yellow)'}}>
                        <th style={thStyle}>Наименование ТС</th>
                        <th style={thStyle}>Борт</th>
                        <th style={thStyle}>Стрела (длина/г.п.)</th>
                        <th style={thStyle}>Грузоподъёмность</th>
                        <th style={thStyle}>Цена смены*</th>
                        <th style={thStyle}>Цена 1 км за МКАД</th>
                    </tr>
                    </thead>
                    <tbody>
                    {priceItems.map((item, index) => (
                        <tr key={index}
                            style={{
                                backgroundColor: index % 2 === 0 ? 'var(--color-white)' : 'var(--General-Stroke-super-light)',
                                ...(index % 2 === 1 && {
                                    backgroundColor: 'var(--General-Stroke-super-light)',
                                })
                            }}>
                            <td style={tdStyle}>{item.title}</td>
                            <td style={tdStyle}>{item.bort}</td>
                            <td style={tdStyle}>{item.strela}</td>
                            <td style={tdStyle}>{item.weight}</td>
                            <td style={tdStyle}>{item.price}</td>
                            <td style={tdStyle}>{item.priceMKAD}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </Section>

            <Callback
                description="Профессиональные услуги манипулятора в Москве и  области по  доступным ценам. Подберем подходящую технику и  предложим выгодные условия."
            />

            <Clients title="Клиенты" sliderParams={clientsSliderParams} sliderItems={clientsItems}/>

            <Section
                className="services services__warranty"
                title="Как оформить заказ и какие гарантии?"
                description="Через наш сайт можно быстро оформить прокат воровайки — это удобно, выгодно и эффективно."
                subtitle="Если вам требуется воровайка в Москве или ближайшей области, мы предложим оптимальный вариант по срокам и цене. Операторы уточнят технические параметры объекта, выберут нужную технику и обеспечат ее подачу точно в срок. Мы используем технику с различной грузоподъемностью, поэтому подберем решение для любой задачи."
            >
                <div className="warranty__actions">
                    <Button
                        className='warranty__actions--callback'
                        mode='accent'
                        label='Заказать звонок'
                    />
                    <Button
                        className='warranty__actions--calc'
                        mode='dark'
                        label='Рассчитать стоимость'
                    />
                </div>
            </Section>
        </>
    )
}
