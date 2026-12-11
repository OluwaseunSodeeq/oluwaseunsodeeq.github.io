// import Container from "../Ui/Container";
// import NewHeader from "./Newheader";
import useOpenContext from "./Contexts/useOpenContext";
import Hamburger from "./Hamburger";
import Logo from "./Logo";
import Nav from "./Nav";
import Navbody from "./Navbody";

function Header() {
  const { open } = useOpenContext();

  return (
    <div className="w-full h-[70px] md:h-[98px] inline-block bg-text-color-two fixed p-0 top-[-2px] left-0 right-0 z-50 ">
      {/* <Container> */}
      <div className="w-full  px-6 py-4 md:px-[62px] md:py-6 lg:px-[104px] lg:max-w-[1440px]  mx-auto">
        <div className="w-full mx-auto flex justify-between items-center ">
          <Logo />
          <Nav />
          <Hamburger />
        </div>
        <div
          className={`duration-500 ease-in-out  ${
            open ? "translate-x-0" : "translate-x-[-200%] "
          }`}
        >
          <Navbody />
        </div>
      </div>
    </div>
  );
}

export default Header;
