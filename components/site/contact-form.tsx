"use client";

import {useState} from 'react';
import {z} from 'zod';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {useTranslations} from 'next-intl';
import {Button} from '@/components/ui/button';
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  wechat: z.string().optional(),
  date: z.string().min(2),
  notes: z.string().min(5)
});

type FormValues = z.infer<typeof schema>;

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/your-form-id';

export function ContactForm() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      wechat: '',
      date: '',
      notes: ''
    }
  });

  async function onSubmit(values: FormValues) {
    setStatus('sending');
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify(values)
      });

      if (!response.ok) throw new Error('send failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" aria-label="Contact booking form">
        <FormField
          control={form.control}
          name="name"
          render={({field}) => (
            <FormItem>
              <FormLabel>{t('fields.name')}</FormLabel>
              <FormControl>
                <Input aria-label={t('fields.name')} placeholder={t('fields.name')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="phone"
            render={({field}) => (
              <FormItem>
                <FormLabel>{t('fields.phone')}</FormLabel>
                <FormControl>
                  <Input aria-label={t('fields.phone')} placeholder={t('fields.phone')} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="wechat"
            render={({field}) => (
              <FormItem>
                <FormLabel>{t('fields.wechat')}</FormLabel>
                <FormControl>
                  <Input aria-label={t('fields.wechat')} placeholder={t('fields.wechat')} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="date"
          render={({field}) => (
            <FormItem>
              <FormLabel>{t('fields.date')}</FormLabel>
              <FormControl>
                <Input aria-label={t('fields.date')} placeholder={t('fields.date')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="notes"
          render={({field}) => (
            <FormItem>
              <FormLabel>{t('fields.notes')}</FormLabel>
              <FormControl>
                <Textarea aria-label={t('fields.notes')} placeholder={t('fields.notes')} rows={5} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full bg-[#4A7043] hover:bg-[#3f6138]" disabled={status === 'sending'}>
          {status === 'sending' ? t('sending') : t('submit')}
        </Button>

        {status === 'success' && <p className="text-sm text-emerald-700">{t('success')}</p>}
        {status === 'error' && <p className="text-sm text-rose-600">{t('error')}</p>}
        <p className="text-xs text-slate-500">{t('emailNote')}</p>
      </form>
    </Form>
  );
}
