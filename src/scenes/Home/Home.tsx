import ActionButton from "@/shared/ActionButton";
import { SelectedPage } from "@/shared/types";
import AnchorLink from "react-anchor-link-smooth-scroll";
import HomePageText from "@/assets/HomePageText.png";
import HomePageGraphics from "@/assets/HomePageGraphic.png";
import SponserRedbull from "@/assets/SponsorRedBull.png";
import SponserForbes from "@/assets/SponsorForbes.png";
import SponserFotune from "@/assets/SponsorFortune.png";
import { motion } from "framer-motion";

type Props = {
  setSelectedPage: (value: SelectedPage) => void;
  isAboveMediumScreens: boolean;
};

export default function Home({ setSelectedPage, isAboveMediumScreens }: Props) {
  return (
    <section id="home" className={`bg-gray-20 gap-16 py-10 md:h-full md:pb-0`}>
      <motion.div
        className="mx-auto w-5/6 items-center justify-center md:flex md:h-5/6"
        onViewportEnter={() => setSelectedPage(SelectedPage.Home)}
      >
        <div className="z-10 mt-32 md:basis-3/5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0 },
            }}
            className="md:-mt-20"
          >
            <div className="relative">
              <div className="before:absolute before:-top-20 before:-left-20 before:z-[-1] md:before:content-[url('@/assets/EvolveText.png')]">
                <img src={HomePageText} alt="Home Page Text" />
              </div>
            </div>
            <p className="mt-8 text-sm">
              Unreveled Gym. Unparalleled Fitness Classes. World Class Studios
              to get the Body Shapes That You Dream of. Get Your Dream Body Now.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0 },
            }}
            className="mt-8 flex items-center gap-x-8"
          >
            <ActionButton setSelectedPage={setSelectedPage}>
              Join Now
            </ActionButton>
            <AnchorLink
              href={`#${SelectedPage.Benefits}`}
              onClick={() => setSelectedPage(SelectedPage.Benefits)}
              className="text-primary-500 hover:text-secondary-500 cursor-pointer text-sm font-bold underline"
            >
              <p className=" ">Learn More</p>
            </AnchorLink>
          </motion.div>
        </div>
        <div className="mt-16 flex basis-3/5 md:z-10 md:ml-40">
          {
            <img
              src={HomePageGraphics}
              alt="home-page-graphic"
              className="w-full"
            />
          }
        </div>
      </motion.div>
      {isAboveMediumScreens && (
        <div className="bg-primary-100 h-1/6 w-full py-10">
          <div className="mx-auto w-5/6">
            <div className="flex w-3/5 items-center justify-between gap-8">
              <img src={SponserRedbull} alt="Sponsor-Redbull" className="" />
              <img src={SponserForbes} alt="Sponsor-Forbes" className="" />
              <img src={SponserFotune} alt="Sponsor-Fortune" className="" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
