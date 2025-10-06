import HText from "@/shared/HText";
import ClassImage from "@/scenes/ourclasses/ClassImage";
import { motion } from "framer-motion";
import { SelectedPage } from "@/shared/types";

type Props = { setSelectedPage: (page: SelectedPage) => void };

export default function OurClasses({ setSelectedPage }: Props) {
  return (
    <section id="ourclasses" className="bg-primary-100 w-full py-40">
      <motion.div
        onViewportEnter={() => setSelectedPage(SelectedPage.OurClasses)}
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, x: 50 },
            visible: { opacity: 1, x: 0 },
          }}
          className="mx-auto w-5/6"
        >
          <div className="md:w-3/5">
            <div className="pb-5">
              <HText>OUR CLASSES</HText>
            </div>
            <p>
              Explore our diverse range of fitness classes designed for all
              levels. Whether you're a beginner or a seasoned athlete, we have
              something for everyone! Also, check out our schedule for class
              timings. Its recommended to book your spot in advance.
            </p>
          </div>
        </motion.div>
        <ClassImage />
      </motion.div>
    </section>
  );
}
