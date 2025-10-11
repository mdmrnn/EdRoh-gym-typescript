import Logo from "@/assets/Logo.png";

export default function Footer() {
  return (
    <footer id="footer" className="bg-primary-100 mx-auto w-full py-16">
      <div className="justify-content mx-auto w-5/6 gap-16 md:flex">
        <div className="mt-16 basis-1/2 md:mt-0">
          <img src={Logo} alt="logo" className="w-1/3" />
          <p className="my-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus
            rem aliquid in officiis enim. Optio obcaecati aliquam, illo sint ea
            velit! Provident, nobis saepe explicabo
          </p>
          <p>&copy; Copyright All Rights Reserved</p>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
          <p className="font-bold">Links</p>
          <p className="my-5">Massimu otto diaromniu</p>
          <p className="my-5">Et gradeb nshdgpd sd</p>
          <p>Rt comjuio hjpdg pskhf</p>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
          <p className="font-bold">Contact Us</p>
          <p className="my-5">Tempus Mentous sdg sadkd asdk sdsd lk f sd </p>
          <p>(333)425-6825</p>
        </div>
      </div>
    </footer>
  );
}
