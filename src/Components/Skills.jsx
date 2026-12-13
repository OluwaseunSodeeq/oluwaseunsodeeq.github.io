import ContentContainer from "../Ui/ContentContainer";
import Skill from "./Skill";
import { skillsets } from "./Skillsets";
import SubsectionsHeader from "./SubsectionsHeader";

function Skills() {
  const maxPercent = 10;
  return (
    <ContentContainer background="#ffffff">
      <div className="px-6 py-12 lg:flex lg:justify-center lg:items-center gap-x-[72px] mt-[-30px]">
        <div className="hidden lg:block w-[450px] h-[441px] border-2 rounded-[16px] ">
          <img
            src="../seun_new.jpeg"
            alt="Oluwaseun Sodeeq"
            className="w-full h-full object-cover rounded-[16px]"
          />
        </div>
        <div className=" lg:w-[650px]">
          <div>
            <SubsectionsHeader title="Skills" header=" What I'm Good @" />
            <p className=" text-[14px] md:text-base md:text-[18px] leading-5 md:leading-6 font-normal font-outfit text-btn-text-color mt-4">
              I enjoy taking an idea from “Can we build this?” to “It actually
              works.” I break down problems, turn designs into responsive
              interfaces, and work with APIs and modern tools to build
              experiences that are clean, functional, and easy to use.
              {/* As a web developer, I blend creativity and technical expertise to
              craft captivating and user-friendly websites. I bring a commitment
              to cutting-edge technologies and a keen eye for design, ensuring
              your project becomes a digital masterpiece. Let&apos;s collaborate
              to transform your vision into a compelling online presence. */}
            </p>
          </div>
          <div className="shadow-custom pb-4 lg:pb-2">
            <div className="mt-6 pb-4   pt-4 px-4 rounded-[16px] ">
              <h4 className="text-blue-text text-base font-medium leading-6 font-inter">
                Technical and Organisational :
              </h4>
              <div className=" lg:flex lg:flex-wrap  lg:gap-x-[30px] ">
                {skillsets.map((each, i) => (
                  <Skill
                    each={each}
                    i={i}
                    maxPercent={maxPercent}
                    key={each.skill}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentContainer>
  );
}

export default Skills;
