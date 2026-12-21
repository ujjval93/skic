import Image from "next/image";

export default function AffiliationSection() {
  return (
    <aside className="board wash">
      <Image src="/UPMSP_Logo.png" width={96} height={96} alt="UPMSP" />
      <div>
        <p className="kicker">Board affiliation</p>
        <h3>Uttar Pradesh Madhyamik Shiksha Parishad</h3>
        <p>Secondary &amp; Intermediate Education</p>
      </div>
    </aside>
  );
}
