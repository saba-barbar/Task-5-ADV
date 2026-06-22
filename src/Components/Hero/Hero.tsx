import Navsection from "../Nav/Nav"
import Sections from "../Sections/Sections"
import business from "../../assets/Imgs/business-people-discussing-business-idea.svg"
import TopShadow from "../Shadow/TopShadow"

function Hero() {
    return (
        <div>
            <TopShadow/>
            <Navsection/>
            <Sections title="Building digital products, brands & experience" desc="Digital Agency is your online team mangement tool that easy and prompt" alt="business-people" btn="Contact Us" image={business} showButton={true}/>

        </div>
    )
}

export default Hero
