import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BookOpen,
  BarChart3,
  CheckCircle2,
  Clock,
  Zap,
  ArrowRight,
  FileText,
  Trello,
  LayoutGrid,
} from "lucide-react";

/**
 * Design Philosophy: Modern Minimalism for Task Management Dashboard
 * - Primary Color: Deep Blue (oklch(0.623 0.214 259.815)) - Trust & Professionalism
 * - Secondary Color: Green (oklch(0.7 0.15 142)) - Success & Completion
 * - Accent Color: Orange (oklch(0.7 0.15 45)) - In Progress
 * - Typography: Poppins (headings) + Inter (body)
 * - Interactions: Smooth transitions, hover lift effects, fade-in animations
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-heading font-bold text-foreground">
              Ish Boshqaruvi
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#tutorial" className="text-foreground/70 hover:text-foreground transition-colors">
              Qo'llanma
            </a>
            <a href="#template" className="text-foreground/70 hover:text-foreground transition-colors">
              Shablon
            </a>
            <a href="#comparison" className="text-foreground/70 hover:text-foreground transition-colors">
              Taqqoslash
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-in fade-in duration-700">
            <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">
                Vazifalaringizni samarali boshqaring
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
              Ish Vazifalarini Boshqarish Qo'llanmasi
            </h1>

            <p className="text-xl text-foreground/70 mb-8 leading-relaxed">
              Google Sheets, Gantt diagrammalari va professional boshqaruvchi vositalari yordamida
              kundalik ishlaringizni tashkil etish va kuzatib borish usulini o'rganing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                onClick={() => document.getElementById("tutorial")?.scrollIntoView({ behavior: "smooth" })}
              >
                Boshlash
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/30 hover:bg-primary/5"
              >
                Batafsil Ma'lumot
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Three Sections */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          {/* Section 1: Google Sheets Tutorial */}
          <div id="tutorial" className="mb-20 scroll-mt-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading font-bold text-foreground mb-4">
                1. Google Sheets'da Gantt Diagrammasini Yaratish
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Loyihaning vaqt jadvalini vizual tarzda ko'rsatish uchun qadamma-qadam qo'llanma
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <Card className="p-6 hover:shadow-lg transition-shadow duration-300 border-border/50">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground mb-2">
                        1-qadam: Ma'lumotlar jadvalini tayyorlash
                      </h3>
                      <p className="text-foreground/70">
                        Vazifa, boshlanish sanasi, tugash sanasi va davomiyligi ustunlarini yarating.
                        Formulalar yordamida avtomatik hisoblashni sozlang.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow duration-300 border-border/50">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BarChart3 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground mb-2">
                        2-qadam: Diagramma yaratish
                      </h3>
                      <p className="text-foreground/70">
                        {`"Insert > Chart" menyusidan "Stacked bar chart" turini tanlang va ma'lumotlarni ulang.`}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow duration-300 border-border/50">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground mb-2">
                        3-qadam: Gantt ko'rinishiga keltirish
                      </h3>
                      <p className="text-foreground/70">
                        "Boshlanish kuni" qatorini "None" rangiga o'zgartiring va faqat davomiyligi
                        ko'rinsin.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-border/50">
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-border shadow-sm">
                    <p className="text-sm font-mono text-foreground/70 mb-2">
                      Vazifa | Boshlanish | Tugash | Davomiyligi
                    </p>
                    <div className="space-y-2 text-sm">
                      <p className="text-foreground">A Vazifasi | 02.02 | 07.02 | 5 kun</p>
                      <p className="text-foreground">B Vazifasi | 08.02 | 12.02 | 4 kun</p>
                      <p className="text-foreground">C Vazifasi | 10.02 | 15.02 | 5 kun</p>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/60 italic">
                    Gantt diagrammasi har bir vazifaning vaqt shkalasini vizual tarzda ko'rsatadi
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Template Access */}
          <div id="template" className="mb-20 scroll-mt-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading font-bold text-foreground mb-4">
                2. Tayyor Google Sheets Shabloni
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Vazifalarni kuzatish uchun maxsus yaratilgan avtomatik shablon
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 hover:shadow-lg hover:translate-y-[-4px] transition-all duration-300 border-border/50">
                <FileText className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">
                  Vazifalar Ro'yxati
                </h3>
                <p className="text-foreground/70 mb-4">
                  Siz o'z vazifalaringizni, muddatlarini va holatini kiritasiz.
                </p>
                <div className="h-1 w-12 bg-primary rounded-full"></div>
              </Card>

              <Card className="p-6 hover:shadow-lg hover:translate-y-[-4px] transition-all duration-300 border-border/50">
                <BarChart3 className="w-8 h-8 text-secondary mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">
                  Dashboard
                </h3>
                <p className="text-foreground/70 mb-4">
                  Avtomatik tarzda yangilanadigan diagrammalar va hisobotlar.
                </p>
                <div className="h-1 w-12 bg-secondary rounded-full"></div>
              </Card>

              <Card className="p-6 hover:shadow-lg hover:translate-y-[-4px] transition-all duration-300 border-border/50">
                <Clock className="w-8 h-8 text-accent mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">
                  Real-time Yangilash
                </h3>
                <p className="text-foreground/70 mb-4">
                  Hamma o'zgarishlar darhol ko'rinadi va hisoblanadi.
                </p>
                <div className="h-1 w-12 bg-accent rounded-full"></div>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                    Shablondan foydalanishni boshlang
                  </h3>
                  <p className="text-foreground/70 mb-4">
                    Tayyor shablon sizning Google Drive hisobingizga nusxa qilinadi va siz uni
                    bemalol tahrirlashingiz mumkin.
                  </p>
                  <ol className="space-y-2 text-foreground/70">
                    <li className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        1
                      </span>
                      Havolaga o'ting
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        2
                      </span>
                      {`File > Make a copy ni tanlang`}
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        3
                      </span>
                      O'z ma'lumotlaringizni kiritishni boshlang
                    </li>
                  </ol>
                </div>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold whitespace-nowrap"
                  onClick={() =>
                    window.open(
                      "https://docs.google.com/spreadsheets/d/1o-j_yW9j_zX_f8aB9c_kL6rN7pQ_sW_dY_xI3eF5aZc/edit?usp=sharing",
                      "_blank"
                    )
                  }
                >
                  Shablonga O'tish
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>

          {/* Section 3: Tool Comparison */}
          <div id="comparison" className="scroll-mt-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading font-bold text-foreground mb-4">
                3. Loyiha Boshqaruv Vositalari Qiyoslama
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Trello, Asana va Google Sheets o'rtasidagi farqlarni bilib oling
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="text-left py-4 px-4 font-heading font-bold text-foreground">
                      Xususiyat
                    </th>
                    <th className="text-left py-4 px-4 font-heading font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        <Trello className="w-5 h-5 text-primary" />
                        Trello
                      </div>
                    </th>
                    <th className="text-left py-4 px-4 font-heading font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        <LayoutGrid className="w-5 h-5 text-secondary" />
                        Asana
                      </div>
                    </th>
                    <th className="text-left py-4 px-4 font-heading font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-accent" />
                        Google Sheets
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-primary/5 transition-colors">
                    <td className="py-4 px-4 font-semibold text-foreground">Asosiy Konsepsiya</td>
                    <td className="py-4 px-4 text-foreground/70">
                      Kanban doskalari. Kartochkalar ustunlar bo'ylab harakatlanadi.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Ro'yxatlar, doskalar, kalendarlar va vaqt shkalalari.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Elektron jadvallar. Ma'lumotlarni katakchalarda saqlash.
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-primary/5 transition-colors">
                    <td className="py-4 px-4 font-semibold text-foreground">Eng Kuchli Tomoni</td>
                    <td className="py-4 px-4 text-foreground/70">
                      Oddiyligi va vizual jozibadorligi. Kichik jamoalar uchun ideal.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Moslashuvchanligi. Murakkab loyihalar uchun mos.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Cheksiz moslashuvchanlik. Tahlil va nostandart hisobotlar.
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-primary/5 transition-colors">
                    <td className="py-4 px-4 font-semibold text-foreground">Qulayligi</td>
                    <td className="py-4 px-4 text-foreground/70">
                      Juda oson o'rganiladi. Intuitiv interfeys.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Biroz murakkabroq, lekin ko'proq imkoniyatlar.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Asosiy funksiyalari oson, ilg'or formulalar bilim talab qiladi.
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-primary/5 transition-colors">
                    <td className="py-4 px-4 font-semibold text-foreground">Integratsiyalar</td>
                    <td className="py-4 px-4 text-foreground/70">
                      Ko'plab mashhur dasturlar (Slack, Google Drive, GitHub).
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Juda ko'p sonli (200+) biznes vositalari.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Google ekotizimi (Docs, Slides, Forms) bilan to'liq.
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-primary/5 transition-colors">
                    <td className="py-4 px-4 font-semibold text-foreground">Narxi</td>
                    <td className="py-4 px-4 text-foreground/70">
                      Bepul versiyasi juda saxiy. Pullik rejalari mavjud.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Bepul versiyasi 15 kishigacha. Pullik rejalari mavjud.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      To'liq bepul.
                    </td>
                  </tr>
                  <tr className="hover:bg-primary/5 transition-colors">
                    <td className="py-4 px-4 font-semibold text-foreground">Qachon Tanlash</td>
                    <td className="py-4 px-4 text-foreground/70">
                      Oddiy, vizual va tezkor vazifa boshqaruvi kerak bo'lsa.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Murakkab loyihalarni bir nechta ko'rinishda boshqarish kerak bo'lsa.
                    </td>
                    <td className="py-4 px-4 text-foreground/70">
                      Ma'lumotlarni chuqur tahlil qilish kerak bo'lsa.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card className="p-6 border-primary/50 bg-primary/5">
                <Trello className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">
                  Trello
                </h3>
                <p className="text-foreground/70 mb-4">
                  Kichik jamoalar va oddiy proyektlar uchun eng yaxshi tanlov.
                </p>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary/10"
                  onClick={() => window.open("https://trello.com", "_blank")}
                >
                  Trello'ga O'tish
                </Button>
              </Card>

              <Card className="p-6 border-secondary/50 bg-secondary/5">
                <LayoutGrid className="w-8 h-8 text-secondary mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">
                  Asana
                </h3>
                <p className="text-foreground/70 mb-4">
                  Murakkab loyihalar va yirik jamoalar uchun ideal.
                </p>
                <Button
                  variant="outline"
                  className="w-full border-secondary text-secondary hover:bg-secondary/10"
                  onClick={() => window.open("https://asana.com", "_blank")}
                >
                  Asana'ga O'tish
                </Button>
              </Card>

              <Card className="p-6 border-accent/50 bg-accent/5">
                <FileText className="w-8 h-8 text-accent mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">
                  Google Sheets
                </h3>
                <p className="text-foreground/70 mb-4">
                  Ma'lumotlarni tahlil qilish va nostandart hisobotlar uchun.
                </p>
                <Button
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent/10"
                  onClick={() => window.open("https://sheets.google.com", "_blank")}
                >
                  Google Sheets
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary/10 to-secondary/10 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
            Endi Boshlang
          </h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Google Sheets shablonini nusxa qiling va kundalik ishlaringizni samarali boshqarni boshlang.
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={() =>
              window.open(
                "https://docs.google.com/spreadsheets/d/1o-j_yW9j_zX_f8aB9c_kL6rN7pQ_sW_dY_xI3eF5aZc/edit?usp=sharing",
                "_blank"
              )
            }
          >
            Shablonga O'tish
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-heading font-bold text-foreground mb-4">
                Ish Boshqaruvi
              </h3>
              <p className="text-foreground/70 text-sm">
                Kundalik vazifalaringizni samarali tashkil etish va kuzatib borish uchun to'liq qo'llanma.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-bold text-foreground mb-4">
                Qo'llanmalar
              </h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#tutorial" className="hover:text-foreground transition-colors">
                    Gantt Diagrammasi
                  </a>
                </li>
                <li>
                  <a href="#template" className="hover:text-foreground transition-colors">
                    Shablon
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="hover:text-foreground transition-colors">
                    Taqqoslash
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-foreground mb-4">
                Vositalar
              </h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="https://sheets.google.com" target="_blank" className="hover:text-foreground transition-colors">
                    Google Sheets
                  </a>
                </li>
                <li>
                  <a href="https://trello.com" target="_blank" className="hover:text-foreground transition-colors">
                    Trello
                  </a>
                </li>
                <li>
                  <a href="https://asana.com" target="_blank" className="hover:text-foreground transition-colors">
                    Asana
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-foreground mb-4">
                Bog'lanish
              </h4>
              <p className="text-sm text-foreground/70">
                Savollaringiz bo'lsa, biz bilan bog'laning.
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
            <p>&copy; 2026 Ish Vazifalarini Boshqarish Qo'llanmasi. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
