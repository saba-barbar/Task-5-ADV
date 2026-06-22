import designer from "./assets/Imgs/designer-team-working-on-creative-design.svg"
import analzing from "./assets/Imgs/businessman-analyzing-data.svg"
import customer from "./assets/Imgs/customer-support.svg"
import './App.css'
import Companies from './Components/CompaniesSection/Companies'
import Hero from './Components/Hero/Hero'
import Sections from './Components/Sections/Sections'
import Footer from "./Components/Footer/Footer"
import RightShadow from "./Components/Shadow/RightShadow"
import Slider from "./Components/Slider/Slider"
import profile1 from "./assets/profile/profile1.png"
import profile2 from "./assets/profile/profile2.png"
import profile3 from "./assets/profile/profile3.png"

const CardsData = [
  { img: profile1, name: "Alex Jones", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel." },
  { img: profile2, name: "Andrew Rathore", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel." },
  { img: profile3, name: "Vera Duncan", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel." },
  { img: profile1, name: "Alex Rathore", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel." },
  { img: profile3, name: "Vera Jones", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel." },
];

function App() {

  return (
    <>
      <div className='mainPadding hid '>
        <Hero />
        <Companies desc='Trusted by 4,000+ companies' />
        <Sections title="Branding & Design system" desc="Commonly used in the graphic, print & publishing industris for previewing visual layout and mockups" alt="designer-people" btn="Contact Us" image={designer} showButton={false} reverse={true} />
        <RightShadow />

        <Sections title="Custome & Plugin Development" desc="Commonly used in the graphic, print & publishing industris for previewing visual layout and mockups" alt="analzing-people" btn="Contact Us" image={analzing} showButton={false} />
        <Slider
          sectionName="testimonials"
          title='Read What Other have to Say'
          cards={CardsData} />
        <Sections title="Be a part of the next big thing" desc="We work with Brans, Startups, to SMEs. Colaborate for more impact and growt" alt="customer-people" btn="Contact Us" image={customer} showButton={true} reverse={true} variant="special" />
      </div>
      <Footer />
    </>
  )
}

export default App
