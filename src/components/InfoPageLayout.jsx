import SiteHeader from "./SiteHeader.jsx";

function InfoPageLayout({ badge, title, subtitle, cards }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f8faff] to-[#f0f3fd] font-['Inter']">
      <div className="w-full min-h-screen bg-white/75 backdrop-blur-[16px] border border-white/20 p-8 md:p-12 transition-all">
        <div className="w-full mx-auto">
          <SiteHeader />

          <section className="max-w-[980px] mx-auto text-center mb-16">
            <p className="inline-flex items-center px-5 py-2 rounded-full bg-[#e8f0ff] text-[#1b3f7c] font-semibold border border-[#c5d9ff] mb-6">
              {badge}
            </p>
            <h1 className="font-['Poppins'] text-4xl md:text-6xl font-bold text-[#112b52] mb-4">{title}</h1>
            <p className="text-[#35507d] text-lg md:text-xl max-w-[760px] mx-auto">{subtitle}</p>
          </section>

          <section className="max-w-[1150px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {cards.map((card) => (
              <article
                key={card.title}
                className="bg-white/75 border border-[#c8dbff] rounded-3xl p-7 shadow-[0_10px_30px_rgba(18,48,95,0.08)]"
              >
                <h2 className="font-['Poppins'] text-2xl font-semibold text-[#13315d] mb-3">{card.title}</h2>
                <p className="text-[#3c5682] leading-relaxed">{card.description}</p>
              </article>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}

export default InfoPageLayout;
