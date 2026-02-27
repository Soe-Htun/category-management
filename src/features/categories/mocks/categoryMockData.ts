import type { CategoryState } from '@/shared/types/category';

const seedTimestamp = new Date('2026-01-01T00:00:00.000Z').toISOString();

export const initialCategoryState: CategoryState = {
  categories: [
    {
      id: 'cat-delivery',
      name: 'Delivery Services',
      description: 'Core delivery offerings and related products.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'cat-logistics',
      name: 'Logistics Solutions',
      description: 'Warehouse and fulfillment operational categories.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'cat-payments',
      name: 'Payment Services',
      description: 'COD, digital payments, and settlement options.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'cat-customer',
      name: 'Customer Support',
      description: 'Support channels, SLA tiers, and escalation paths.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'cat-returns',
      name: 'Returns Management',
      description: 'Reverse logistics and refund processing categories.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
  ],
  subCategories: [
    {
      id: 'sub-same-day',
      categoryId: 'cat-delivery',
      name: 'Same Day Delivery',
      description: 'Orders delivered within the same business day.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'sub-next-day',
      categoryId: 'cat-delivery',
      name: 'Next Day Delivery',
      description: 'Orders delivered by the next business day.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'sub-warehouse',
      categoryId: 'cat-logistics',
      name: 'Warehouse Storage',
      description: 'Inventory storage and handling services.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'sub-fulfillment',
      categoryId: 'cat-logistics',
      name: 'Order Fulfillment',
      description: 'Pick-pack-ship processing for merchant orders.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'sub-cod',
      categoryId: 'cat-payments',
      name: 'Cash on Delivery',
      description: 'Cash collection and reconciliation workflows.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'sub-digital',
      categoryId: 'cat-payments',
      name: 'Digital Wallet',
      description: 'Wallet and card payment processing options.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'sub-chat',
      categoryId: 'cat-customer',
      name: 'Live Chat',
      description: 'Real-time support through chat channels.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
    {
      id: 'sub-refund',
      categoryId: 'cat-returns',
      name: 'Refund Processing',
      description: 'Refund initiation and completion pipelines.',
      createdAt: seedTimestamp,
      updatedAt: seedTimestamp,
    },
  ],
};
