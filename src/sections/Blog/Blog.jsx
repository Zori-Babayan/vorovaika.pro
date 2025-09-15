import './Blog.scss';
import Section from "@/layouts/Section";
import {blogItems} from "./blogItems";
import {Image} from "minista";
import BlogCard from "@/components/BlogCard";
import Button from "@/components/Button";

const Blog = () => {

    return (
        <Section
            className="blog"
            title="Блог"
            titleId="blog-title"
            description="Нескучно о важном и полезном  в сфере применения манипуляторов и аренды"
            actions={(
                <Image src="/icon-light.svg" width={56}/>
            )}
        >
            <ul className="blog-card--list">
                {blogItems.map((blogItems, index) => (
                    <li className="blog-card--item">
                        <BlogCard
                            {...blogItems}
                            key={index}
                        />
                    </li>
                ))}
            </ul>
            <div className="blog-card__all">
                <Button mode='light' className='blog-card__all-link' href="#" iconName='arrow-right' iconPosition='after'
                        hasFill label="Смотреть все"/>
            </div>

        </Section>
    )
}

export default Blog;
