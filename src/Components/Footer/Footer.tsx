

function Footer() {
    const brand = {
        title: "Digital Agency",
        description: "Building digital products, brands & experience",
    };

    const sections = [
        {
            title: "Resources",
            items: ["Guides", "Blog", "Customer Stories", "Glossary"],
        },
        {
            title: "Company",
            items: ["About Us", "Careers", "Partners", "Contact Us"],
        },
        {
            title: "Social Media",
            items: ["LinkedIn", "Facebook", "Instagram", "Twitter"],
        },
    ];

    const copyright = "© Matheus. Todos os direitos reservados";

    return (
        <footer className="logos space pt-5 d-flex justify-content-center align-items-center">
            <div className="container">
                <div className="row align-items-start">
                    <div className="col-12 col-lg-3 col-md-6 ps-5 d-flex flex-column justify-content-center align-items-center justify-content-lg-start align-items-lg-start">
                        <h4 className="mb-4">{brand.title}</h4>
                        <p className="s text-center text-lg-start"> {brand.description}</p>
                    </div>
                    {sections.map((section, index) => (
                        <div key={index} className="col-12 col-lg-3 col-md-6 ps-5 d-flex flex-column justify-content-center justify-content-lg-start align-items-center">
                            <h4 className="mb-4">{section.title}</h4>
                            <ul className="list-unstyled text-center text-lg-start">
                                {section.items.map((item, i) => (
                                    <li className="mb-3" key={i}> {item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <p className="mt-5 pt-4 text-center">{copyright}</p>
            </div>
        </footer>)
}

export default Footer
