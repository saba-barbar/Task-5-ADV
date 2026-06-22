import icon1 from "../../assets/Icons/icon1.svg"
import icon2 from "../../assets/Icons/icon2.svg"
import icon3 from "../../assets/Icons/icon3.svg"
import icon4 from "../../assets/Icons/icon4.svg"

interface CompaniesProps {
    desc: string,
}
const image = [icon1, icon2, icon3, icon4]


function Companies({ desc }: CompaniesProps) {
    return (
        <div className="space">
            <p className="colo text-center">{desc}</p>
            <div className="companies-card">
                <div className="card-body d-flex justify-content-around logos">
                    {image.map((img, index) => (
                        <img className="vector" key={index} src={img} alt="Companies" />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Companies
