import React from "react";
import HText from "@/shared/HText";
import { SelectedPage } from "@/shared/types";
import { motion } from "framer-motion";
import ContactUsPageGraphic from "@/assets/ContactUsPageGraphic.png";
import { useForm } from "react-hook-form";
import EvolveText from "@/assets/EvolveText.png";

type Props = { setSelectedPage: (page: SelectedPage) => void };

export default function ContactUs({ setSelectedPage }: Props) {
  const inputStyles =
    "w-full bg-primary-300 rounded-lg border-gray-300 px-5 py-3 placeholder-white";

  // type FormData = {
  //   name: string;
  //   email: string;
  //   message: string;
  // };

  const {
    register,
    trigger,
    formState: { errors },
  } = useForm();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    const isValid = await trigger();
    if (!isValid) {
      event.preventDefault();
    }
  }

  return (
    <section id="contactus" className="mx-auto w-5/6 pt-24 pb-32">
      <motion.div
        onViewportEnter={() => setSelectedPage(SelectedPage.ContactUs)}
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
        >
          <div className="mb-5 md:mb-5">
            <HText>
              <span className="text-primary-500">JOIN NOW</span> TO GET IN SHAPE
            </HText>
          </div>
          <p className="mb-5 md:w-full">
            to contact the facility you can Email to the addresses below. Also
            you can submit in the form below and we call you as soon as
            possible. the significant major positive influence of the facility
            is that we are incredible responsive. We bring you a fit body plus a
            fit spirit.
          </p>
        </motion.div>
        <div className="items-start justify-between gap-x-5 md:flex">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-15 md:mt-0 md:basis-3/5"
          >
            <form
              target="_blank"
              onSubmit={handleSubmit}
              method="POST"
              action="https://formsubmit.co/el/kusiro"
              className="flex flex-col gap-y-5"
            >
              <input
                type="text"
                placeholder="NAME"
                className={inputStyles}
                {...register("name", {
                  required: true,
                  maxLength: 100,
                  minLength: 5,
                })}
              />
              {errors.name && (
                <p className="mt=1 text-primary-500">
                  {errors.name.type === "required" && "This field is required"}
                  {errors.name.type === "maxLength" &&
                    "Max Length for name is 100 character"}
                  {errors.name.type === "minLength" &&
                    "Min Length for name is 5 character"}
                </p>
              )}
              <input
                type="email"
                placeholder="Email"
                className={inputStyles}
                {...register("email", {
                  required: true,
                  maxLength: 100,
                  pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                })}
              />
              {errors.email && (
                <p className="mt=1 text-primary-500">
                  {errors.email.type === "required" && "This field is required"}
                  {errors.email.type === "maxLength" &&
                    "Max Length for email is 100 character"}
                  {errors.email.type === "pattern" &&
                    "This is not a valid email address"}
                </p>
              )}
              <textarea
                rows={4}
                cols={50}
                placeholder="MESSAGE"
                className={inputStyles}
                {...register("message", { required: true, maxLength: 2000 })}
              />
              {errors.message && (
                <p className="mt=1 text-primary-500">
                  {errors.message.type === "required" &&
                    "This field is required"}
                  {errors.message.type === "maxLength" &&
                    "Max Length for message is 2000 character"}
                </p>
              )}
              <button
                type="submit"
                className="bg-secondary-500 w-[250px] rounded-lg px-20 py-3 text-center transition duration-500 hover:text-white"
              >
                SUBMIT
              </button>
            </form>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
            className="relative mt-16 mb-20 md:mt-0"
          >
            <img
              src={EvolveText}
              alt="Evolve-Text"
              className="absolute -bottom-10 -left-65 z-[-1] hidden min-w-2xl md:block"
            />
            <img
              src={ContactUsPageGraphic}
              alt="contact-us-page-graphic"
              className="mx-auto basis-2/5 rounded-md"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
