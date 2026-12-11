"use client";

type PageTransitionWrapperProps = {
  isBlurred: boolean;
  children: React.ReactNode;
};

export default function PageTransitionWrapper({
  isBlurred,
  children,
}: PageTransitionWrapperProps) {
  return (
    <div
      className={`relative z-30 min-h-svh motion-safe:transition-[scale,filter] motion-safe:duration-[400ms] motion-safe:ease-out ${
        isBlurred ? "motion-safe:blur-sm motion-safe:lg:scale-[1.01]" : "scale-100 blur-0"
      }`}
    >
      {children}
    </div>
  );
}