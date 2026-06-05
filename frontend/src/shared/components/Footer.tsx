import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { useTranslation } from "react-i18next";
import type { LanguageCodeType } from "../types";
import { footer_ar } from "@/locales/ar/app.constants";
import { footer_fr } from "@/locales/fr/app.constants";
import { footer_en } from "@/locales/en/app.constants";
export default function Footer() {
  const icons = [faFacebook, faXTwitter, faInstagram, faLinkedinIn];
  const { i18n } = useTranslation();

  function getFooterSectionData() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return footer_ar;
      case "fr":
        return footer_fr;
      default:
        return footer_en;
    }
  }
  return (
    <div className="w-full bg-[#2e2e2e] text-[#ddd] text-sm">
      <div className=" grid grid-cols-4 max-sm:grid-cols-2 p-10 max-sm:p-5 text-base max-sm:text-sm font-medium leading-6">
        <div className="flex flex-col pt-3">
          <h3 className="text-[#bcd8f3] text-2xl max-sm:text-xl font-medium mb-5 ">
            {getFooterSectionData().brand.name}
          </h3>
          <p className="max-w-62.5 capitalize">
            {getFooterSectionData().brand.description}
          </p>
          <div className="w-full flex items-center mt-5 gap-2">
            {icons.map((icon, index) => (
              <span
                key={index}
                className=" w-6 h-6 bg-white rounded-full flex-center duration-400 group overflow-hidden"
              >
                <a
                  href="#"
                  className="w-full h-full text-[#2a2a2a] flex-center duration-400 hover:text-white hover:bg-[#ff6700]"
                >
                  <FontAwesomeIcon icon={icon} className="max-w-3 max-h-4" />
                </a>
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col pt-3">
          <h3 className="text-[#bcd8f3] text-2xl max-sm:text-xl font-medium mb-5">
            {getFooterSectionData().contact.title}
          </h3>
          <ul className="flex flex-col">
            <li className="text-[#ddd] hover:text-[#ff6700] duration-400">
              {getFooterSectionData().contact.phone1}
            </li>
            <li className="text-[#ddd] hover:text-[#ff6700] duration-400">
              {getFooterSectionData().contact.phone2}
            </li>
            <li className="text-[#ddd] hover:text-[#ff6700] duration-400">
              <a href="mailto:haider.hajali@etudiant-fsegt.utm.tn">
                {getFooterSectionData().contact.email}
              </a>
            </li>
            <li className="text-[#ddd] hover:text-[#ff6700] duration-400">
              {getFooterSectionData().contact.address}
            </li>
          </ul>
        </div>
        <div className="flex flex-col sm:pl-13 max-sm:mt-6">
          <h3 className="text-[#bcd8f3] text-2xl max-sm:text-xl font-medium mb-5">
            {getFooterSectionData().explore.title}
          </h3>
          <ul className="flex flex-col gap-3">
            {getFooterSectionData().explore.links.map((link) => (
              <li key={link.id} className="duration-400 cursor-pointer group">
                <a
                  href={link.roote}
                  className="text-[#ddd] group-hover:text-[#ff6700] duration-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col sm:pl-13 max-sm:mt-6">
          <h3 className="text-[#bcd8f3] text-2xl max-sm:text-xl font-medium mb-5">
            {getFooterSectionData().subscribe.title}
          </h3>
          <p>{getFooterSectionData().subscribe.description}</p>
          <form className="flex flex-col">
            <input
              type="email"
              placeholder={getFooterSectionData().subscribe.placeholder}
              className="w-full h-8 px-2 mt-5 mb-2 box-border bg-input rounded-[6px] placeholder:text-gray-400 outline-0"
            />
            <input
              type="submit"
              value={getFooterSectionData().subscribe.button}
              className="w-full h-8 px-2 bg-transparent border-solid border border-[#ddd] outline-0 rounded-[6px] text-[#ddd] font-medium duration-400 hover:bg-[#ff6700] hover:text-white hover:border-[#ff6700]"
            />
          </form>
        </div>
      </div>
      <p className="p-4  flex-center bg-[#222] text-[#bbb]">
        {getFooterSectionData().copyright}
      </p>
    </div>
  );
}
