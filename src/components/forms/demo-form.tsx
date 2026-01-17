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
import { submitDemoRequest, type DemoFormData } from '@/lib/actions/demo';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export function DemoForm() {
  const t = useTranslations('bookDemo.form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  const [demoType, setDemoType] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const data: DemoFormData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      company: formData.get('company') as string,
      products: formData.get('products') as string,
      demoType: demoType,
      preferredDate: formData.get('preferredDate') as string,
      preferredTime: formData.get('preferredTime') as string || undefined,
      message: formData.get('message') as string || undefined,
    };

    const response = await submitDemoRequest(data);
    setResult(response);
    setIsSubmitting(false);

    if (response.success) {
      (e.target as HTMLFormElement).reset();
      setDemoType('');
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
        <Input id="products" name="products" required />
      </div>

      <div className="space-y-2">
        <Label>{t('demoType')} *</Label>
        <Select value={demoType} onValueChange={setDemoType} required>
          <SelectTrigger>
            <SelectValue placeholder={t('demoTypePlaceholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="onsite">{t('demoTypes.onsite')}</SelectItem>
            <SelectItem value="showroom">{t('demoTypes.showroom')}</SelectItem>
            <SelectItem value="online">{t('demoTypes.online')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="preferredDate">{t('preferredDate')} *</Label>
          <Input id="preferredDate" name="preferredDate" type="date" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="preferredTime">{t('preferredTime')}</Label>
          <Input id="preferredTime" name="preferredTime" type="time" />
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
