import Img1 from "@/assets/image1.png";
import Img2 from "@/assets/image2.png";
import Img3 from "@/assets/image3.png";
import Img4 from "@/assets/image4.png";
import Img5 from "@/assets/image5.png";
import Img6 from "@/assets/image6.png";
import { type ClassType } from "@/shared/types";

const Images: Array<ClassType> = [
  {
    image: Img1,
    title: "Class1",
    description:
      "this class contains several members that all are so happy to come to the academy and enjoy their combining together. they have aprofessional coach for every pupose they have to be fit and enjoy their life.",
  },
  {
    image: Img2,
    title: "Class2",
  },
  {
    image: Img3,
    title: "Class3",
    description:
      "this class contains several members that all are so happy to come to the academy and enjoy their combining together. they have aprofessional coach for every pupose they have to be fit and enjoy their life.",
  },
  {
    image: Img4,
    title: "Class4",
    description:
      "this class contains several members that all are so happy to come to the academy and enjoy their combining together. they have aprofessional coach for every pupose they have to be fit and enjoy their life.",
  },
  {
    image: Img5,
    title: "Class5",
  },
  {
    image: Img6,
    title: "Class6",
    description:
      "this class contains several members that all are so happy to come to the academy and enjoy their combining together. they have aprofessional coach for every pupose they have to be fit and enjoy their life.",
  },
];

export default function ClassImage() {
  return (
    <div className="mt-10 h-[353px] w-full overflow-x-auto overflow-y-hidden">
      <ul className="mx-5 w-[2800px] whitespace-nowrap">
        {Images.map((image, index) => {
          return (
            <li
              key={`${image.title}-${index}`}
              className="relative mx-5 inline-block h-[380px] w-[450px]"
            >
              <div className="bg-primary-500 absolute z-30 flex h-[380px] w-[450px] flex-col items-center justify-center text-center whitespace-normal text-white opacity-0 transition duration-500 hover:opacity-90">
                <p className="mx-5 py-10 text-2xl font-bold">{image.title}</p>
                <p className="mx-10">{image.description}</p>
              </div>
              <img src={image.image} alt="OurClasses" className="h-[353px]" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
