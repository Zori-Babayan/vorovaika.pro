import './TwoColumns.scss';
import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import TwoColumnsCard from "@/components/TwoColumnsCard";

const TwoColumns = () => {
    return (
        <Section className="two-columns">
            <Grid columns={2}>
                <div className="left">
                    <TwoColumnsCard
                        cardItems={[
                            {
                                title: '<span>Экономия ресурсов:</span> аренда обходится дешевле, чем поиск и приобретение оборудования.',
                            },
                            {
                                title: '<span>Гибкость выбора:</span> возможность подобрать технику, соответствующую конкретным задачам.',
                            },
                            {
                                title: '<span>Высокий уровень сервиса:</span> вся техника регулярно проходит качественное техническое обслуживание.',
                            }
                        ]}
                        title='ключевые преимущества аренды у нас:'
                        buttonMode='dark'
                        buttonLabel='Выбрать манипулятор'
                    />
                </div>
                <div className="right">
                    <TwoColumnsCard
                        buttonMode='yellow'
                        buttonLabel='Заказать звонок'
                        sectionClassName='dark'
                        cardItems={[
                            {
                                title: '<span>Оставьте заявку любым удобным способом</span> <br> WhatsApp • Telegram • +79037387000',
                            },
                            {
                                title: '<span>Менеджер уточнит у вас детали</span> и оформит всё необходимое.',
                            },
                            {
                                title: 'После оплаты заказа наш опытный водитель <br> <span>приедет по нужному адресу.</span> ',
                            }
                        ]}
                        title='как оформить заказ и какие гарантии?'
                    />
                </div>
            </Grid>
        </Section>
    )
}


export default TwoColumns;
