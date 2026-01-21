// Feature status data for Family Governance Platform
// Based on FG_SCOPE_MVP_md.md

const featuresData = {
  familyPlatform: [
    {
      id: 'family-constitution',
      name: 'Family Constitution',
      children: [
        {
          id: 'ai-onboarding',
          name: 'AI-онбординг с интерактивным помощником',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'mission-values-workshop',
          name: 'Mission & Values Workshop',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'living-document',
          name: 'Живой документ с историей версий',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'collaborative-editing',
          name: 'Совместное редактирование',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'family-council',
      name: 'Family Council',
      children: [
        {
          id: 'meeting-scheduling',
          name: 'Планирование встреч',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'agenda-management',
          name: 'Управление повесткой дня',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'document-links',
          name: 'Ссылки на документы',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'meeting-notes',
          name: 'Протоколы встреч',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'decision-making-tools',
      name: 'Decision-Making Tools',
      children: [
        {
          id: 'standard-decision-making',
          name: 'Стандартное принятие решений',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'elections',
          name: 'Выборы',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'decision-analytics',
          name: 'Аналитика решений',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'secure-collaboration-hub',
      name: 'Secure Collaboration Hub',
      children: [
        {
          id: 'communication-hub',
          name: 'Центр коммуникации',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'conversations',
          name: 'Беседы',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'announcements',
          name: 'Объявления',
          status: {
            mvp1: { web: 'none', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'task-management',
          name: 'Управление задачами',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'conflict-resolution-tools',
      name: 'Conflict Resolution Tools',
      children: [
        {
          id: 'conflict-management',
          name: 'Управление конфликтами',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'conflict-frameworks',
          name: 'Фреймворки разрешения конфликтов',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'mediation-tools',
          name: 'Инструменты медиации',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'conflict-analytics',
          name: 'Аналитика конфликтов',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'succession-planning',
      name: 'Succession Planning',
      children: [
        {
          id: 'succession-plans-crud',
          name: 'CRUD планов преемственности',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'plans-management',
          name: 'Управление планами',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'assets-management',
      name: 'Assets Management',
      children: [
        {
          id: 'asset-dashboard',
          name: 'Дашборд активов',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'investment-reports',
          name: 'Инвестиционные отчеты',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'investment-analytics',
          name: 'Аналитика инвестиций',
          status: {
            mvp1: { web: 'partial', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'education-mentorship',
      name: 'Education & Mentorship',
      children: [
        {
          id: 'learning-paths',
          name: 'Образовательные треки',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'resource-library',
          name: 'Библиотека ресурсов',
          status: {
            mvp1: { web: 'done', ios: 'done', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'mentorship-programs',
          name: 'Программы наставничества',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'philanthropy-management',
      name: 'Philanthropy Management',
      children: [
        {
          id: 'philanthropy-mgmt',
          name: 'Управление филантропией',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'organizations-tracking',
          name: 'Отслеживание организаций',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'philanthropy-strategy',
          name: 'Стратегия филантропии',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'volunteer-activities',
          name: 'Волонтерская деятельность',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'philanthropy-analytics',
          name: 'Аналитика филантропии',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    }
  ],
  advisorPlatform: [
    {
      id: 'profile-onboarding',
      name: 'Profile & Onboarding',
      children: [
        {
          id: 'registration-flow',
          name: 'Процесс регистрации',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'bio-profile',
          name: 'Биография и профиль',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'services-listing',
          name: 'Список услуг',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'credentials',
          name: 'Образование и сертификаты',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'service-marketplace',
      name: 'Service Marketplace',
      children: [
        {
          id: 'service-descriptions',
          name: 'Описание услуг',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'pricing-management',
          name: 'Управление ценами',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'marketplace-listing',
          name: 'Листинг в маркетплейсе',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'service-booking',
          name: 'Бронирование услуг',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'payment-completion',
          name: 'Оплата после завершения',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'client-management',
      name: 'Client Management',
      children: [
        {
          id: 'consultation-scheduling',
          name: 'Планирование консультаций',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'rescheduling-cancellation',
          name: 'Перенос и отмена',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'family-invitations',
          name: 'Приглашения семьям',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'communication-hub',
      name: 'Communication Hub',
      children: [
        {
          id: 'chat-creation',
          name: 'Создание чатов',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: '1-to-1-chats',
          name: '1-к-1 чаты',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'group-chats',
          name: 'Групповые чаты',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'notification-center',
          name: 'Центр уведомлений',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'content-templates',
      name: 'Content & Templates',
      children: [
        {
          id: 'education-access',
          name: 'Доступ к образованию',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'resource-sharing',
          name: 'Шаринг ресурсов',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'template-creation-learning',
          name: 'Создание шаблонов (Обучение)',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'template-creation-constitutions',
          name: 'Создание шаблонов (Конституции)',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    },
    {
      id: 'payment-billing',
      name: 'Payment & Billing',
      children: [
        {
          id: 'stripe-integration',
          name: 'Stripe Integration',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        },
        {
          id: 'subscription-management',
          name: 'Управление подписками',
          status: {
            mvp1: { web: 'done', ios: 'none', android: 'none' },
            mvp2: { web: 'none', ios: 'none', android: 'none' },
            mvp3: { web: 'none', ios: 'none', android: 'none' }
          }
        }
      ]
    }
  ]
};

// Calculate parent status based on children
function calculateParentStatus(children, mvp, platform) {
  const statuses = children.map(child => child.status[mvp][platform]);
  const uniqueStatuses = [...new Set(statuses)];

  if (uniqueStatuses.length === 1) {
    return uniqueStatuses[0];
  }

  if (uniqueStatuses.includes('partial')) {
    return 'partial';
  }

  if (uniqueStatuses.includes('done') && uniqueStatuses.includes('none')) {
    return 'partial';
  }

  return 'none';
}
