"use client";

import Image from 'next/image';
import Link from 'next/link';
import {Menu} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {Button} from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList
} from '@/components/ui/navigation-menu';
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger} from '@/components/ui/sheet';
import {LanguageToggle} from './language-toggle';

const SECTION_IDS = ['home', 'about', 'services', 'areas', 'contact'] as const;

export function SiteHeader() {
  const t = useTranslations();

  const labels = {
    home: t('nav.home'),
    about: t('nav.about'),
    services: t('nav.services'),
    areas: t('nav.areas'),
    contact: t('nav.contact')
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur" aria-label="Primary header">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center gap-3" aria-label="Go to top">
          <Image src="/myrn-logo.svg" alt="MY RN logo" width={40} height={40} priority />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-900">{t('brand.name')}</p>
            <p className="text-xs text-slate-500">{t('brand.enName')}</p>
          </div>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <NavigationMenu>
            <NavigationMenuList>
              {SECTION_IDS.map((id) => (
                <NavigationMenuItem key={id}>
                  <NavigationMenuLink asChild>
                    <a href={`#${id}`} className="px-3 py-2 text-sm text-slate-700 transition hover:text-slate-900">
                      {labels[id]}
                    </a>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <LanguageToggle />

          <Button asChild className="bg-[#4A7043] hover:bg-[#3f6138]">
            <a href="#contact" aria-label="Book now">
              {t('nav.book')}
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <SheetHeader>
                <SheetTitle>{t('brand.name')}</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 space-y-2">
                {SECTION_IDS.map((id) => (
                  <a key={id} href={`#${id}`} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                    {labels[id]}
                  </a>
                ))}
                <Button asChild className="mt-2 w-full bg-[#4A7043] hover:bg-[#3f6138]">
                  <a href="#contact">{t('nav.book')}</a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
