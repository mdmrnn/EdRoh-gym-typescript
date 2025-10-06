import {
  HomeModernIcon,
  UserGroupIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";
import LearnMoreBtn from "@/shared/LearnMoreBtn";
import { SelectedPage, type BenefitType } from "@/shared/types";
import { motion } from "framer-motion";

type Props = { setSelectedPage: (value: SelectedPage) => void };

const benefits: Array<BenefitType> = [
  {
    icon: <HomeModernIcon className="size-6" />,
    title: "State of the Art Facilities",
    description:
      "Expert Trainers next Level Support. We provide the best training programs tailored to your needs. Always evolving.",
  },
  {
    icon: <UserGroupIcon className="size-6" />,
    title: "100s of Diverse Classes",
    description:
      "Expert Trainers next Level Support. We provide the best training programs tailored to your needs. Always evolving.",
  },
  {
    icon: <AcademicCapIcon className="size-6" />,
    title: "Expert and Pro Trainers",
    description:
      "Expert Trainers next Level Support. We provide the best training programs tailored to your needs. Always evolving.",
  },
];

const container = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};
export default function Cart({ setSelectedPage }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.2 } },
      }}
      className="my-10 flex flex-col gap-5 md:flex-row md:justify-between"
    >
      {benefits.map((benefit: BenefitType) => (
        <motion.div
          variants={container}
          className="flex-1 flex-col items-center rounded-md border-2 border-gray-100 px-5 py-16 shadow-lg"
          key={benefit.title}
        >
          <div className="bg-primary-100 mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-100">
            {benefit.icon}
          </div>
          <p className="my-3 text-center text-2xl font-bold">{benefit.title}</p>
          <p className="my-3 text-center text-sm">{benefit.description}</p>
          <LearnMoreBtn setSelectedPage={setSelectedPage} />
        </motion.div>
      ))}
    </motion.div>
  );
}
