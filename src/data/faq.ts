export interface FAQItem {
  id: string;
  questionKey: string;
  answerKey: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 'warranty',
    questionKey: 'faq.items.warranty.question',
    answerKey: 'faq.items.warranty.answer',
  },
  {
    id: 'delivery',
    questionKey: 'faq.items.delivery.question',
    answerKey: 'faq.items.delivery.answer',
  },
  {
    id: 'training',
    questionKey: 'faq.items.training.question',
    answerKey: 'faq.items.training.answer',
  },
  {
    id: 'service',
    questionKey: 'faq.items.service.question',
    answerKey: 'faq.items.service.answer',
  },
  {
    id: 'payment',
    questionKey: 'faq.items.payment.question',
    answerKey: 'faq.items.payment.answer',
  },
  {
    id: 'rental',
    questionKey: 'faq.items.rental.question',
    answerKey: 'faq.items.rental.answer',
  },
];
