import { m, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Braces } from 'lucide-react';

export const ease = [0.22, 1, 0.36, 1];

export function Reveal({ as = 'div', children, delay = 0, intro = false, ...props }) {
  const reduced = useReducedMotion();
  const Component = m[as];
  const visible = { opacity: 1, y: 0 };
  return (
    <Component initial={reduced ? false : { opacity: 0, y: 14 }}
      animate={intro ? visible : undefined} whileInView={intro ? undefined : visible}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : delay, ease }}
      {...props}>{children}</Component>
  );
}

export function Container({ children, className = '' }) {
  return <div className={'container ' + className}>{children}</div>;
}

export function Section({ id, title, children, action, className = '' }) {
  return (
    <section id={id} tabIndex={-1} className={'section ' + className} aria-labelledby={id + '-title'}>
      <Container>
        <Reveal className="section-heading">
          <div className="section-label mono"><span />{id}</div>
          <div className="heading-row"><h2 id={id + '-title'}>{title}</h2>{action}</div>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}

export function Button({ href, children, variant = 'primary', className = '', ...props }) {
  const Element = href ? 'a' : 'button';
  return <Element className={`button button--${variant} ${className}`}
    {...(href ? { href } : { type: 'button' })} {...props}>{children}</Element>;
}

export function External({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}<ArrowUpRight size={15} aria-hidden="true" /></a>;
}

export function Tags({ items, label = 'Technologies', icons = false }) {
  return <ul className="tags" aria-label={label}>{items.map(item => <li key={item}>{icons && <Braces size={12} aria-hidden="true" />}{item}</li>)}</ul>;
}

export function Photo({ name, alt, sizes, portrait = false, ...props }) {
  const widths = portrait ? [320, 640] : [480, 960, 1440];
  const asset = width => `${process.env.PUBLIC_URL}/work/${name}-${width}.webp`;
  return <img src={asset(widths[0])} srcSet={widths.map(width => `${asset(width)} ${width}w`).join(', ')}
    sizes={sizes} alt={alt} loading={portrait ? 'eager' : 'lazy'} decoding="async" {...props} />;
}
