import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Arrow from "../../assets/Icons/Arrow.svg";

interface SectionsProps {
    title: string;
    desc: string;
    image: string;
    alt: string;
    btn: string;
    showButton?: boolean;
    reverse?: boolean;
    variant?: "default" | "special";
}

function Sections({ title, desc, image, alt, btn, showButton, reverse, variant = "default", }: SectionsProps) {
    const isSpecial = variant === "special";

    return (
        <div
            className={`hero d-flex align-items-center space margins ${isSpecial ? "logos rounded-5 p-4 med" : "" }`}>
            <Container fluid>
                <Row className="align-items-center ">
                    <Col xs={12}lg={6} className={`d-flex flex-column justify-content-center align-items-center ${reverse ? "order-lg-2" : "order-lg-1" } text-center text-lg-start`}>
                        <h1 className="mb-3 fw-bold">{title}</h1>
                        <p className="mb-3 w-75">{desc}</p>
                        {showButton ? (
                            <Button className="btn colorr text-light border-0"> {btn} </Button> )
                            : (
                            <img className="img-fluid mt-3 rotate-90" src={Arrow} alt="Arrow" />
                        )}
                    </Col>
                    <Col xs={12} lg={6}  className={`d-flex justify-content-center align-items-center ${reverse ? "order-lg-1" : "order-lg-2" } ${isSpecial ? "d-none d-lg-block" : ""}`}>
                        <img alt={alt} src={image} className="img-fluid" />
                    </Col>

                </Row>
            </Container>
        </div>
    );
}

export default Sections;















// <div class="hero d-flex align-items-center mainPadding ">
//     <div class="container-fluid space">
//         <div class="row">
//             <div data-aos="fade-up" data-aos-duration="1000"
//                 class="col-12 col-lg-6 d-flex flex-column justify-content-center align-items-center align-items-lg-start text-center text-lg-start">
//                     <h1 class="mb-3 mainColor ">Building
//                     Digital Products, Brands & Experience</h1>
//                 <p class="mb-3 w-75 mainColor">Digital Agency Is
//                     Your Online Team Mangement Tool That Easy And
//                     Prompt</p>
//                 <button class="btn colorr text-light">Contact Us</button>
//             </div>
//             <div data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000"
//                 class="col-12 col-lg-6 d-flex justify-content-center justify-content-lg-end align-items-center ">
//                 <img class="img-fluid"
//                     src="./assets/img/business-people-discussing-business-idea.svg" alt="photo">
//             </div>
//         </div>
//     </div>
// </div>
