const names = ['संजय (राजू) पाटनकर', 'पं. सौरभ जोशी', 'सुनिल वानखेड़े', 'ललित हारोड़े', 'आर. के. मालवीय', 'पप्पू अरोरा', 'राजेश जैन', 'श्याम गव्हाड़े', 'संजय सिंह परिहार', 'अक्षय सोनी', 'नारू खंडेलवाल', 'अजय यादव', 'सुरेश अग्रवाल', 'रूपेश वागद्रे', 'नीरज चंदेल', 'नीरज ठाकरे', 'हनी भार्गव', 'रूपेन्द्र पाठक', 'नरेन्द्र गिरी', 'चंदु देशमुख पत्रकार', 'योगेश अग्रवाल', 'नमन अग्रवाल', 'डॉ. आर.पी. बोडखे', 'प्रमोद जैन', 'सुरेश पौनीकर', 'अश्विनी धोटे', 'अजय गावंडे', 'दिनेश कोसे', 'विनोद विश्वकर्मा', 'निलू नागले', 'लखन बारंगे', 'जगदीश पंवार', 'सोनू खवसे', 'जगदीश पौनेकर', 'तथा समस्त प्रत्यक्ष व अप्रत्यक्ष सहयोगी कार्यकर्ता'];
const rows = [names, [...names].reverse()];

export default function Workers() {
  return (
    <div data-step className="relative mt-4">
      <p className="text-sm leading-6 font-semibold text-sandal">माँ ताप्ती की इस पावन परिक्रमा पदयात्रा को सफल बनाने वाले सभी समर्पित कार्यकर्ताओं एवं सहयोगियों का हृदय से आभार। जिनका नाम यहाँ अंकित नहीं हो पाया है, उन सभी प्रत्यक्ष-अप्रत्यक्ष सेवाधारियों को भी माँ ताप्ती का कोटि-कोटि आशीर्वाद एवं धन्यवाद।</p>
      <div className="ticker -mx-5 mt-3">
        {rows.map((row, r) => (
          <div key={r} className="overflow-hidden py-1">
            <div className="ticker-track" style={{ animationDuration: `${names.length * 3}s` }}>
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1 || r === 1} className="flex shrink-0">
                  {row.map((n) => (
                    <li key={n} className="flex items-center gap-3 pr-3 font-display whitespace-nowrap text-amber-200">{n}<span aria-hidden className="size-1.5 rotate-45 bg-gold" /></li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
