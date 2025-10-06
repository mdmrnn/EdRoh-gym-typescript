import { SelectedPage } from "./types";
import AnchorLink from "react-anchor-link-smooth-scroll";
type Props = {
  setSelectedPage: (value: SelectedPage) => void;
};

export default function LearnMoreBtn({ setSelectedPage }: Props) {
  return (
    <AnchorLink
      href={`#${SelectedPage.Benefits}`}
      onClick={() => setSelectedPage(SelectedPage.Benefits)}
      className="text-primary-500 hover:text-secondary-500 cursor-pointer text-center text-sm font-bold underline"
    >
      <p className=" ">Learn More</p>
    </AnchorLink>
  );
}
