"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "النادي الإسماعيلي",
    subtitle: "استثمار في المستقبل",
    content: "العنوان الرئيسي للعرض التقديمي يعرّف المشروع ورؤيته الاستراتيجية لإدارة واستثمار النادي الإسماعيلي بشكل احترافي.",
    type: "cover"
  },
  {
    id: 2,
    title: "الإسماعيلي... هوية الإسماعيلية وقلب منطقة القناة",
    content: "يسلط الضوء على المكانة التاريخية للنادي الإسماعيلي كأول نادٍ مصري من خارج العاصمتين يفوز ببطولة أفريقيا، وقاعدته الجماهيرية الضخمة.",
    type: "content"
  },
  {
    id: 3,
    title: "التحديات الحالية تفتح الباب لفرص استثمارية غير مسبوقة",
    content: "تحليل SWOT شامل يوضح نقاط القوة والضعف والفرص والتهديدات للنادي الإسماعيلي.",
    type: "content",
    swot: true
  },
  {
    id: 4,
    title: "رؤيتنا: التميز الرياضي والاجتماعي عبر حوكمة احترافية",
    content: "عرض الرؤية الاستراتيجية للنادي على المدى الطويل بما لا يقل عن ١٠ سنوات يتم خلالها إدارة أصول النادي، مع التركيز على الاحترافية والشفافية والتنمية المجتمعية.",
    type: "content"
  },
  {
    id: 5,
    title: "بناء منظومة رياضية مستدامة لا تعتمد على الأفراد",
    content: "شرح تفصيلي لخطة الإدارة الرياضية، بما في ذلك هيكلة الفريق الأول، تطوير قطاع الناشئين، والتعاقدات الاحترافية.",
    type: "content"
  },
  {
    id: 6,
    title: "تحديث وإدارة المنشآت لخدمة الأعضاء وتحقيق عوائد مالية",
    content: "خطة تطوير وإدارة البنية التحتية للنادي، بما في ذلك الملعب والمنشآت الاجتماعية والأكاديميات الرياضية.",
    type: "content"
  },
  {
    id: 7,
    title: "النادي كشريك فاعل في تنمية محافظة الإسماعيلية",
    content: "عرض برامج التنمية المجتمعية والاجتماعية التي سيقدمها النادي لخدمة المجتمع المحلي.",
    type: "content"
  },
  {
    id: 8,
    title: "تحقيق الاكتفاء الذاتي المالي وتنويع مصادر الدخل",
    content: "نموذج الاستدامة المالية يوضح مصادر الإيرادات المتوقعة والنسب المئوية لكل مصدر.",
    type: "content"
  },
  {
    id: 9,
    title: "خطة عمل واضحة ومراحل تنفيذ محددة",
    content: "عرض المراحل الثلاث لتنفيذ المشروع: الإنقاذ والهيكلة، البناء والتطوير، والتميز والاستدامة.",
    phases: [
      { name: "المرحلة الأولى", title: "الإنقاذ والهيكلة", duration: "6 أشهر" },
      { name: "المرحلة الثانية", title: "البناء والتطوير", duration: "2-3 سنوات" },
      { name: "المرحلة الثالثة", title: "التميز والاستدامة", duration: "مستمرة" }
    ],
    type: "phases"
  },
  {
    id: 10,
    title: "استثمار في شغف جماهيري وعائد اجتماعي ورياضي مضمون",
    content: "توضيح قيمة الاستثمار والعوائد المتوقعة على المستويات الرياضية والاجتماعية والمالية والتي تتجاوز المليار جنيه خلال اول عامين.",
    type: "content"
  },
  {
    id: 11,
    title: "الفكر التسويقي المتبع لزيادة قيم الاستثمار وزيادة موارد النادي",
    items: [
      "العمل على زيادة قيمة بث المباريات",
      "العمل على زيادة قيمة الرعاية المقدمة من الشركات الراعية",
      "إنشاء المركز الإعلامي الخاص بالنادي وتطويره",
      "إنشاء راديو الدراويش واستضافة النجوم",
      "انشاء متحف خاص بالنادي",
      "إيجاد شراكات استثمارية مع الأندية الخليجية",
      "عمل المعسكرات الداخلية والخارجية",
      "عمل فندق في النادي",
      "التعاقد على أراضي لعمل مصايف للأعضاء",
      "شراكات تسويقية مع البنوك وشركات التمويل",
      "الاهتمام بقطاعات الناشئين والأكاديميات",
      "عمل حفل مأوية النادي ومباريات دعائية"
    ],
    type: "list"
  }
];

