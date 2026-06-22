import { useEffect, useState } from 'react';
import { Carousel, Container } from 'react-bootstrap';
import Card from '../../Components/Card/Card';
import type { CardProps } from '../Card/Card';
import './Slider.css';

export interface SliderProps {
    sectionName: string;
    title: string;
    cards: CardProps[];
}

const DESKTOP_BREAKPOINT = 992;

function Slider({ sectionName, title, cards }: SliderProps) {
    const [isDesktop, setIsDesktop] = useState(false);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const checkScreen = () => {
            setIsDesktop(window.innerWidth >= DESKTOP_BREAKPOINT);
        };

        checkScreen();
        window.addEventListener('resize', checkScreen);

        return () => window.removeEventListener('resize', checkScreen);
    }, []);

    const slidesCount = isDesktop
        ? Math.max(cards.length - 2, 1)
        : Math.max(cards.length, 1);

    const safeIndex = Math.min(index, slidesCount - 1);

    useEffect(() => {
        setIndex((prev) => Math.min(prev, slidesCount - 1));
    }, [slidesCount]);

    const step = isDesktop ? 33.333333 : 100;

    return (
        <Container
            className="section overflow-hidden text-center position-relative mt-5"
            id={sectionName}
        >
            <p className="fs-6 text-center mx-auto fw-normal text-uppercase">
                {sectionName}
            </p>

            <h2 className="testimonials-title fw-bold text-center mx-auto">
                {title}
            </h2>

            <Carousel
                activeIndex={safeIndex}
                onSelect={(selectedIndex) => {
                    if (selectedIndex !== null) {
                        setIndex(selectedIndex);
                    }
                }}
                controls={false}
                indicators
                interval={null}
                slide={false}
                className="custom-carousel"
            >
                {Array.from({ length: slidesCount }).map((_, slideIdx) => (
                    <Carousel.Item key={slideIdx}>
                        <div
                            className="slider-track"
                            style={{
                                transform: `translateX(-${slideIdx * step}%)`,
                            }}
                        >
                            {cards.map((card, idx) => (
                                <div className="card-wrapper" key={idx}>
                                    <Card
                                        img={card.img}
                                        name={card.name}
                                        desc={card.desc}
                                    />
                                </div>
                            ))}
                        </div>
                    </Carousel.Item>
                ))}
            </Carousel>
        </Container>
    );
}

export default Slider;