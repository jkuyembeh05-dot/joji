import React from 'react';
import { TemplateId, TemplateProps } from '../types';
import { AdvancedTemplate } from './AdvancedTemplate';
import { GradientCreativeTemplate } from './GradientCreativeTemplate';
import { MinimalTemplate } from './MinimalTemplate';
import { ModernTemplate } from './ModernTemplate';
import { PortfolioTemplate } from './PortfolioTemplate';
import { ProfessionalTemplate } from './ProfessionalTemplate';
import { SkillsDashboardTemplate } from './SkillsDashboardTemplate';
import { TimelineTemplate } from './TimelineTemplate';

export const TEMPLATES: { id: TemplateId; label: string; component: React.FC<TemplateProps> }[] = [
  { id: 'modern', label: 'Modern', component: ModernTemplate },
  { id: 'professional', label: 'Professional', component: ProfessionalTemplate },
  { id: 'minimal', label: 'Minimal', component: MinimalTemplate },
  { id: 'advanced', label: 'Advanced', component: AdvancedTemplate },
  { id: 'timeline', label: 'Timeline', component: TimelineTemplate },
  { id: 'dashboard', label: 'Dashboard', component: SkillsDashboardTemplate },
  { id: 'portfolio', label: 'Portfolio', component: PortfolioTemplate },
  { id: 'gradient', label: 'Creative', component: GradientCreativeTemplate },
];

export const getTemplateComponent = (id: TemplateId): React.FC<TemplateProps> =>
  TEMPLATES.find((template) => template.id === id)?.component ?? ModernTemplate;
