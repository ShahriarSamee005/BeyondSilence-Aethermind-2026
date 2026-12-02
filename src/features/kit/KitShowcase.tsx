'use client';

import { BookOpen, Flame, Hand, Plus, Target } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { toast } from 'sonner';
import { ConfidenceMeter } from '@/components/common/ConfidenceMeter';
import { DemoRoleSwitch } from '@/components/common/DemoRoleSwitch';
import { KpiTile } from '@/components/common/KpiTile';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { ProgressRing } from '@/components/common/ProgressRing';
import { SdgBadge } from '@/components/common/SdgBadge';
import { SimulatedTag } from '@/components/common/SimulatedTag';
import { StreakChip } from '@/components/common/StreakChip';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { CountUp } from '@/components/motion/CountUp';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { formatNumber } from '@/lib/format';

const STATES = ['default', 'hover', 'focus', 'active', 'disabled', 'loading'] as const;
type KitState = (typeof STATES)[number];

/** Wraps one example so its forced state applies (see `data-force` in globals.css). */
function Forced({ state, children }: { state: KitState; children: ReactNode }) {
  const force = state === 'hover' || state === 'focus' || state === 'active' ? state : undefined;
  return (
    <div data-force={force} className="flex">
      {children}
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 border-t border-border pt-8">
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A row of the state matrix: a label column + one cell per state. */
function StateRow({
  label,
  render,
  states = STATES,
}: {
  label: string;
  render: (state: KitState) => ReactNode;
  states?: readonly KitState[];
}) {
  const t = useTranslations('kit.states');
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] items-start gap-3">
      <span className="col-span-full font-semibold text-muted-foreground">{label}</span>
      {states.map((state) => (
        <div key={state} className="flex flex-col gap-2">
          <span className="text-small text-muted-foreground">{t(state)}</span>
          <Forced state={state}>{render(state)}</Forced>
        </div>
      ))}
    </div>
  );
}

const BUTTON_VARIANTS = ['primary', 'secondary', 'outline', 'ghost', 'destructive'] as const;

/**
 * DEV ONLY (P1 gate): every shared component in every state. Not linked from any nav,
 * `noindex`. Remove or hide before P6 (plan.md).
 */
