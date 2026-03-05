"use client";

import Image from 'next/image';
import {motion} from 'framer-motion';
import {
  Ambulance,
  Languages,
  NotebookPen,
  Pill,
  Car,
  Users,
  ShieldCheck,
  HeartHandshake,
  Stethoscope,
  MapPin,
  MessageCircle,
  Clock
} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {SiteHeader} from '@/components/site/header';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion';
import {ContactForm} from '@/components/site/contact-form';

const fadeUp = {
  initial: {opacity: 0, y: 20},
  whileInView: {opacity: 1, y: 0},
  viewport: {once: true, amount: 0.2},
  transition: {duration: 0.45}
};

export default function HomePage() {
  const t = useTranslations();
  const pains = t.raw('pain.items') as string[];
  const serviceItems = t.raw('services.items') as Array<{title: string; desc: string}>;

  const painIcons = [Languages, NotebookPen, Pill, Car, Users, HeartHandshake];

  return (
    <div className="bg-white text-slate-800">
      <SiteHeader />

      <main>
        <section id="home" className="relative min-h-[88vh] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1800&q=80"
            alt="Nurse comforting an elderly patient in hospital"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/80 to-white/55" />

          <div className="relative mx-auto flex min-h-[88vh] max-w-6xl items-center px-6 py-16">
            <motion.div {...fadeUp} className="max-w-2xl space-y-6">
              <p className="inline-flex items-center rounded-full bg-[#A8C4A0]/20 px-3 py-1 text-sm font-medium text-[#4A7043]">
                <ShieldCheck className="mr-2 h-4 w-4" />
                {t('brand.tagline')}
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">{t('hero.title')}</h1>
              <p className="text-lg text-slate-600 md:text-2xl">{t('hero.titleEn')}</p>
              <p className="max-w-xl text-base text-slate-700 md:text-lg">{t('hero.subtitle')}</p>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-[#4A7043] hover:bg-[#3f6138]">
                  <a href="#contact" aria-label="WeChat booking">
                    {t('hero.ctaWechat')}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-[#4A7043] text-[#4A7043] hover:bg-[#4A7043] hover:text-white">
                  <a href="#services" aria-label="Learn service details">
                    {t('hero.ctaDetails')}
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16" aria-labelledby="pain-title">
          <motion.div {...fadeUp} className="mb-10 text-center">
            <h2 id="pain-title" className="text-3xl font-bold md:text-4xl">{t('pain.title')}</h2>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pains.map((item, idx) => {
              const Icon = painIcons[idx] || Stethoscope;
              return (
                <motion.div key={item} {...fadeUp} transition={{duration: 0.35, delay: idx * 0.04}}>
                  <Card className="h-full border-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-base text-slate-900">
                        <Icon className="h-5 w-5 text-[#3B82F6]" />
                        <span>{item}</span>
                      </CardTitle>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
          <p className="mt-8 text-center text-xl font-semibold text-[#4A7043]">{t('pain.ending')}</p>
        </section>

        <section id="about" className="bg-slate-50 py-16" aria-labelledby="about-title">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2 md:items-center">
            <motion.div {...fadeUp} className="relative h-80 overflow-hidden rounded-2xl md:h-[460px]">
              <Image
                src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=1200&q=80"
                alt="Professional registered nurse portrait"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div {...fadeUp}>
              <h2 id="about-title" className="text-3xl font-bold md:text-4xl">{t('about.title')}</h2>
              <p className="mt-5 leading-8 text-slate-700">{t('about.bio')}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><Stethoscope className="h-4 w-4" /> RN</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><ShieldCheck className="h-4 w-4" /> HIPAA Aware</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><Clock className="h-4 w-4" /> Flexible Schedule</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-6 py-16" aria-labelledby="services-title">
          <motion.div {...fadeUp} className="mb-8">
            <h2 id="services-title" className="text-3xl font-bold md:text-4xl">{t('services.title')}</h2>
          </motion.div>
          <Accordion type="single" collapsible className="w-full rounded-xl border border-slate-200 bg-white p-2">
            {serviceItems.map((item, idx) => (
              <AccordionItem key={item.title} value={`item-${idx}`}>
                <AccordionTrigger className="text-left text-base md:text-lg">{item.title}</AccordionTrigger>
                <AccordionContent className="text-slate-600">{item.desc}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section id="areas" className="bg-slate-50 py-16" aria-labelledby="areas-title">
          <div className="mx-auto max-w-6xl px-6">
            <motion.div {...fadeUp}>
              <h2 id="areas-title" className="text-3xl font-bold md:text-4xl">{t('areas.title')}</h2>
              <div className="mt-4 space-y-2 text-lg text-slate-700">
                <p className="flex items-center gap-2"><MapPin className="h-5 w-5 text-[#3B82F6]" /> {t('areas.md')}</p>
                <p className="flex items-center gap-2"><MapPin className="h-5 w-5 text-[#3B82F6]" /> {t('areas.dcva')}</p>
              </div>
            </motion.div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <iframe
                title="Maryland service map"
                aria-label="Google map showing Maryland and Baltimore area"
                src="https://www.google.com/maps?q=Baltimore,%20MD&output=embed"
                width="100%"
                height="360"
                loading="lazy"
                className="w-full"
              />
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-16" aria-labelledby="contact-title">
          <div className="grid gap-10 md:grid-cols-2">
            <motion.div {...fadeUp}>
              <h2 id="contact-title" className="text-3xl font-bold md:text-4xl">{t('contact.title')}</h2>
              <p className="mt-3 text-slate-600">{t('contact.subtitle')}</p>

              <div className="mt-6 grid gap-4">
                <Card className="border-[#A8C4A0]">
                  <CardContent className="pt-6">
                    <p className="flex items-center gap-2"><MessageCircle className="h-5 w-5 text-[#4A7043]" /> WeChat: MY-RN-COMPANION</p>
                    <p className="mt-2 flex items-center gap-2"><Ambulance className="h-5 w-5 text-[#4A7043]" /> Cash / Zelle accepted</p>
                  </CardContent>
                </Card>

                <Card className="border-slate-200">
                  <CardContent className="flex h-52 flex-col items-center justify-center text-center">
                    <div className="mb-3 h-24 w-24 rounded-lg border border-dashed border-slate-300 bg-slate-50" aria-label="WeChat QR placeholder" />
                    <p className="text-slate-600">{t('contact.qrHint')}</p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>

            <motion.div {...fadeUp}>
              <Card>
                <CardContent className="pt-6">
                  <ContactForm />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-6 text-sm text-slate-600 md:flex-row md:items-center">
          <p>{t('footer.copyright')}</p>
          <div className="flex gap-4">
            <a href="#home" className="hover:text-slate-900">{t('nav.home')}</a>
            <a href="#services" className="hover:text-slate-900">{t('nav.services')}</a>
            <a href="privacy" className="hover:text-slate-900">{t('footer.privacy')}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
