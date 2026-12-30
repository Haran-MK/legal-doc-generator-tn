const VARIANT_CLASSES = {
  primary:
    'bg-primary-navy text-white hover:bg-secondary-blue focus-visible:ring-primary-navy',
  secondary:
    'bg-secondary-blue text-white hover:bg-primary-navy focus-visible:ring-secondary-blue',
  outline:
    'border border-slate-300 bg-surface text-text-primary hover:bg-slate-50 focus-visible:ring-secondary-blue',
  ghost:
    'text-text-secondary hover:bg-slate-100 hover:text-text-primary focus-visible:ring-secondary-blue',
};

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
};

/**
 * Reusable accessible button component aligned with the Legal-Tech design system.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) {
  const variantStyle = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeStyle = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variantStyle} ${sizeStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
