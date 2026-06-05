import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  faCalendar,
  faHeart,
  faStar as faStarR,
} from "@fortawesome/free-regular-svg-icons";
import {
  faQuoteRight,
  faStar as faStarS,
  faUserGroup,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import type { LanguageCodeType } from "../types";
import {
  clientsTestimonials_ar,
  testimonialsMeta_ar,
} from "@/locales/ar/app.constants";
import {
  clientsTestimonials_fr,
  testimonialsMeta_fr,
} from "@/locales/fr/app.constants";
import {
  clientsTestimonials_en,
  testimonialsMeta_en,
} from "@/locales/en/app.constants";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function TestimonialsSection() {
  const { i18n } = useTranslation();
  const { theme } = useThemeContext();
  const clients = [
    {
      id: 1,
      name: "أحمد",
      role: "تلميذ - السنة التاسعة أساسي",
      level: "السنة التاسعة أساسي",
      avatar:
        "https://img.freepik.com/premium-photo/3d-illustration-cartoon-character-avatar-profile_1183071-136.jpg",
      rating: 4,
      review:
        "المنصة ساعدتني برشة خاصة في الرياضيات. التمارين متنوعة و الشرح واضح، ولات عندي ثقة أكثر في حل المسائل.",
      date: "منذ أسبوع",
      color: "blue",
    },
    {
      id: 2,
      name: "الأستاذ محمد",
      role: "ولي أمر",
      avatar:
        "https://img.buzzfeed.com/buzzfeed-static/static/2024-08/28/10/asset/ee1174e88da3/sub-buzz-9966-1724840774-1.jpg?downsize=700%3A%2A&output-quality=auto&output-format=auto",
      rating: 5,
      review:
        "ألاحظ تحسناً كبيراً في مستوى ابني منذ استخدام المنصة. المحتوى منظم و المتابعة مستمرة. شكراً لكم!",
      date: "منذ 3 أيام",
      color: "green",
    },
    {
      id: 3,
      name: "الأستاذة سارة",
      role: "ولي أمر",
      avatar:
        "https://thumbs.dreamstime.com/b/d-icon-avatar-woman-illustration-smiling-happy-girl-cartoon-close-up-portrait-people-standing-teenager-isolated-transparent-286427071.jpg",
      rating: 5,
      review:
        "منصة متكاملة تساعد التلميذ على التعلم و التقدم بخطى ثابتة. أنصح بها كل ولي أمر.",
      date: "منذ 5 أيام",
      color: "purple",
    },
    {
      id: 4,
      name: "الأستاذ علي",
      role: "معلم رياضيات",
      avatar:
        "https://img.freepik.com/premium-photo/meteorologist-digital-avatar-generative-ai_934475-9355.jpg?w=2000",
      rating: 4,
      review:
        "أستعمل المنصة مع تلاميذي داخل القسم، التفاعل ممتاز والتمارين متنوعة وتساعد على الفهم.",
      date: "منذ يومين",
      color: "orange",
    },
    {
      id: 5,
      name: "الأستاذة ليلى",
      role: "معلمة تعليم ابتدائي",
      avatar:
        "https://img.freepik.com/premium-photo/3d-illustration-cartoon-girl-character-avatar-profile_1183071-240.jpg?w=2000",
      rating: 5,
      review:
        "واجهة سهلة الاستخدام و محتوى غني. لاحظت تحسن واضح في استيعاب التلاميذ خاصة في الحساب.",
      date: "منذ 4 أيام",
      color: "pink",
    },
  ];
  function getTestimonialsSection() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return { data: clientsTestimonials_ar, meta: testimonialsMeta_ar };
      case "fr":
        return { data: clientsTestimonials_fr, meta: testimonialsMeta_fr };
      default:
        return { data: clientsTestimonials_en, meta: testimonialsMeta_en };
    }
  }
  return (
    <section className="container bg-primary-foreground py-10 mb-10 rounded-lg">
      <p className="w-full flex justify-center">
        <span className="flex items-center gap-2 bg-card px-3 py-1 rounded-xl text-[#1d5de5] font-semibold text-sm mx-auto">
          <FontAwesomeIcon icon={faUserGroup} />{" "}
          <span>{getTestimonialsSection().meta.heading.split(",")} </span>
        </span>
      </p>
      <h2 className="text-center font-extrabold mt-10 text-5xl">
        <span>{getTestimonialsSection().meta.heading.split(",")[0]}</span>{" "}
        <span className="text-[#0952c0]">
          {getTestimonialsSection().meta.heading.split(",")[1]}
        </span>
      </h2>
      <div className="flex justify-center mt-5 relative">
        <span className="flex gap-3 items-center">
          <div className="w-50 h-0.75 bg-gradient-to-r from-white/0 to-[#7aa6ffcf]"></div>
          <svg
            width="50"
            height="24"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="sparkleGradient"
                x1="0"
                y1="0"
                x2="24"
                y2="24"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stop-color="#A9C9FF" />
                <stop offset="100%" stop-color="#6FA8FF" />
              </linearGradient>
            </defs>

            <path
              d="M12 3 
           C13.5 6.5, 17.5 10.5, 21 12 
           C17.5 13.5, 13.5 17.5, 12 21 
           C10.5 17.5, 6.5 13.5, 3 12 
           C6.5 10.5, 10.5 6.5, 12 3 Z"
              fill="url(#sparkleGradient)"
            />
          </svg>
          <div className="w-50 h-0.75 bg-gradient-to-l from-white/0 to-[#7aa6ffc2]"></div>
        </span>
        <img
          src="/public/assets/imgs/iconOpinions.png"
          className="absolute right-10 h-50 opacity-65 -top-20"
        />
      </div>
      <p className="font-medium text-gray-500 text-center my-5">
        {getTestimonialsSection().meta.description}
      </p>
      <div className="">
        <Carousel
          opts={{
            align: "start",
          }}
          className="container"
        >
          <CarouselContent className=" gap-5 transition-none! ml-0 px-5 pr-15">
            {getTestimonialsSection().data.map((el) => {
              return (
                <CarouselItem className="basis-1/2 lg:basis-1/3 p-0 select-none">
                  <div className="bg-background shadow-md shadow-[0_10px_30px_-10px_oklch(0.985_0_0_/0.08)] rounded-xl px-7 py-8 font-medium mb-10">
                    <div className="flex items-center justify-between flex-nowrap">
                      <div className="flex items-center gap-5">
                        <img
                          src={el.avatar}
                          alt="profile-icon"
                          className="min-w-20 h-20 rounded-full"
                        />
                        <div>
                          <p className="font-bold">{el.name}</p>
                          <p className=" text-[#1e6cf7]">{el.role} </p>
                        </div>
                      </div>
                      <FontAwesomeIcon
                        icon={faQuoteRight}
                        className="text-4xl text-[#7aa6ff45] -mt-5"
                      />
                    </div>
                    <div
                      className={`flex-center gap-2 ${theme === "light" ? "bg-[#f2f7fe]" : "bg-[#121826]"} py-5 rounded-md my-5`}
                    >
                      {[0, 0, 0, 0, 0].map((_, i) =>
                        i < el.rating ? (
                          <FontAwesomeIcon
                            icon={faStarS}
                            className="text-[#0863ef] text-lg"
                          />
                        ) : (
                          <FontAwesomeIcon
                            icon={faStarR}
                            className="text-[#0863ef] text-lg"
                          />
                        ),
                      )}
                    </div>
                    <div className="px-3">{el.review}</div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-sm text-gray-500 font-medium flex items-center gap-2">
                        <FontAwesomeIcon icon={faCalendar} className="" />
                        <span>{el.date} </span>
                      </span>
                      <FontAwesomeIcon
                        icon={faHeart}
                        className="text-[#0863ef] text-lg cursor-pointer"
                      />
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
