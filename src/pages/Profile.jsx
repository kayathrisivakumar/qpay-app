import ServiceCard from "../components/ServiceCard";
import ServiceAction from "../components/ServiceAction";
import "../assets/css/profile.css";
import {
  FaUniversity,
  FaBriefcase,
  FaIdCard,
  FaShoppingCart,
} from "react-icons/fa";
import { BsQrCode, BsPersonGear } from "react-icons/bs";
import { IoSettingsOutline } from "react-icons/io5";
import { MdTranslate } from "react-icons/md";
import Banner from "../components/Banner";
import payment_card from "../assets/img/payment_card.png";

const bannerData = {
  title: "Pay ₹1/month*",
  titleSpan: "for the QPay POS Device",
  subtitle: "One device for accepting all modes of payments",
  buttonText: "Download App Now!",
  image: payment_card,
  imageAlt: "QPay POS Device",
};

function Profile() {
  const serviceCards = [
    {
      icon: <FaUniversity size={24} />,
      title: "XXXX 9820",
      description: "ICICI Bank | Chennai Egmore Branch",
    },
    {
      icon: <FaBriefcase size={24} />,
      title: "Business Profile",
      description: "View and edit your business details",
    },
    {
      icon: <FaIdCard size={24} />,
      title: "KYC Verification",
      description: "Unlock exclusive benefits with KYC",
    },
    {
      icon: <FaShoppingCart size={24} />,
      title: "Order QR",
      description: "Get paid, manage & order QRs",
    },
  ];

  const businessServices = {
    manage: {
      title: "MANAGE BUSINESS",
      items: [
        {
          icon: <BsQrCode size={24} />,
          title: "Smart Speaker",
        },
        {
          icon: <BsPersonGear size={24} />,
          title: "POS Machine",
        },
      ],
    },
    payment: {
      title: "PAYMENT SERVICES",
      items: [
        {
          icon: <IoSettingsOutline size={24} />,
          title: "Payment Settings",
        },
        {
          icon: <BsPersonGear size={24} />,
          title: "POS Machine",
        },
        {
          icon: <MdTranslate size={24} />,
          title: "Change Language",
        },
      ],
    },
  };

  return (
    <div className="qp_dashboard_page">
      <div className="qp_dashboard_container">
        <Banner {...bannerData} />
      </div>

      <div className="qp_services_container">
        {serviceCards.map((card, index) => (
          <ServiceCard key={index} {...card} />
        ))}
      </div>

      <div className="qp_actions_container">
        {Object.values(businessServices).map((section, index) => (
          <div
            key={index}
            className="qp_actions_section qp_border_gray qp_border_radius_16"
          >
            <h2 className="qp_actions_title qp_text_sm qp_text_gray">
              {section.title}
            </h2>
            <div className="qp_actions_grid">
              {section.items.map((item, idx) => (
                <ServiceAction key={idx} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;