export default function IsmailyPresentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white" dir="rtl">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-800 z-50">
        <div
          className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Main Content */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="absolute w-full h-full flex items-center justify-center p-8"
          >
            <div className="max-w-6xl w-full">
              {slide.type === "cover" && (
                <div className="text-center space-y-8">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-block"
                  >
                    <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl shadow-yellow-500/50">
                      <span className="text-6xl font-bold text-black">IS</span>
                    </div>
                  </motion.div>
                  <motion.h1
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="text-3xl text-yellow-400 font-semibold"
                  >
                    {slide.subtitle}
                  </motion.p>
                  <motion.p
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
                  >
                    {slide.content}
                  </motion.p>
                </div>
              )}

              {slide.type === "content" && !slide.swot && (
                <div className="space-y-8">
                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="border-r-8 border-yellow-500 pr-6"
                  >
                    <h2 className="text-5xl font-bold text-yellow-400 mb-8 leading-tight">
                      {slide.title}
                    </h2>
                  </motion.div>
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-10 rounded-3xl border border-yellow-500/20 shadow-2xl"
                  >
                    <p className="text-2xl text-gray-200 leading-relaxed">
                      {slide.content}
                    </p>
                  </motion.div>
                </div>
              )}

              {slide.type === "content" && slide.swot && (
                <div className="space-y-8">
                  <motion.h2
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-5xl font-bold text-yellow-400 mb-8 text-center"
                  >
                    {slide.title}
                  </motion.h2>
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="grid grid-cols-2 gap-6"
                  >
                    <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 p-8 rounded-2xl border-2 border-green-500/50">
                      <h3 className="text-3xl font-bold text-green-400 mb-4">نقاط القوة</h3>
                      <p className="text-gray-300 text-lg">تاريخ عريق وقاعدة جماهيرية ضخمة</p>
                    </div>
                    <div className="bg-gradient-to-br from-red-900/30 to-red-800/30 p-8 rounded-2xl border-2 border-red-500/50">
                      <h3 className="text-3xl font-bold text-red-400 mb-4">نقاط الضعف</h3>
                      <p className="text-gray-300 text-lg">تحديات مالية وإدارية حالية</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 p-8 rounded-2xl border-2 border-blue-500/50">
                      <h3 className="text-3xl font-bold text-blue-400 mb-4">الفرص</h3>
                      <p className="text-gray-300 text-lg">استثمارات جديدة وشراكات استراتيجية</p>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-900/30 to-yellow-800/30 p-8 rounded-2xl border-2 border-yellow-500/50">
                      <h3 className="text-3xl font-bold text-yellow-400 mb-4">التهديدات</h3>
                      <p className="text-gray-300 text-lg">المنافسة الشديدة في السوق الرياضي</p>
                    </div>
                  </motion.div>
                </div>
              )}

              {slide.type === "phases" && (
                <div className="space-y-8">
                  <motion.h2
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-5xl font-bold text-yellow-400 mb-12 text-center"
                  >
                    {slide.title}
                  </motion.h2>
                  <div className="space-y-6">
                    {slide.phases?.map((phase, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 + index * 0.2, duration: 0.5 }}
                        className="bg-gradient-to-l from-yellow-900/20 to-transparent p-8 rounded-2xl border-r-4 border-yellow-500 hover:border-yellow-400 transition-all hover:shadow-xl hover:shadow-yellow-500/20"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="text-3xl font-bold text-yellow-400 mb-2">
                              {phase.name}
                            </h3>
                            <p className="text-2xl text-gray-200">{phase.title}</p>
                          </div>
                          <div className="bg-yellow-500 text-black px-6 py-3 rounded-full font-bold text-xl">
                            {phase.duration}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {slide.type === "list" && (
                <div className="space-y-8">
                  <motion.h2
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-4xl font-bold text-yellow-400 mb-8 leading-tight"
                  >
                    {slide.title}
                  </motion.h2>
                  <div className="grid grid-cols-2 gap-4">
                    {slide.items?.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3 + index * 0.05, duration: 0.3 }}
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-xl border border-yellow-500/20 hover:border-yellow-500/50 transition-all hover:shadow-lg hover:shadow-yellow-500/10"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-black font-bold">{index + 1}</span>
                          </div>
                          <p className="text-gray-200 text-lg leading-relaxed">{item}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 z-40">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="w-12 h-12 bg-yellow-500 hover:bg-yellow-400 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-yellow-500/50"
        >
          <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-3 rounded-full transition-all ${
                index === currentSlide
                  ? "w-12 bg-yellow-500"
                  : "w-3 bg-gray-600 hover:bg-gray-500"
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="w-12 h-12 bg-yellow-500 hover:bg-yellow-400 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-yellow-500/50"
        >
          <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Slide Counter */}
      <div className="fixed top-8 left-8 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full border border-yellow-500/30 z-40">
        <span className="text-yellow-400 font-bold text-lg">
          {currentSlide + 1} / {slides.length}
        </span>
      </div>

      {/* Company Info */}
      <div className="fixed bottom-8 left-8 text-gray-400 text-sm z-40">
        <p className="font-semibold text-yellow-400">شركة الماسة للإعلان والتسويق</p>
        <p>تأسست عام ٢٠٠٨</p>
      </div>
    </div>
  );
}
