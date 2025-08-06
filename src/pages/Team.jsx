import Footer from "../components/Footer/Footer";
import OurTeam from "../components/OurTeam/OurTeam";
import TeamExperts from "../components/TeamExperts/TeamExperts";

export default function Team() {
  return (
    <>
      <main className="main">
        <OurTeam />
        <TeamExperts />
      </main>
      <Footer />
    </>
  );
}
