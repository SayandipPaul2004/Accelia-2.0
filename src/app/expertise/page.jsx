import ExpertiseCarousel from "@/components/ExpertiseCarousel";
import { fetchExpertise } from "@/lib/api";

export const metadata = {
  title: "Expertise | Accelia Clinical Solutions",
};

export default async function ExpertisePage() {
  let expertiseAreas = [];
  let error = null;

  try {
    const data = await fetchExpertise();
    expertiseAreas = data
      .filter((item) => item.isActive !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  } catch (e) {
    error = e.message;
  }

  return <ExpertiseCarousel expertiseAreas={expertiseAreas} error={error} />;
}
