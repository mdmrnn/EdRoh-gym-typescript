import { SelectedPage } from "@/shared/types";
import { motion } from "framer-motion";
import HText from "@/shared/HText";
import Cart from "@/scenes/benefits/Cart";
import BenefitGraphic from "@/assets/BenefitsPageGraphic.png";
import ActionButton from "@/shared/ActionButton";
import AbstractWaves from "@/assets/AbstractWaves.png";
import Sparkles from "@/assets/Sparkles.png";

type Props = {
  setSelectedPage: (value: SelectedPage) => void;
};

export default function Benefits({ setSelectedPage }: Props) {
  return (
    <section id="benefits" className="mx-auto min-h-full w-5/6 py-20">
      <motion.div
        onViewportEnter={() => setSelectedPage(SelectedPage.Benefits)}
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
          }}
          className="md:my-5 md:w-3/5"
        >
          <HText>MORE THAN JUST A GYM.</HText>
          <p className="my-5 text-sm">
            We provide world class fitness training and nutrition plans to get
            you to your ultimate fitness goals. we provide personalized coaching
            and support to help you stay on track.
          </p>
        </motion.div>
        <Cart setSelectedPage={setSelectedPage} />
        <div className="my-10 md:my-20 md:flex md:items-center md:justify-between">
          <div className="mx-5">
            <img
              src={BenefitGraphic}
              alt="Benefits-Graphic"
              className="mx-auto"
            />
          </div>
          <div className="mx-5 basis-3/5">
            <div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 1, x: 0 },
                }}
                className="relative"
              >
                <HText>
                  MILLIONS OF HAPPY CUSTOMERS GETTING
                  <span className="text-primary-500"> FIT</span>.
                </HText>
                <img
                  src={AbstractWaves}
                  alt="Abstract-Waves"
                  className="absolute -top-15 -left-10 z-[-1]"
                />
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <p className="my-5 text-sm">
                  Join the community and start your fitness journey today! and
                  see the results for yourself. We can't wait to see you
                  succeed! The Academy is here to support you every step of the
                  way and there is no better time to start than now.
                  Consequences of not taking action can be significant, so don't
                  wait any longer! the facilities are here to help you.
                </p>
                <p className="mb-5 text-sm">
                  Join the community and start your fitness journey today! and
                  see the results for yourself. We can't wait to see you
                  succeed!
                </p>
              </motion.div>
              <div className="relative mt-15">
                <ActionButton setSelectedPage={setSelectedPage}>
                  Join Now
                </ActionButton>
                <img
                  src={Sparkles}
                  alt="Abstract-Waves"
                  className="absolute -top-10 left-50 z-[-1]"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
