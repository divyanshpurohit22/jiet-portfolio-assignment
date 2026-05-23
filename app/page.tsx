import Image from "next/image";
import Header from "./components/Header";
import Homes from "./components/Home";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";

export default function Home() {
  return (
    <>
      <Header/>
      <Homes/>
      <Skills/>
      <Education/>
      <Projects/>
    </>
  );
}
