'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { submitQuoteRequest, type QuoteFormData } from '@/lib/actions/quote';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface QuoteFormProps {
  defaultProduct?: string;
}

export function QuoteForm({ defaultProduct }: QuoteFormProps) {
  const t = useTranslations('requestQuote.form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  const [timeline, setTimeline] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const data: QuoteFormData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      company: formData.get('company') as string,
      products: formData.get('products') as string,
      quantity: formData.get('quantity') as string || undefined,
      timeline: timeline,
      message: formData.get('message') as string || undefined,
    };

    const response = await submitQuoteRequest(data);
    setResult(response);
    setIsSubmitting(false);

    if (response.success) {
      (e.target as HTMLFormElement).reset();
      setTimeline('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">{t('name')} *</Label>
          <Input id="name" name="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{t('email')} *</Label>
          <Input id="email" name="email" type="email" required />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">{t('phone')} *</Label>
          <Input id="phone" name="phone" type="tel" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">{t('company')} *</Label>
          <Input id="company" name="company" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="products">{t('products')} *</Label>
        <Input
          id="products"
          name="products"
          placeholder={t('productsPlaceholder')}
          defaultValue={defaultProduct ? defaultProduct.replace('-', ' ') : ''}
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="quantity">{t('quantity')}</Label>
          <Input id="quantity" name="quantity" type="text" />
        </div>
        <div className="space-y-2">
          <Label>{t('timeline')} *</Label>
          <Select value={timeline} onValueChange={setTimeline} required>
            <SelectTrigger>
              <SelectValue placeholder="Select timeline" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="immediate">{t('timelineOptions.immediate')}</SelectItem>
              <SelectItem value="month">{t('timelineOptions.month')}</SelectItem>
              <SelectItem value="quarter">{t('timelineOptions.quarter')}</SelectItem>
              <SelectItem value="later">{t('timelineOptions.later')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{t('message')}</Label>
        <Textarea id="message" name="message" rows={4} />
      </div>

      {result && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg ${
            result.success
              ? 'bg-green-500/10 text-green-600 dark:text-green-400'
              : 'bg-destructive/10 text-destructive'
          }`}
        >
          {result.success ? (
            <CheckCircle className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          <span className="text-sm">{result.message}</span>
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {t('submit')}
      </Button>
    </form>
  );
}
