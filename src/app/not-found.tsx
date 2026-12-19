import Link from "next/link";
import { PageTop } from "@/components/PageTop";

export default function NotFound() {
  return (
    <>
      <PageTop image="/images/site/header-bg.jpg" focal="53.8% 32.8%" />
      <section className="sq flex min-h-[50vh] flex-col items-center justify-center bg-[var(--maroon)] px-[6vw] py-[10vmax] text-center text-white">
        <h2>Page not found</h2>
        <p>
          <Link href="/projects">See past projects</Link>
        </p>
      </section>
    </>
  );
}
