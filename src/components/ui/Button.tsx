import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

interface CommonButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  iconRight?: boolean;
  iconLeft?: React.ReactNode;
  className?: string;
}

type NativeButtonProps = CommonButtonProps &
  Omit<HTMLMotionProps<'button'>, keyof CommonButtonProps> & {
    href?: undefined;
  };

type AnchorButtonProps = CommonButtonProps &
  Omit<HTMLMotionProps<'a'>, keyof CommonButtonProps> & {
    href: string;
  };

type ButtonProps = NativeButtonProps | AnchorButtonProps;

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  iconRight = false,
  iconLeft,
  className = '',
  href,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md border border-blue-500/20',
    secondary: 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm hover:shadow-md border border-slate-800',
    outline: 'bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm',
    ghost: 'bg-transparent hover:bg-slate-100 text-slate-700 hover:text-slate-900',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5',
  };

  const mergedClassName = twMerge(baseStyles, variants[variant], sizes[size], className);

  const innerContent = (
    <>
      {iconLeft && <span className="inline-flex shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && (
        <motion.span
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 600, damping: 25 }}
          className="inline-flex shrink-0 ml-0.5"
        >
          <ArrowRight className="w-4 h-4" />
        </motion.span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 600, damping: 28 }}
        className={mergedClassName}
        {...(props as Omit<HTMLMotionProps<'a'>, keyof CommonButtonProps>)}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 600, damping: 28 }}
      className={mergedClassName}
      {...(props as Omit<HTMLMotionProps<'button'>, keyof CommonButtonProps>)}
    >
      {innerContent}
    </motion.button>
  );
};
