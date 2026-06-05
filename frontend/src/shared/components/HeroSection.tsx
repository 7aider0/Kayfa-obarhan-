import React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { heroSection_ar_admin } from "@/locales/ar/app.constants";
import { heroSection_fr_admin } from "@/locales/fr/app.constants";
import { heroSection_en_admin } from "@/locales/en/app.constants";
import { heroSection_ar_user } from "@/locales/ar/app.constants";
import { heroSection_fr_user } from "@/locales/fr/app.constants";
import { heroSection_en_user } from "@/locales/en/app.constants";
import type { LanguageCodeType } from "../types";
import { useThemeContext } from "@/app/context/ThemeContext";
import { useUserContext } from "@/app/context/AuthContext";

export default function HeroSection() {
  const { user } = useUserContext();
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const { theme } = useThemeContext();
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true }),
  );

  function getHeroSectionData() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        if (user?.isAdmin) return heroSection_ar_admin;
        else return heroSection_ar_user;
      case "fr":
        if (user?.isAdmin) return heroSection_fr_admin;
        else return heroSection_fr_user;
      default:
        if (user?.isAdmin) return heroSection_en_admin;
        else return heroSection_en_user;
    }
  }
  return (
    <section
      className="flex h-[calc(100vh-76px)] py-10 px-8 justify-center container bg-cover sm:bg-center bg-bottom-right relative bg-no-repeat"
      style={{
        backgroundImage:
          theme === "dark" || theme === "system"
            ? "url('/public/assets/imgs/backgroundMathDark.png')"
            : "url('/public/assets/imgs/backgroundMath.png')",
      }}
    >
      <div></div>
      <div className="">
        <Carousel
          plugins={[plugin.current]}
          className=" max-lg:container max-lg:w-300 max-xl:w-340 xl:w-350 transition-none!"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          dir="ltr"
        >
          <CarouselContent className="transition-none!">
            {getHeroSectionData().map((el, index) => (
              <CarouselItem key={index} className="">
                <div className="p-1 max-sm:flex justify-center">
                  <Card className="h-130 max-w-8xl max-sm:w-sm bg-transparent">
                    <CardContent className="flex aspect-square items-center justify-center p-7 h-full max-lg:flex-col-reverse">
                      <div className="flex flex-col justify-center h-full leading-7 tracking-tighter gap-5 p-6 text-center max-xl:w-120 max-lg:w-full">
                        <h1 className="text-6xl font-bold max-xl:text-5xl max-lg:text-4xl max-sm:text-3xl">
                          {el.title.split(" ").slice(0, -1).join(" ")}
                          <span className="text-primary-400">
                            {" " + el.title.split(" ").at(-1)}
                          </span>
                        </h1>
                        <p className="text-lg max-sm:text-[14px]">
                          {el.subtitle}
                        </p>
                        <Button
                          className="shad-button_secondary text-base bg-transparent"
                          onClick={() => navigate(el.btnPath)}
                        >
                          {el.btn}
                        </Button>
                      </div>
                      <img
                        src={el.imgPath}
                        alt="hero"
                        className="max-h-110 max-w-11/12 rounded-lg lg:ml-5"
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
