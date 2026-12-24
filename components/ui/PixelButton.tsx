'use client';

import React from 'react';
import Link from 'next/link';

type Variant = 'solid' | 'outline';
type Tone = 'brand' | 'dark' | 'light';
type Size = 'sm' | 'md' | 'lg';

interface BasePropsCommon {
  children: React.ReactNode;
  variant?: Variant;
  tone?: Tone;
  size?: Size;
  icon?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
  labelClassName?: string;
  disabled?: boolean;
}

type AnchorRest = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'className' | 'aria-label' | 'children'
>;

type ButtonRest = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'type' | 'className' | 'aria-label' | 'children' | 'disabled' | 'onClick'
>;

interface AnchorProps extends BasePropsCommon, AnchorRest {
  href: string;
  external?: boolean;
  type?: never;
}

interface ButtonProps extends BasePropsCommon, ButtonRest {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

type PixelButtonProps = AnchorProps | ButtonProps;

/**
 * The site's one button: a flat pill. `dark` is the main action (ink on light pages,
 * near-white on dark ones), `outline` the quiet one. The name is older than the look;
 * it is kept because dozens of call sites import it.
 */

type SizeSpec = {
  /** Inner face padding + type. */
  face: string;
  minHeight: string;
};

const SIZE: Record<Size, SizeSpec> = {
  sm: { face: 'px-3.5 py-1.5 text-[13px]', minHeight: '2.25rem' },
  md: { face: 'px-5 py-2.5 text-[15px]', minHeight: '2.75rem' },
  lg: { face: 'px-6 py-3 text-base', minHeight: '3rem' },
};

type ToneStyles = {
  /** Colours of the button. */
  shell: string;
  /** Extra classes for the label. */
  face: string;
};

function resolveTone(variant: Variant, tone: Tone): ToneStyles {
  // Outline and light both resolve to the secondary treatment: a white face
  // inside a hairline ring. There is no third button on this site.
  if (variant === 'outline' || tone === 'light') {
    return {
      shell: 'bg-white text-neutral-800 ring-1 ring-inset ring-black/[0.12] hover:bg-canvas-warm',
      face: 'border-none',
    };
  }

  if (tone === 'brand') {
    return {
      shell: 'bg-trooper text-white hover:bg-trooper-600',
      face: 'border-none',
    };
  }

  return {
    shell: 'btn-ink',
    face: 'border-none',
  };
}

function buildShellClass(shellTone: string, className?: string, disabled?: boolean) {
  const wantsFullWidth = className?.includes('w-full');
  return [
    'group relative flex select-none rounded-full',
    'transition-colors duration-200',
    wantsFullWidth ? '' : 'w-fit',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    shellTone,
    disabled ? 'pointer-events-none opacity-60' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export default function PixelButton(props: PixelButtonProps) {
  const {
    children,
    variant = 'solid',
    tone = 'brand',
    size = 'md',
    icon,
    ariaLabel,
    className,
    labelClassName: labelClassNameProp,
    disabled,
  } = props;

  const sizing = SIZE[size];
  const toneStyles = resolveTone(variant, tone);

  const shellClassName = buildShellClass(toneStyles.shell, className, disabled);

  const faceClassName = [
    'flex h-full w-full items-center justify-center gap-2 whitespace-nowrap',
    'rounded-full border font-semibold leading-none transition-colors duration-200',
    sizing.face,
    toneStyles.face,
    labelClassNameProp,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <span className={faceClassName} style={{ minHeight: sizing.minHeight }}>
      <span>{children}</span>
      {icon ? <span className="inline-flex shrink-0 items-center">{icon}</span> : null}
    </span>
  );

  if ('href' in props && props.href) {
    const {
      href,
      external,
      children: _c,
      variant: _v,
      tone: _t,
      size: _s,
      icon: _i,
      ariaLabel: _a,
      className: _cn,
      disabled: _d,
      ...rest
    } = props as AnchorProps;

    const isExternal = external || href.startsWith('http');

    if (disabled) {
      return (
        <span role="link" aria-disabled="true" aria-label={ariaLabel} className={shellClassName}>
          {content}
        </span>
      );
    }

    if (isExternal) {
      return (
        <a
          {...rest}
          href={href}
          target={rest.target ?? '_blank'}
          rel={rest.rel ?? 'noopener noreferrer'}
          aria-label={ariaLabel}
          className={shellClassName}
        >
          {content}
        </a>
      );
    }

    return (
      <Link {...rest} href={href} aria-label={ariaLabel} className={shellClassName}>
        {content}
      </Link>
    );
  }

  const {
    type,
    onClick,
    children: _c,
    variant: _v,
    tone: _t,
    size: _s,
    icon: _i,
    ariaLabel: _a,
    className: _cn,
    disabled: _d,
    ...rest
  } = props as ButtonProps;

  return (
    <button
      {...rest}
      type={type ?? 'button'}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
      className={shellClassName}
    >
      {content}
    </button>
  );
}
