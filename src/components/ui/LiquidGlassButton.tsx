import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

interface CommonLiquidProps {
  children: React.ReactNode;
  iconRight?: boolean;
  iconLeft?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'blue' | 'slate' | 'emerald';
  className?: string;
}

type LiquidButtonProps = CommonLiquidProps &
  Omit<HTMLMotionProps<'button'>, keyof CommonLiquidProps> & {
    href?: undefined;
  };

type LiquidAnchorProps = CommonLiquidProps &
  Omit<HTMLMotionProps<'a'>, keyof CommonLiquidProps> & {
    href: string;
  };

type LiquidGlassButtonProps = LiquidButtonProps | LiquidAnchorProps;

export const LiquidGlassButton: React.FC<LiquidGlassButtonProps> = ({
  children,
  iconRight = true,
  iconLeft,
  size = 'md',
  variant = 'blue',
  className = '',
  href,
  ...props
}) => {
  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5 rounded-xl',
    md: 'text-sm px-5 py-2.5 gap-2 rounded-2xl',
    lg: 'text-base px-6 py-3.5 gap-2.5 rounded-2xl',
  };

  const glowStyles = {
    blue: 'from-blue-600 via-indigo-600 to-blue-500 shadow-blue-500/20 text-white',
    slate: 'from-slate-800 via-slate-700 to-slate-900 shadow-slate-900/20 text-white',
    emerald: 'from-emerald-600 via-teal-600 to-emerald-500 shadow-emerald-500/20 text-white',
  };

  const mergedClassName = twMerge(
    'relative group inline-flex items-center justify-center font-semibold overflow-hidden cursor-pointer select-none transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40',
    'bg-slate-900/90 text-white border border-white/20 shadow-xl backdrop-blur-xl',
    sizeStyles[size],
    className
  );

  const shadowStyle = {
    boxShadow:
      'inset 0 1px 0 0 rgba(255, 255, 255, 0.3), 0 4px 20px -2px rgba(37, 99, 235, 0.25)',
  };

  const innerContent = (
    <>
      <span
        className={twMerge(
          'absolute -inset-0.5 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-75 blur-md transition-opacity duration-500 -z-10',
          glowStyles[variant]
        )}
      />
      <span
        className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none"
      />
      <span className="relative z-10 flex items-center gap-2">
        {iconLeft && <span className="inline-flex shrink-0">{iconLeft}</span>}
        <span>{children}</span>
        {iconRight && (
          <motion.span
            className="inline-flex shrink-0 ml-0.5 text-blue-400 group-hover:text-blue-300"
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 350, damping: 22 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.025, y: -1.5 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className={mergedClassName}
        style={shadowStyle}
        {...(props as Omit<HTMLMotionProps<'a'>, keyof CommonLiquidProps>)}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.025, y: -1.5 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={mergedClassName}
      style={shadowStyle}
      {...(props as Omit<HTMLMotionProps<'button'>, keyof CommonLiquidProps>)}
    >
      {innerContent}
    </motion.button>
  );
};
