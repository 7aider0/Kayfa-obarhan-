import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import type { LanguageCodeType } from "../types";
import {
  servicesMeta_ar,
  servicesSection_ar,
} from "@/locales/ar/app.constants";
import {
  servicesMeta_fr,
  servicesSection_fr,
} from "@/locales/fr/app.constants";
import {
  servicesMeta_en,
  servicesSection_en,
} from "@/locales/en/app.constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowTrendUp,
  faChartSimple,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import { Gamepad2, Pointer } from "lucide-react";

export default function ServicesSection() {
  const { i18n } = useTranslation();

  function getServicesSection() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return { data: servicesSection_ar, metaData: servicesMeta_ar };
      case "fr":
        return { data: servicesSection_fr, metaData: servicesMeta_fr };
      default:
        return { data: servicesSection_en, metaData: servicesMeta_en };
    }
  }
  const iconMap = {
    graduation: <FontAwesomeIcon icon={faGraduationCap} />,
    gamepad: <Gamepad2 color="#ffffff" />,
    ArrowTrendUp: <FontAwesomeIcon icon={faArrowTrendUp} />,
    chartBar: <FontAwesomeIcon icon={faChartSimple} />,
    hand: <Pointer color="#ffffff" />,
  };

  return (
    <section className="container">
      <h2 className="max-sm:body-bold h2-bold max-lg:h3-bold text-center mt-20 max-sm:text-3xl!">
        {getServicesSection().metaData.heading}
      </h2>
      <div className="grid lg:grid-cols-3 gap-5 md:grid-cols-2 grid-cols-1 transition duration-500 lg:p-20 p-10">
        {getServicesSection().data.map((service) => {
          return (
            <Card className=" flex flex-col relative mx-auto w-full max-w-sm pt-0 group cursor-pointer hover:scale-105 duration-300 shadow-md shadow-gray-500/10 mb-5">
              <div className="absolute inset-0 z-30 aspect-video group-hover:bg-black/35 duration-300" />
              <img
                src={service.imgPath}
                alt="Event cover"
                className="relative z-20 aspect-video w-full object-cover hover:brightness-60 hover:grayscale hover:dark:brightness-40"
              />
              <Badge
                variant="secondary"
                className="absolute right-2 top-2 z-50 px-2 font-semibold"
                style={{ color: service.color }}
              >
                {getServicesSection().metaData.badge}
              </Badge>
              <CardHeader className="flex flex-1">
                <div className="flex gap-3">
                  <span
                    className="min-w-12 h-12 flex-center text-2xl rounded-md text-white"
                    style={{ backgroundColor: service.color }}
                  >
                    {iconMap[service.icon]}
                  </span>
                  <div>
                    <CardTitle className="text-base font-semibold">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="font-medium text-sm">
                      {service.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardFooter>
                <Button
                  className="w-full cursor-pointer text-base py-2 text-white"
                  style={{ backgroundColor: service.color }}
                >
                  {service.btn}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
