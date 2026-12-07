import FooterHead from "../Components/FooterHead";
import Description from "../Sections/Description";
import Hero from "../Sections/Hero";
import MyProjects from "../Sections/MyProjects";
import Skills from "../Sections/Skills";

function Home() {
  return (
    <>
      <Hero />
      <Description />
      <Skills />
      <MyProjects />
      <FooterHead />
    </>
  );
}

export default Home;