export function KitShowcase() {
  const t = useTranslations('kit');
  const tn = useTranslations('nav');
  const tc = useTranslations('common');
  const locale = useLocale();

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <Badge variant="warning">{t('devOnly')}</Badge>
        <h1 className="text-h1 font-extrabold">{t('title')}</h1>
        <p className="max-w-2xl text-body-lg font-normal text-muted-foreground">{t('body')}</p>
        <div className="flex flex-wrap gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </header>

      <Section id="kit-button" title={t('sections.button')}>
        {BUTTON_VARIANTS.map((variant) => (
          <StateRow
            key={variant}
            label={t(`variants.${variant}`)}
            render={(state) => (
              <Button
                variant={variant}
                disabled={state === 'disabled'}
                loading={state === 'loading'}
              >
                <Plus aria-hidden="true" strokeWidth={1.75} />
                {t('sample.button')}
              </Button>
            )}
          />
        ))}
        <StateRow
          label={t('variants.sizes')}
          states={['default']}
          render={() => (
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">{t('sample.small')}</Button>
              <Button size="lg">{t('sample.large')}</Button>
              <Button size="icon" variant="outline" aria-label={t('sample.button')}>
                <Plus aria-hidden="true" strokeWidth={1.75} />
              </Button>
            </div>
          )}
        />
      </Section>

      <Section id="kit-chip" title={t('sections.chip')}>
        <StateRow
          label={t('variants.chip')}
          states={['default', 'hover', 'focus', 'active', 'disabled']}
          render={(state) => (
            <Chip selected={state === 'active'} disabled={state === 'disabled'}>
              <BookOpen aria-hidden="true" strokeWidth={1.75} />
              {t('sample.chip')}
            </Chip>
          )}
        />
      </Section>

      <Section id="kit-badge" title={t('sections.badge')}>
        <div className="flex flex-wrap gap-2">
          <Badge>{t('variants.neutral')}</Badge>
          <Badge variant="primary">{t('variants.primary')}</Badge>
          <Badge variant="solid">{t('variants.solid')}</Badge>
          <Badge variant="accent">{t('variants.accent')}</Badge>
          <Badge variant="warning">{t('variants.warning')}</Badge>
          <Badge variant="outline">{t('variants.outline')}</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <SimulatedTag />
          <SimulatedTag kind="feedback" />
          <SdgBadge goal={4} />
          <SdgBadge goal={10} />
        </div>
      </Section>

      <Section id="kit-input" title={t('sections.input')}>
        <StateRow
          label={t('variants.input')}
          states={['default', 'hover', 'focus', 'disabled']}
          render={(state) => (
            <Input
              aria-label={`${t('sample.input')} (${t(`states.${state}`)})`}
              placeholder={t('sample.input')}
              disabled={state === 'disabled'}
            />
          )}
        />
        <div className="grid max-w-md gap-2">
          <label htmlFor="kit-invalid" className="font-semibold">
            {t('sample.invalidLabel')}
          </label>
          <Input
            id="kit-invalid"
            aria-invalid
            aria-describedby="kit-invalid-msg"
            defaultValue="DEMO"
          />
          <p id="kit-invalid-msg" className="text-small font-semibold text-accent-text">
            {t('sample.invalidMessage')}
          </p>
        </div>
        <div className="grid max-w-md gap-2">
          <span id="kit-select-label" className="font-semibold">
            {t('sample.selectLabel')}
          </span>
          <Select defaultValue="1">
            <SelectTrigger aria-labelledby="kit-select-label">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0.5">{formatNumber(0.5, locale)}×</SelectItem>
              <SelectItem value="0.75">{formatNumber(0.75, locale)}×</SelectItem>
              <SelectItem value="1">{formatNumber(1, locale)}×</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Section>

      <Section id="kit-tabs" title={t('sections.tabs')}>
        <Tabs defaultValue="front">
          <TabsList aria-label={t('sample.tabsLabel')}>
            <TabsTrigger value="front">{t('sample.tabFront')}</TabsTrigger>
            <TabsTrigger value="side">{t('sample.tabSide')}</TabsTrigger>
            <TabsTrigger value="slow" disabled>
              {t('sample.tabSlow')}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="front">{t('sample.tabFrontBody')}</TabsContent>
          <TabsContent value="side">{t('sample.tabSideBody')}</TabsContent>
          {/* Disabled tabs still point aria-controls at a panel, so it must exist. */}
          <TabsContent value="slow" />
        </Tabs>
      </Section>

      <Section id="kit-switch" title={t('sections.switch')}>
        <div className="flex flex-wrap items-center gap-8">
          {(['off', 'on', 'disabled'] as const).map((s) => (
            <label key={s} className="inline-flex min-h-11 items-center gap-3 font-semibold">
              <Switch defaultChecked={s === 'on'} disabled={s === 'disabled'} />
              {t(`sample.switch_${s}`)}
            </label>
          ))}
        </div>
      </Section>

      <Section id="kit-accordion" title={t('sections.accordion')}>
        <Accordion type="single" collapsible className="max-w-2xl">
          {(['q1', 'q2'] as const).map((q) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger>{t(`sample.${q}`)}</AccordionTrigger>
              <AccordionContent>{t(`sample.${q}Answer`)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <Section id="kit-progress" title={t('sections.progress')}>
        <div className="grid max-w-md gap-4">
          {[0, 45, 100].map((v) => (
            <Progress
              key={v}
              value={v}
              aria-label={`${t('sample.progress')}: ${formatNumber(v, locale)}%`}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <ProgressRing
            value={70}
            label={t('sample.ringLabel', {
              done: formatNumber(7, locale),
              goal: formatNumber(10, locale),
            })}
          >
            {formatNumber(70, locale)}%
          </ProgressRing>
          <ConfidenceMeter score={92} className="w-64" />
          <ConfidenceMeter score={72} className="w-64" />
          <ConfidenceMeter score={45} className="w-64" />
          <SimulatedTag kind="feedback" />
        </div>
      </Section>

      <Section id="kit-cards" title={t('sections.card')}>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle>{t('variants.cardDefault')}</CardTitle>
              <CardDescription>{t('sample.cardBody')}</CardDescription>
            </CardHeader>
          </Card>
          <div data-force="hover" className="grid">
            <Card interactive>
              <CardHeader>
                <CardTitle>{t('variants.cardHover')}</CardTitle>
                <CardDescription>{t('sample.cardBody')}</CardDescription>
              </CardHeader>
            </Card>
          </div>
          <Card tone="hero">
            <CardHeader>
              <CardTitle>{t('variants.cardHero')}</CardTitle>
              <CardDescription className="text-foreground">{t('sample.cardBody')}</CardDescription>
            </CardHeader>
          </Card>
          <Card tone="locked">
            <CardHeader>
              <CardTitle>{t('variants.cardLocked')}</CardTitle>
              <CardDescription>{t('sample.cardLockedBody')}</CardDescription>
            </CardHeader>
          </Card>
        </div>
        <div
          aria-busy="true"
          className="grid max-w-md gap-3 rounded-lg border border-border bg-surface p-6"
        >
          <span className="sr-only">{t('states.loading')}</span>
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </Section>

      <Section id="kit-kpi" title={t('sections.kpi')}>
        <div className="grid gap-4 md:grid-cols-3">
          <KpiTile hero icon={Flame} label={t('sample.kpiStreak')} value={<CountUp value={7} />} />
          <KpiTile
            icon={Hand}
            label={t('sample.kpiSigns')}
            value={<CountUp value={24} />}
            hint={t('sample.kpiSignsHint')}
          />
          <KpiTile
            icon={Target}
            label={t('sample.kpiAccuracy')}
            value={<CountUp value={86} suffix="%" />}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <StreakChip />
          <DemoRoleSwitch />
          <ThemeToggle compact />
          <LanguageToggle compact />
          <Avatar role="img" aria-label={t('sample.avatar')}>
            <AvatarFallback aria-hidden="true">{tc('demoLearnerInitial')}</AvatarFallback>
          </Avatar>
        </div>
      </Section>

      <Section id="kit-overlays" title={t('sections.overlays')}>
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">{t('sample.openDialog')}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('sample.dialogTitle')}</DialogTitle>
                <DialogDescription>{t('sample.dialogBody')}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="ghost">{t('sample.cancel')}</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>{t('sample.confirm')}</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">{t('sample.openSheet')}</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle>{t('sample.sheetTitle')}</SheetTitle>
              <SheetDescription>{t('sample.dialogBody')}</SheetDescription>
            </SheetContent>
          </Sheet>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">{t('sample.hoverMe')}</Button>
            </TooltipTrigger>
            <TooltipContent>{t('sample.tooltip')}</TooltipContent>
          </Tooltip>
          <Button variant="outline" onClick={() => toast.success(t('sample.toast'))}>
            {t('sample.showToast')}
          </Button>
        </div>
      </Section>

      <Section id="kit-motion" title={t('sections.motion')}>
        <Reveal className="rounded-lg border border-border bg-surface p-6">
          {t('sample.reveal')}
        </Reveal>
        <Stagger as="ul" className="grid gap-3 md:grid-cols-3">
          {(['learn', 'practice', 'translate'] as const).map((key) => (
            <StaggerItem
              as="li"
              key={key}
              className="rounded-lg border border-border bg-surface p-6 font-semibold"
            >
              {tn(key)}
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </div>
  );
}
