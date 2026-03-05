import {useTranslations} from 'next-intl';

export default function PrivacyPage() {
  const t = useTranslations('footer');

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">{t('privacy')}</h1>
      <p className="mt-6 leading-8 text-slate-700">
        We respect your privacy. This website collects only the information needed to respond to service requests.
        We do not sell your data. For healthcare-related communication, please avoid sharing highly sensitive records through public channels.
      </p>
      <p className="mt-4 text-slate-600">For policy updates, this page will be revised over time.</p>
    </main>
  );
}
