export default function Partners() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        <div className="max-w-md">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2b2b2b] mb-6">
            Գործընկերներ
          </h2>

          <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-">
            Դարձե՛ք Evocabank-ի Գործընկեր և եկե՛ք միասին գնանք դեպի գունեղ նոր
            իրականություն: Դառնալով Evoca ընտանիքի անդամ՝ Դուք մուտք կգործեք
            ժամանակակից և յուրահատուկ աշխարհ: Մենք մշտապես բաց ենք հետաքրքիր
            առաջարկների ու համագործակցությունների համար:
          </p>
            Բոլոր գործընկերները
        </div>
        <div className="flex-1 flex justify-center md:justify-start">
          <img
            src="https://www.evoca.am/images-cache/partners/1/16104604109064/185x80_grayscale.png"
            alt="Partner"
            className="h-20 object-contain"
          />

          <img src="https://www.evoca.am/images-cache/partners/1/1610459808737/185x80_grayscale.png"/>
          <img src="https://www.evoca.am/images-cache/partners/1/17072192435541/185x80_grayscale.png"/>
        </div>

      </div>
    </section>
  );
}