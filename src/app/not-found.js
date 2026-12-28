import Navbar from "@/components/layout/Navbar";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import s from "./not-found.module.css";

export const metadata = {
  title: "Page not found - Auvant",
  description: "This page is not on the books. Head back to the Auvant home page.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section className={s.page}>
          <span className={s.glow} aria-hidden="true" />
          <span className={s.arc} aria-hidden="true" />

          <Container className={s.copy}>
            <div className={s.stack} fd-parent="">
              <p className={s.badge}>
                <span>Oops</span>
                Page Not Found
              </p>
              <h1 fd-animate="heading-reveal" className={`heading-h1 ${s.heading}`}>
                404. This page is not on the books.
              </h1>
              <p className={s.text}>
                The page you are looking for does not exist or has moved. Head back to the homepage and pick up where you left off.
              </p>
              <Button text="Back To Homepage" link="/" variant="secondary" className={s.lime} />
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
