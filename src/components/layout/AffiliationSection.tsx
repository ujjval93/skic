import Image from "next/image";
export default function AffiliationSection() {
  return (
    <aside className="board">
      <Image src="/UPMSP_Logo.png" width={68} height={68} alt="UPMSP" />
      <div>
        <strong>UP Board affiliation</strong>
        <p>Uttar Pradesh Madhyamik Shiksha Parishad</p>
      </div>
    </aside>
  );
}
