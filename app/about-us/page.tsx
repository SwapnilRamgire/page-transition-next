import ReactLenis from "lenis/react";
import Image from "next/image";

export default async function page() {
  return (
    <>
      <ReactLenis root />
      <div className="container">
        <header className="page-header">
          <h1>About Us</h1>
        </header>

        <div className="about-us image-wrapper">
          <Image
            src="/image-4.jpg"
            alt="image-1"
            width={600}
            height={1200}
            priority
          ></Image>
          <Image
            src="/image-5.jpg"
            alt="image-5"
            width={600}
            height={1200}
          ></Image>
          <Image
            src="/image-6.jpg"
            alt="image-5"
            width={600}
            height={1200}
          ></Image>
        </div>
      </div>
    </>
  );
}
