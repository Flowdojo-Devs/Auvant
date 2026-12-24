"use client";

import {usePathname} from "next/navigation";

import Animations from "@/providers/Animations";
import SmoothScrolling from "@/providers/SmoothScrolling";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import FluidLoader from "@/components/fluid/FluidLoader";
import NoWidows from "@/components/layout/NoWidows";

export default function SiteShell({children}) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      {/* outside the animated wrappers: one canvas, kept across page changes */}
      <FluidLoader />
      <NoWidows />
      <SmoothScrolling>
        <Animations>
          <PageTransition key={pathname}>
            {children}
            <Footer />
          </PageTransition>
        </Animations>
      </SmoothScrolling>
    </>
  );
}
