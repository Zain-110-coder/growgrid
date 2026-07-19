export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Intentionally minimal — no nav, no footer.
  // Each onboarding page manages its own header (Exit button + progress bar).
  return <>{children}</>;
}