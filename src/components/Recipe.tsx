import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import Main_image from "../assets/contect/recipe_main.png"
import Bowle from "../assets/contect/bowle.png"

type LanguageBlock = {
  language: string;
  title: string;
  steps: string[];
};

const methodBlocks: LanguageBlock[] = [
  {
    language: "Gujarati",
    title: "બનાવવાની રીત",
    steps: [
      "એક કડાઈમાં ઘી અથવા તેલ ગરમ કરો અને મખાનાને ધીમા તાપે ૬-૮ મિનિટ સુધી ક્રિસ્પી થાય ત્યાં સુધી શેકો.",
      "આગ બંધ કરો અને ગરમ મખાનાને એક અલગ બાઉલમાં નાખો.",
      "ચીઝ મેનિયા સીઝનીંગ ઉમેરો અને સારી રીતે મિક્સ કરો જેથી મસાલો મખાના પર સરખી રીતે ઢંકાઈ જાય.",
      "સ્વસ્થ, ક્રન્ચી, ચીઝી મખાનાનો આનંદ માણો.",
    ],
  },
  {
    language: "Marathi",
    title: "बनवण्याची पद्धत",
    steps: [
      "एका पॅनमध्ये तूप किंवा तेल गरम करा आणि मखाना मंद आचेवर ६-८ मिनिटे कुरकुरीत होईपर्यंत भाजून घ्या.",
      "आग बंद करा आणि गरम मखाना एका वेगळ्या भांड्यात काढा.",
      "चीज मॅनिया मसाला घाला आणि चांगले फेटून घ्या जेणेकरून मसाला मखान्याला समान रीतीने लेपित करेल.",
      "आरोग्यदायी, कुरकुरीत, चीज मखान्याचा आस्वाद घ्या.",
    ],
  },
  {
    language: "Tamil",
    title: "தயாரிக்கும் முறை",
    steps: [
      "ஒரு கடாயில் நெய் அல்லது எண்ணெயை சூடாக்கி, மக்கானாவை குறைந்த தீயில் 6-8 நிமிடங்கள் வறுக்கவும், அவை மொறுமொறுப்பாக மாறும் வரை.",
      "சுடரை அணைத்துவிட்டு, சூடான மக்கானாவை ஒரு தனி கிண்ணத்திற்கு மாற்றவும்.",
      "சீஸ் மேனியா மசாலாவைச் சேர்த்து, மசாலா மக்கானாவின் மேல் சமமாகப் பூசும் வகையில் நன்கு கிளறவும்.",
      "ஆரோக்கியமான, மொறுமொறுப்பான, சீஸி மக்கானாவை அனுபவிக்கவும்.",
    ],
  },
  {
    language: "Bangla",
    title: "তৈরির পদ্ধতি",
    steps: [
      "একটি প্যানে ঘি বা তেল গরম করে মাখনা কম আঁচে ৬-৮ মিনিট ভাজুন যতক্ষণ না এটি মুচমুচে হয়ে যায়।",
      "আঁচ বন্ধ করে গরম মাখনা একটি আলাদা পাত্রে রাখুন।",
      "চিজ ম্যানিয়া সিজনিং যোগ করুন এবং ভালো করে মেশান যাতে মশলা মাখনার উপর সমানভাবে লেপ দেয়।",
      "স্বাস্থ্যকর, মুচমুচে, চিজি মাখনা উপভোগ করুন।",
    ],
  },
  {
    language: "Telugu",
    title: "తయారీ విధానం",
    steps: [
      "ఒక పాన్‌లో నెయ్యి లేదా నూనె వేడి చేసి, మఖానాను తక్కువ మంట మీద 6-8 నిమిషాలు అవి క్రిస్పీగా మారే వరకు వేయించాలి.",
      "మంటను ఆపివేసి, వేడి మఖానాను ప్రత్యేక గిన్నెలోకి మార్చండి.",
      "చీజ్ మానియా మసాలా వేసి బాగా కలపండి, తద్వారా మసాలా మఖానాపై సమానంగా పూత పూయబడుతుంది.",
      "ఆరోగ్యకరమైన, క్రంచీ, చీజీ మఖానాను ఆస్వాదించండి.",
    ],
  },
];

export function Recipe() {
  // Replace these paths with your actual files (for example: "/images/method.jpg")
  const preparationImageSrc = Main_image;
  const bowlImageSrc = Bowle;

  return (
    <>
      <Navbar />
      <main className="bg-[#fff8f2] pt-[130px] pb-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-['Lexend'] text-3xl md:text-5xl text-[#4e2f1b] text-center mb-4">
            Method Of Preparation
          </h1>
          <p className="text-center text-[#7b4b2f] mb-10">
            Cheese Mania Makhana
          </p>

          <section className="mb-8 rounded-2xl border border-[#f0d7c3] bg-white p-2 shadow-sm">
            {preparationImageSrc ? (
              <img
                src={Main_image}
                alt="Method of preparation poster"
                className="w-full rounded-xl object-cover"
              />
            ) : (
              <div className="h-[220px] md:h-[320px] rounded-xl border-2 border-dashed border-[#d8b89f] bg-[#fff3e8] grid place-items-center px-4 text-center text-[#8a5a3e]">
                Add method poster image here
              </div>
            )}
          </section>

          <div className="grid gap-6 md:grid-cols-2 md:items-stretch">
            {methodBlocks.map((block) => (
              <section
                key={block.language}
                className="rounded-2xl border border-[#f0d7c3] bg-white p-5 md:p-7 shadow-sm"
              >
                <h2 className="text-xl md:text-2xl font-semibold text-[#4e2f1b]">
                  {block.language} - {block.title}
                </h2>
                <ol className="mt-4 list-decimal pl-5 text-[#5f3b24] space-y-2 leading-relaxed">
                  {block.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            ))}

            <section className="relative min-h-0 overflow-hidden rounded-2xl border border-[#f0d7c3] bg-white p-2 shadow-sm">
              {bowlImageSrc ? (
                <img
                  src={bowlImageSrc}
                  alt="Cheese makhana bowl"
                  className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-xl object-cover"
                />
              ) : (
                <div className="h-full min-h-[320px] rounded-xl border-2 border-dashed border-[#d8b89f] bg-[#fff3e8] grid place-items-center px-4 text-center text-[#8a5a3e]">
                  Add bowl image here (last card)
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
