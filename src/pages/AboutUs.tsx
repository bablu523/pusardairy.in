export default function AboutUs() {
  return (
    <section id="about" className="py-14 px-4 max-w-6xl mx-auto">
      <div className="bg-amber-50/80 border border-amber-200/80 rounded-3xl p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            Hamari Kahani • The Meaning of PUSAR
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 mt-3 mb-4">
            Ek Naam Jo Hamare Parivar Ke Pyar Aur Imandari Se Bana Hai
          </h2>
          <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-4">
            <strong>PUSAR</strong> sirf ek brand nahi hai—yeh hamare parivar ke char sabse kareebi logon ke naamon ka sangam hai:
          </p>
          <ul className="space-y-2 text-sm text-stone-800 mb-5">
            <li><strong>PU</strong> — Badi behen <strong>Putul</strong> ke aashirwad se</li>
            <li><strong>SA</strong> — Chhoti behen <strong>Sakshi</strong> ke sneh se</li>
            <li><strong>R</strong> — Mummy <strong>Renu</strong> aur Papa <strong>Rambilash</strong> ke sanskar aur mehnat se</li>
          </ul>
          <p className="text-stone-600 text-sm leading-relaxed">
            Gaon se shuru hua hamara yeh safar aage chalkar ek bade aur modern cow farm ka roop lega, jahan har grahak ko wahi shuddh doodh, dahi, paneer, peda aur ghee milega jo hum apne ghar mein khate hain.
          </p>
        </div>

        <div id="vision" className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="font-bold text-lg text-stone-900">
            Hamara Future Cow Farm Vision
          </h3>
          <div className="space-y-3 text-sm text-stone-600">
            <div className="p-3.5 rounded-xl bg-stone-50">
              <p className="font-semibold text-stone-900">1. Swasth Gaayein, Shuddh Chara</p>
              <p>Apne farm par hari ghaas aur bina chemical wale chare se gaayon ki dekhbhal.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-stone-50">
              <p className="font-semibold text-stone-900">2. Hygienic Milking & Packaging</p>
              <p>Safai aur glass-bottle / food-grade packaging ke saath seedha farm se ghar tak delivery.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-stone-50">
              <p className="font-semibold text-stone-900">3. Direct Farm Transparency</p>
              <p>Grahakon ke liye farm visit aur live quality bharosa.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
