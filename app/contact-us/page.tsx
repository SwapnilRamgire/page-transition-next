import ReactLenis from "lenis/react";
import Image from "next/image";

export default async function page() {
  return (
    <>
      <ReactLenis root />
      <div className="container">
        <header className="page-header">
          <h1>Contact Us</h1>
        </header>

        <div className="contact-us image-wrapper">
          <Image
            src="/image-1.jpg"
            alt="image-1"
            width={600}
            height={1200}
            priority
          ></Image>
          <Image
            src="/image-2.jpg"
            alt="image-2"
            width={600}
            height={1200}
          ></Image>
          <Image
            src="/image-3.jpg"
            alt="image-3"
            width={600}
            height={1200}
          ></Image>
        </div>
      </div>
    </>
  );
}
